(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const um={万:"萬",畅:"暢",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},Qc=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function Yg(i){for(const e of i){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(Qc.includes(t))return t}return"en"}function Kg(){let i;try{i=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return Yg([new URLSearchParams(globalThis.location?.search).get("lang"),i,...e].filter(Boolean))}const vi=Kg(),tc=Qc.indexOf(vi)-2,Mr=new Map;function $c(i){for(const e of i.trim().split(`
`)){const[t,...n]=e.split("|");if(n.length!==6)throw Error("Translation columns: "+t);Mr.set(t,n[tc]||n[0])}}$c(`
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
`);$c(`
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
`);const Jg=`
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
`).map(i=>i.split("|"));function hm(i,e){return tc<0?ze(e):Jg[i][tc]}$c(`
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
`);for(const[i,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))Mr.set(i,Mr.get(e));$c(`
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
`);const Zg={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[i,e]of Object.entries(Zg))Mr.set(i,e);const Tf=Object.fromEntries(`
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
`).map(i=>{const[e,...t]=i.split("|");return[e,t[tc]]})),Qg=new RegExp([...Mr.keys()].sort((i,e)=>e.length-i.length).map(i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function ze(i){return!i||vi==="zh-CN"||!/[一-鿿]/u.test(i)?i:vi==="zh-TW"?i.replace(/[一-鿿]/gu,e=>um[e]||e):Mr.get(i)??i.replace(Qg,e=>Mr.get(e))}function eu(i){if(vi==="zh-CN")return;const e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=ze(t.nodeValue)}for(const t of["aria-label","alt"])for(const n of i.querySelectorAll("["+t+"]"))n.setAttribute(t,ze(n.getAttribute(t)))}const tu="180",dm=0,Fh=1,fm=2,ld=1,pm=2,Yi=3,os=0,$t=1,Kt=2,is=0,_r=1,Rs=2,Nh=3,zh=4,cd=5,Vs=100,mm=101,gm=102,bm=103,vm=104,xm=200,ud=201,_m=202,ym=203,nc=204,wo=205,Mm=206,Sm=207,wm=208,Em=209,Tm=210,Am=211,Rm=212,Cm=213,Pm=214,ic=0,Eo=1,sc=2,Ys=3,rc=4,ac=5,oc=6,lc=7,hd=0,Lm=1,Im=2,Es=0,Dm=1,Um=2,km=3,Fm=4,Nm=5,zm=6,Om=7,Oh="attached",Bm="detached",dd=300,Sr=301,wr=302,cc=303,uc=304,Ho=306,xi=1e3,Ss=1001,xa=1002,zn=1003,fd=1004,ua=1005,_n=1006,uo=1007,Ci=1008,Di=1009,pd=1010,md=1011,_a=1012,nu=1013,Ks=1014,di=1015,kr=1016,iu=1017,su=1018,ya=1020,gd=35902,bd=35899,vd=1021,xd=1022,qn=1023,Ma=1026,Sa=1027,Vo=1028,ru=1029,_d=1030,au=1031,ou=1033,ho=33776,fo=33777,po=33778,mo=33779,hc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,bc=37496,vc=37808,xc=37809,_c=37810,yc=37811,Mc=37812,Sc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Lc=37821,Ic=36492,Dc=36494,Uc=36495,kc=36283,Fc=36284,Nc=36285,zc=36286,Hm=2200,Vm=2201,Gm=2202,wa=2300,Ea=2301,ql=2302,br=2400,vr=2401,To=2402,lu=2500,Wm=2501,jm=0,yd=1,Oc=2,qm=3200,Xm=3201,Md=0,Ym=1,_s="",hn="srgb",On="srgb-linear",Ao="linear",Ht="srgb",fr=7680,Bh=519,Km=512,Jm=513,Zm=514,Sd=515,Qm=516,$m=517,e0=518,t0=519,Bc=35044,Js=35048,Hh="300 es",Pi=2e3,Ro=2001;class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Af=1234567;const go=Math.PI/180,Ta=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function wd(i,e){return(i%e+e)%e}function $g(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function e1(i,e,t){return i!==e?(t-i)/(e-i):0}function bo(i,e,t){return(1-t)*i+t*e}function t1(i,e,t,n){return bo(i,e,1-Math.exp(-t*n))}function n1(i,e=1){return e-Math.abs(wd(i,e*2)-e)}function i1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function s1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function r1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a1(i,e){return i+Math.random()*(e-i)}function o1(i){return i*(.5-Math.random())}function l1(i){i!==void 0&&(Af=i);let e=Af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c1(i){return i*go}function u1(i){return i*Ta}function h1(i){return(i&i-1)===0&&i!==0}function d1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function f1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p1(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Me={DEG2RAD:go,RAD2DEG:Ta,generateUUID:fi,clamp:yt,euclideanModulo:wd,mapLinear:$g,inverseLerp:e1,lerp:bo,damp:t1,pingpong:n1,smoothstep:i1,smootherstep:s1,randInt:r1,randFloat:a1,randFloatSpread:o1,seededRandom:l1,degToRad:c1,radToDeg:u1,isPowerOfTwo:h1,ceilPowerOfTwo:d1,floorPowerOfTwo:f1,setQuaternionFromProperEuler:p1,normalize:Vt,denormalize:Ri};class Ee{constructor(e=0,t=0){Ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[a+0],d=r[a+1],x=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=M;return}if(h!==M||l!==f||c!==d||u!==x){let p=1-o;const m=l*f+c*d+u*x+h*M,b=m>=0?1:-1,g=1-m*m;if(g>Number.EPSILON){const y=Math.sqrt(g),w=Math.atan2(y,m*b);p=Math.sin(p*w)/y,o=Math.sin(o*w)/y}const v=o*b;if(l=l*p+f*v,c=c*p+d*v,u=u*p+x*v,h=h*p+M*v,p===1-o){const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-o*d,e[t+2]=c*x+u*d+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fu=new F,Rf=new tn;class xt{constructor(e,t,n,s,r,a,o,l,c){xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],M=s[0],p=s[3],m=s[6],b=s[1],g=s[4],v=s[7],y=s[2],w=s[5],E=s[8];return r[0]=a*M+o*b+l*y,r[3]=a*p+o*g+l*w,r[6]=a*m+o*v+l*E,r[1]=c*M+u*b+h*y,r[4]=c*p+u*g+h*w,r[7]=c*m+u*v+h*E,r[2]=f*M+d*b+x*y,r[5]=f*p+d*g+x*w,r[8]=f*m+d*v+x*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,x=t*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=h*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nu.makeScale(e,t)),this}rotate(e){return this.premultiply(Nu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nu=new xt;function n0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){const i=Co("canvas");return i.style.display="block",i}const Cf={};function Po(i){i in Cf||(Cf[i]=!0,console.warn(i))}function m1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Pf=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g1(){const i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ht&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Ao,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const At=g1();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wr;class s0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=Co("canvas")),Wr.width=e.width,Wr.height=e.height;const s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let b1=0;class cu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zu(s[a].image)):r.push(zu(s[a]))}else r=zu(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?s0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let v1=0;const Ou=new F;class fn extends $s{constructor(e=fn.DEFAULT_IMAGE,t=fn.DEFAULT_MAPPING,n=Ss,s=Ss,r=_n,a=Ci,o=qn,l=Di,c=fn.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=fi(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=dd;fn.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,t=0,n=0,s=1){Pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,v=(d+1)/2,y=(m+1)/2,w=(u+f)/4,E=(h+M)/4,C=(x+p)/4;return g>v&&g>y?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=w/n,r=E/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=E/r,s=C/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-x)*(p-x)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(p-x)/b,this.y=(h-M)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class r0 extends $s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new fn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zs extends r0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ed extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class a0 extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),ll.subVectors(this.max,qa),jr.subVectors(e.a,qa),qr.subVectors(e.b,qa),Xr.subVectors(e.c,qa),Us.subVectors(qr,jr),ks.subVectors(Xr,qr),ir.subVectors(jr,Xr);let t=[0,-Us.z,Us.y,0,-ks.z,ks.y,0,-ir.z,ir.y,Us.z,0,-Us.x,ks.z,0,-ks.x,ir.z,0,-ir.x,-Us.y,Us.x,0,-ks.y,ks.x,0,-ir.y,ir.x,0];return!Bu(t,jr,qr,Xr,ll)||(t=[1,0,0,0,1,0,0,0,1],!Bu(t,jr,qr,Xr,ll))?!1:(cl.crossVectors(Us,ks),t=[cl.x,cl.y,cl.z],Bu(t,jr,qr,Xr,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fs=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,ol=new ls,jr=new F,qr=new F,Xr=new F,Us=new F,ks=new F,ir=new F,qa=new F,ll=new F,cl=new F,sr=new F;function Bu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);const o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const x1=new ls,Xa=new F,Hu=new F;class zi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):x1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);const t=Xa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(Hu)),this.expandByPoint(Xa.copy(e.center).sub(Hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ps=new F,Vu=new F,ul=new F,Fs=new F,Gu=new F,hl=new F,Wu=new F;class Go{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vu.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Vu);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=Fs.dot(this.direction),l=-Fs.dot(ul),c=Fs.lengthSq(),u=Math.abs(1-a*a);let h,f,d,x;if(u>0)if(h=a*l-o,f=a*o-l,x=r*u,h>=0)if(f>=-x)if(f<=x){const M=1/u;h*=M,f*=M,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vu).addScaledVector(ul,f),d}intersectSphere(e,t){ps.subVectors(e.center,this.origin);const n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){Gu.subVectors(t,e),hl.subVectors(n,e),Wu.crossVectors(Gu,hl);let a=this.direction.dot(Wu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fs.subVectors(this.origin,e);const l=o*this.direction.dot(hl.crossVectors(Fs,hl));if(l<0)return null;const c=o*this.direction.dot(Gu.cross(Fs));if(c<0||l+c>a)return null;const u=-o*Fs.dot(Wu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,x,M,p){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,x,M,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,x,M,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=x,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,d=a*h,x=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,x=c*u,M=c*h;t[0]=f+M*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-x,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,x=c*u,M=c*h;t[0]=f-M*o,t[4]=-a*h,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,x=o*u,M=o*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,x=o*l,M=o*c;t[0]=l*u,t[4]=M-f*h,t[8]=x*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-M*h}else if(e.order==="XZY"){const f=a*l,d=a*c,x=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=a*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=o*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_1,e,y1)}lookAt(e,t,n){const s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ns.crossVectors(n,Yn),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ns.crossVectors(n,Yn)),Ns.normalize(),dl.crossVectors(Yn,Ns),s[0]=Ns.x,s[4]=dl.x,s[8]=Yn.x,s[1]=Ns.y,s[5]=dl.y,s[9]=Yn.y,s[2]=Ns.z,s[6]=dl.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],M=n[6],p=n[10],m=n[14],b=n[3],g=n[7],v=n[11],y=n[15],w=s[0],E=s[4],C=s[8],_=s[12],S=s[1],T=s[5],R=s[9],D=s[13],N=s[2],P=s[6],I=s[10],O=s[14],k=s[3],G=s[7],te=s[11],V=s[15];return r[0]=a*w+o*S+l*N+c*k,r[4]=a*E+o*T+l*P+c*G,r[8]=a*C+o*R+l*I+c*te,r[12]=a*_+o*D+l*O+c*V,r[1]=u*w+h*S+f*N+d*k,r[5]=u*E+h*T+f*P+d*G,r[9]=u*C+h*R+f*I+d*te,r[13]=u*_+h*D+f*O+d*V,r[2]=x*w+M*S+p*N+m*k,r[6]=x*E+M*T+p*P+m*G,r[10]=x*C+M*R+p*I+m*te,r[14]=x*_+M*D+p*O+m*V,r[3]=b*w+g*S+v*N+y*k,r[7]=b*E+g*T+v*P+y*G,r[11]=b*C+g*R+v*I+y*te,r[15]=b*_+g*D+v*O+y*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],M=e[7],p=e[11],m=e[15];return x*(+r*l*h-s*c*h-r*o*f+n*c*f+s*o*d-n*l*d)+M*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+p*(+t*c*h-t*o*d-r*a*h+n*a*d+r*o*u-n*c*u)+m*(-s*o*u-t*l*h+t*o*f+s*a*h-n*a*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],M=e[13],p=e[14],m=e[15],b=h*p*c-M*f*c+M*l*d-o*p*d-h*l*m+o*f*m,g=x*f*c-u*p*c-x*l*d+a*p*d+u*l*m-a*f*m,v=u*M*c-x*h*c+x*o*d-a*M*d-u*o*m+a*h*m,y=x*h*l-u*M*l-x*o*f+a*M*f+u*o*p-a*h*p,w=t*b+n*g+s*v+r*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=b*E,e[1]=(M*f*r-h*p*r-M*s*d+n*p*d+h*s*m-n*f*m)*E,e[2]=(o*p*r-M*l*r+M*s*c-n*p*c-o*s*m+n*l*m)*E,e[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*d-n*l*d)*E,e[4]=g*E,e[5]=(u*p*r-x*f*r+x*s*d-t*p*d-u*s*m+t*f*m)*E,e[6]=(x*l*r-a*p*r-x*s*c+t*p*c+a*s*m-t*l*m)*E,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*E,e[8]=v*E,e[9]=(x*h*r-u*M*r-x*n*d+t*M*d+u*n*m-t*h*m)*E,e[10]=(a*M*r-x*o*r+x*n*c-t*M*c-a*n*m+t*o*m)*E,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*d-t*o*d)*E,e[12]=y*E,e[13]=(u*M*s-x*h*s+x*n*f-t*M*f-u*n*p+t*h*p)*E,e[14]=(x*o*s-a*M*s-x*n*l+t*M*l+a*n*p-t*o*p)*E,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*f+t*o*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,x=r*h,M=a*u,p=a*h,m=o*h,b=l*c,g=l*u,v=l*h,y=n.x,w=n.y,E=n.z;return s[0]=(1-(M+m))*y,s[1]=(d+v)*y,s[2]=(x-g)*y,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(x+g)*E,s[9]=(p-b)*E,s[10]=(1-(f+M))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Yr.set(s[0],s[1],s[2]).length();const a=Yr.set(s[4],s[5],s[6]).length(),o=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);const c=1/r,u=1/a,h=1/o;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Pi,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===Pi)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ro)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pi,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===Pi)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ro)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yr=new F,wi=new mt,_1=new F(0,0,0),y1=new F(1,1,1),Ns=new F,dl=new F,Yn=new F,If=new mt,Df=new tn;class Ln{constructor(e=0,t=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return If.makeRotationFromQuaternion(e),this.setFromRotationMatrix(If,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Td{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let M1=0;const Uf=new F,Kr=new tn,ms=new mt,fl=new F,Ya=new F,S1=new F,w1=new tn,kf=new F(1,0,0),Ff=new F(0,1,0),Nf=new F(0,0,1),zf={type:"added"},E1={type:"removed"},Jr={type:"childadded",child:null},ju={type:"childremoved",child:null};class Lt extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new F,t=new Ln,n=new tn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new xt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(kf,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kf,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fl.copy(e):fl.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Ya,fl,this.up):ms.lookAt(fl,Ya,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(ms),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E1),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,S1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new F(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new F,gs=new F,qu=new F,bs=new F,Zr=new F,Qr=new F,Of=new F,Xu=new F,Yu=new F,Ku=new F,Ju=new Pt,Zu=new Pt,Qu=new Pt;class Qn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),gs.subVectors(n,t),qu.subVectors(e,t);const a=Ei.dot(Ei),o=Ei.dot(gs),l=Ei.dot(qu),c=gs.dot(gs),u=gs.dot(qu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,x=(a*u-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(a,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ju.setScalar(0),Zu.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,n),Qu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ju,r.x),a.addScaledVector(Zu,r.y),a.addScaledVector(Qu,r.z),a}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),gs.subVectors(e,t),Ei.cross(gs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ei.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Zr.subVectors(s,n),Qr.subVectors(r,n),Xu.subVectors(e,n);const l=Zr.dot(Xu),c=Qr.dot(Xu);if(l<=0&&c<=0)return t.copy(n);Yu.subVectors(e,s);const u=Zr.dot(Yu),h=Qr.dot(Yu);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Zr,a);Ku.subVectors(e,r);const d=Zr.dot(Ku),x=Qr.dot(Ku);if(x>=0&&d<=x)return t.copy(r);const M=d*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Qr,o);const p=u*x-d*h;if(p<=0&&h-u>=0&&d-x>=0)return Of.subVectors(r,s),o=(h-u)/(h-u+(d-x)),t.copy(s).addScaledVector(Of,o);const m=1/(p+M+f);return a=M*m,o=f*m,t.copy(n).addScaledVector(Zr,a).addScaledVector(Qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},pl={h:0,s:0,l:0};function $u(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=wd(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$u(a,r,e+1/3),this.g=$u(a,r,e),this.b=$u(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=o0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return At.workingToColorSpace(Dn.copy(this),e),Math.round(yt(Dn.r*255,0,255))*65536+Math.round(yt(Dn.g*255,0,255))*256+Math.round(yt(Dn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Dn.copy(this),t);const n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=hn){At.workingToColorSpace(Dn.copy(this),e);const t=Dn.r,n=Dn.g,s=Dn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(pl);const n=bo(zs.h,pl.h,t),s=bo(zs.s,pl.s,t),r=bo(zs.l,pl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new We;We.NAMES=o0;let T1=0;class pi extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=_r,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=wo,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==Vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mt extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ys=A1();function A1(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function R1(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),ys.floatView[0]=i;const e=ys.uint32View[0],t=e>>23&511;return ys.baseTable[t]+((e&8388607)>>ys.shiftTable[t])}function C1(i){const e=i>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[e]+(i&1023)]+ys.exponentTable[e],ys.floatView[0]}class l0{static toHalfFloat(e){return R1(e)}static fromHalfFloat(e){return C1(e)}}const mn=new F,ml=new Ee;let P1=0;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}}class Ad extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rd extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let L1=0;const ai=new mt,eh=new Lt,$r=new F,Kn=new ls,Ka=new ls,En=new F;class It extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n0(e)?Rd:Ad)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(Kn.min,Ka.min),Kn.expandByPoint(En),En.addVectors(Kn.max,Ka.max),Kn.expandByPoint(En)):(Kn.expandByPoint(Ka.min),Kn.expandByPoint(Ka.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)En.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(e,c),En.add($r)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;const c=new F,u=new F,h=new F,f=new Ee,d=new Ee,x=new Ee,M=new F,p=new F;function m(C,_,S){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),x.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),x.sub(f);const T=1/(d.x*x.y-x.x*d.y);isFinite(T)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(T),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(T),o[C].add(M),o[_].add(M),o[S].add(M),l[C].add(p),l[_].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,_=b.length;C<_;++C){const S=b[C],T=S.start,R=S.count;for(let D=T,N=T+R;D<N;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const g=new F,v=new F,y=new F,w=new F;function E(C){y.fromBufferAttribute(s,C),w.copy(y);const _=o[C];g.copy(_),g.sub(y.multiplyScalar(y.dot(_))).normalize(),v.crossVectors(w,_);const T=v.dot(l[C])<0?-1:1;a.setXYZW(C,g.x,g.y,g.z,T)}for(let C=0,_=b.length;C<_;++C){const S=b[C],T=S.start,R=S.count;for(let D=T,N=T+R;D<N;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){const x=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,x=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let m=0;m<u;m++)f[x++]=c[d++]}return new vn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bf=new mt,rr=new Go,gl=new zi,Hf=new F,bl=new F,vl=new F,xl=new F,th=new F,_l=new F,Vf=new F,yl=new F;class St extends Lt{constructor(e=new It,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){_l.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(th.fromBufferAttribute(h,e),a?_l.addScaledVector(th,u):_l.addScaledVector(th.sub(t),u))}t.add(_l)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(gl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(gl,Hf)===null||rr.origin.distanceToSquared(Hf)>(e.far-e.near)**2))&&(Bf.copy(r).invert(),rr.copy(e.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){const p=f[x],m=a[p.materialIndex],b=Math.max(p.start,d.start),g=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,y=g;v<y;v+=3){const w=o.getX(v),E=o.getX(v+1),C=o.getX(v+2);s=Ml(this,m,e,n,c,u,h,w,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const x=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=x,m=M;p<m;p+=3){const b=o.getX(p),g=o.getX(p+1),v=o.getX(p+2);s=Ml(this,a,e,n,c,u,h,b,g,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){const p=f[x],m=a[p.materialIndex],b=Math.max(p.start,d.start),g=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,y=g;v<y;v+=3){const w=v,E=v+1,C=v+2;s=Ml(this,m,e,n,c,u,h,w,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const x=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=x,m=M;p<m;p+=3){const b=p,g=p+1,v=p+2;s=Ml(this,a,e,n,c,u,h,b,g,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function I1(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===os,o),l===null)return null;yl.copy(o),yl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:i}}function Ml(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,bl),i.getVertexPosition(l,vl),i.getVertexPosition(c,xl);const u=I1(i,e,t,n,bl,vl,xl,Vf);if(u){const h=new F;Qn.getBarycoord(Vf,bl,vl,xl,h),s&&(u.uv=Qn.getInterpolatedAttribute(s,o,l,c,h,new Ee)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,o,l,c,h,new Ee)),a&&(u.normal=Qn.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};Qn.getNormal(bl,vl,xl,f.normal),u.face=f,u.barycoord=h}return u}class Ui extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function x(M,p,m,b,g,v,y,w,E,C,_){const S=v/E,T=y/C,R=v/2,D=y/2,N=w/2,P=E+1,I=C+1;let O=0,k=0;const G=new F;for(let te=0;te<I;te++){const V=te*T-D;for(let Y=0;Y<P;Y++){const ue=Y*S-R;G[M]=ue*b,G[p]=V*g,G[m]=N,c.push(G.x,G.y,G.z),G[M]=0,G[p]=0,G[m]=w>0?1:-1,u.push(G.x,G.y,G.z),h.push(Y/E),h.push(1-te/C),O+=1}}for(let te=0;te<C;te++)for(let V=0;V<E;V++){const Y=f+V+P*te,ue=f+V+P*(te+1),B=f+(V+1)+P*(te+1),J=f+(V+1)+P*te;l.push(Y,ue,J),l.push(ue,B,J),k+=6}o.addGroup(d,k,_),d+=k,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Aa(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hn(i){const e={};for(let t=0;t<i.length;t++){const n=Aa(i[t]);for(const s in n)e[s]=n[s]}return e}function D1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function c0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const u0={clone:Aa,merge:Hn};var U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Aa(e.uniforms),this.uniformsGroups=D1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Cd extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Os=new F,Gf=new Ee,Wf=new Ee;class Un extends Cd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,Wf),t.subVectors(Wf,Gf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ea=-90,ta=1;class h0 extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(ea,ta,e,t);s.layers=this.layers,this.add(s);const r=new Un(ea,ta,e,t);r.layers=this.layers,this.add(r);const a=new Un(ea,ta,e,t);a.layers=this.layers,this.add(a);const o=new Un(ea,ta,e,t);o.layers=this.layers,this.add(o);const l=new Un(ea,ta,e,t);l.layers=this.layers,this.add(l);const c=new Un(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Pd extends fn{constructor(e=[],t=Sr,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class d0 extends Zs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Aa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:is});r.uniforms.tEquirect.value=t;const a=new St(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=_n),new h0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Ut extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const F1={type:"move"};class Xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ld extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Id{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new F;class Ra{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class uu extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let na;const Ja=new F,ia=new F,sa=new F,ra=new Ee,Za=new Ee,f0=new mt,Sl=new F,Qa=new F,wl=new F,jf=new Ee,nh=new Ee,qf=new Ee;class Dd extends Lt{constructor(e=new uu){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Id(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new Ra(n,3,0,!1)),na.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=na,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),f0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;El(Sl.set(-.5,-.5,0),sa,a,ia,s,r),El(Qa.set(.5,-.5,0),sa,a,ia,s,r),El(wl.set(.5,.5,0),sa,a,ia,s,r),jf.set(0,0),nh.set(1,0),qf.set(1,1);let o=e.ray.intersectTriangle(Sl,Qa,wl,!1,Ja);if(o===null&&(El(Qa.set(-.5,.5,0),sa,a,ia,s,r),nh.set(0,1),o=e.ray.intersectTriangle(Sl,wl,Qa,!1,Ja),o===null))return;const l=e.ray.origin.distanceTo(Ja);l<e.near||l>e.far||t.push({distance:l,point:Ja.clone(),uv:Qn.getInterpolation(Ja,Sl,Qa,wl,jf,nh,qf,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function El(i,e,t,n,s,r){ra.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Za.x=r*ra.x-s*ra.y,Za.y=s*ra.x+r*ra.y):Za.copy(ra),i.copy(e),i.x+=Za.x,i.y+=Za.y,i.applyMatrix4(f0)}const Xf=new F,Yf=new Pt,Kf=new Pt,N1=new F,Jf=new mt,Tl=new F,ih=new zi,Zf=new mt,sh=new Go;class p0 extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ls),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tl),this.boundingBox.expandByPoint(Tl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tl),this.boundingSphere.expandByPoint(Tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(Zf.copy(s).invert(),sh.copy(e.ray).applyMatrix4(Zf),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Yf.fromBufferAttribute(s.attributes.skinIndex,e),Kf.fromBufferAttribute(s.attributes.skinWeight,e),Xf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Kf.getComponent(r);if(a!==0){const o=Yf.getComponent(r);Jf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(N1.copy(Xf).applyMatrix4(Jf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ud extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fr extends fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zn,u=zn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qf=new mt,z1=new mt;class hu{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:z1;Qf.multiplyMatrices(o,t[r]),Qf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new hu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fr(t,e,e,qn,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ud),this.bones.push(a),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Lo extends vn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const aa=new mt,$f=new mt,Al=[],ep=new ls,O1=new mt,$a=new St,eo=new zi;class ti extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,O1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ls),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),ep.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(ep)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),eo.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),$f.multiplyMatrices(n,aa),$a.matrixWorld=$f,$a.raycast(e,Al);for(let a=0,o=Al.length;a<o;a++){const l=Al[a];l.instanceId=r,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Vo,di));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rh=new F,B1=new F,H1=new xt;class Hs{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=rh.subVectors(n,t).cross(B1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(rh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||H1.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ar=new zi,V1=new Ee(.5,.5),Rl=new F;class du{constructor(e=new Hs,t=new Hs,n=new Hs,s=new Hs,r=new Hs,a=new Hs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],M=r[9],p=r[10],m=r[11],b=r[12],g=r[13],v=r[14],y=r[15];if(s[0].setComponents(c-a,d-u,m-x,y-b).normalize(),s[1].setComponents(c+a,d+u,m+x,y+b).normalize(),s[2].setComponents(c+o,d+h,m+M,y+g).normalize(),s[3].setComponents(c-o,d-h,m-M,y-g).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,y-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,y-v).normalize(),t===Pi)s[5].setComponents(c+l,d+f,m+p,y+v).normalize();else if(t===Ro)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);const t=V1.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Rl.x=s.normal.x>0?e.max.x:e.min.x,Rl.y=s.normal.y>0?e.max.y:e.min.y,Rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class er extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hc=new F,Vc=new F,tp=new mt,to=new Go,Cl=new zi,ah=new F,np=new F;class Ba extends Lt{constructor(e=new It,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),Vc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hc.distanceTo(Vc);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;tp.copy(s).invert(),to.copy(e.ray).applyMatrix4(tp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let M=d,p=x-1;M<p;M+=c){const m=u.getX(M),b=u.getX(M+1),g=Pl(this,e,to,l,m,b,M);g&&t.push(g)}if(this.isLineLoop){const M=u.getX(x-1),p=u.getX(d),m=Pl(this,e,to,l,M,p,x-1);m&&t.push(m)}}else{const d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let M=d,p=x-1;M<p;M+=c){const m=Pl(this,e,to,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Pl(this,e,to,l,x-1,d,x-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pl(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),Vc.fromBufferAttribute(o,r),t.distanceSqToSegment(Hc,Vc,ah,np)>n)return;ah.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ah);if(!(c<e.near||c>e.far))return{distance:c,point:np.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ip=new F,sp=new F;class Wo extends Ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ip.fromBufferAttribute(t,s),sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ip.distanceTo(sp);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class m0 extends Ba{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Er extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rp=new mt,Vh=new Go,Ll=new zi,Il=new F;class Ca extends Lt{constructor(e=new It,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,e.ray.intersectsSphere(Ll)===!1)return;rp.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(rp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=f,M=d;x<M;x++){const p=c.getX(x);Il.fromBufferAttribute(h,p),ap(Il,p,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=f,M=d;x<M;x++)Il.fromBufferAttribute(h,x),ap(Il,x,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ap(i,e,t,n,s,r,a){const o=Vh.distanceSqToPoint(i);if(o<t){const l=new F;Vh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class g0 extends fn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kd extends fn{constructor(e,t,n=Ks,s,r,a,o=zn,l=zn,c,u=Ma,h=1){if(u!==Ma&&u!==Sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Fd extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ha extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xt extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let x=0;const M=[],p=n/2;let m=0;b(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function b(){const v=new F,y=new F;let w=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const _=[],S=C/r,T=S*(t-e)+e;for(let R=0;R<=s;R++){const D=R/s,N=D*l+o,P=Math.sin(N),I=Math.cos(N);y.x=T*P,y.y=-S*n+p,y.z=T*I,h.push(y.x,y.y,y.z),v.set(P,E,I).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-S),_.push(x++)}M.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){const S=M[_][C],T=M[_+1][C],R=M[_+1][C+1],D=M[_][C+1];(e>0||_!==0)&&(u.push(S,T,D),w+=3),(t>0||_!==r-1)&&(u.push(T,R,D),w+=3)}c.addGroup(m,w,0),m+=w}function g(v){const y=x,w=new Ee,E=new F;let C=0;const _=v===!0?e:t,S=v===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),x++;const T=x;for(let R=0;R<=s;R++){const N=R/s*l+o,P=Math.cos(N),I=Math.sin(N);E.x=_*I,E.y=p*S,E.z=_*P,h.push(E.x,E.y,E.z),f.push(0,S,0),w.x=P*.5+.5,w.y=I*.5*S+.5,d.push(w.x,w.y),x++}for(let R=0;R<s;R++){const D=y+R,N=T+R;v===!0?u.push(N,N+1,D):u.push(N+1,N,D),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fu extends Xt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new fu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jo extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const g=new F,v=new F,y=new F;for(let w=0;w<t.length;w+=3)d(t[w+0],g),d(t[w+1],v),d(t[w+2],y),l(g,v,y,b)}function l(b,g,v,y){const w=y+1,E=[];for(let C=0;C<=w;C++){E[C]=[];const _=b.clone().lerp(v,C/w),S=g.clone().lerp(v,C/w),T=w-C;for(let R=0;R<=T;R++)R===0&&C===w?E[C][R]=_:E[C][R]=_.clone().lerp(S,R/T)}for(let C=0;C<w;C++)for(let _=0;_<2*(w-C)-1;_++){const S=Math.floor(_/2);_%2===0?(f(E[C][S+1]),f(E[C+1][S]),f(E[C][S])):(f(E[C][S+1]),f(E[C+1][S+1]),f(E[C+1][S]))}}function c(b){const g=new F;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(b),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function u(){const b=new F;for(let g=0;g<r.length;g+=3){b.x=r[g+0],b.y=r[g+1],b.z=r[g+2];const v=p(b)/2/Math.PI+.5,y=m(b)/Math.PI+.5;a.push(v,1-y)}x(),h()}function h(){for(let b=0;b<a.length;b+=6){const g=a[b+0],v=a[b+2],y=a[b+4],w=Math.max(g,v,y),E=Math.min(g,v,y);w>.9&&E<.1&&(g<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),y<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,g){const v=b*3;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function x(){const b=new F,g=new F,v=new F,y=new F,w=new Ee,E=new Ee,C=new Ee;for(let _=0,S=0;_<r.length;_+=9,S+=6){b.set(r[_+0],r[_+1],r[_+2]),g.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),w.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),y.copy(b).add(g).add(v).divideScalar(3);const T=p(y);M(w,S+0,b,T),M(E,S+2,g,T),M(C,S+4,v,T)}}function M(b,g,v,y){y<0&&b.x===1&&(a[g]=b.x-1),v.x===0&&v.z===0&&(a[g]=y/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.vertices,e.indices,e.radius,e.details)}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new mt;for(let d=0;d<=e;d++){const x=d/e;s[d]=this.getTangentAt(x,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pu extends Oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class b0 extends pu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Dl=new F,oh=new Nd,lh=new Nd,ch=new Nd;class Pa extends Oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Dl.subVectors(s[0],s[1]).add(s[0]),c=Dl);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),x<1e-4&&(x=M),p<1e-4&&(p=M),oh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,M,p),lh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,M,p),ch.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,M,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),lh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ch.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(oh.calc(l),lh.calc(l),ch.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function op(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function G1(i,e){const t=1-i;return t*t*e}function W1(i,e){return 2*(1-i)*i*e}function j1(i,e){return i*i*e}function vo(i,e,t,n){return G1(i,e)+W1(i,t)+j1(i,n)}function q1(i,e){const t=1-i;return t*t*t*e}function X1(i,e){const t=1-i;return 3*t*t*i*e}function Y1(i,e){return 3*(1-i)*i*i*e}function K1(i,e){return i*i*i*e}function xo(i,e,t,n,s){return q1(i,e)+X1(i,t)+Y1(i,n)+K1(i,s)}class zd extends Oi{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,s.x,r.x,a.x,o.x),xo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class v0 extends Oi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,s.x,r.x,a.x,o.x),xo(e,s.y,r.y,a.y,o.y),xo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Od extends Oi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class x0 extends Oi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bd extends Oi{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(vo(e,s.x,r.x,a.x),vo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hd extends Oi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(vo(e,s.x,r.x,a.x),vo(e,s.y,r.y,a.y),vo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vd extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(op(o,l.x,c.x,u.x,h.x),op(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}}var Gh=Object.freeze({__proto__:null,ArcCurve:b0,CatmullRomCurve3:Pa,CubicBezierCurve:zd,CubicBezierCurve3:v0,EllipseCurve:pu,LineCurve:Od,LineCurve3:x0,QuadraticBezierCurve:Bd,QuadraticBezierCurve3:Hd,SplineCurve:Vd});class _0 extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Gh[s.type]().fromJSON(s))}return this}}class Wh extends _0{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Od(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Bd(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new zd(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new pu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gd extends Wh{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Wh().fromJSON(s))}return this}}function J1(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=y0(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tb(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){const d=i[f],x=i[f+1];d<o&&(o=d),x<l&&(l=x),d>u&&(u=d),x>h&&(h=x)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Io(r,a,t,o,l,c,0),a}function y0(i,e,t,n,s){let r;if(s===db(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lp(a/n|0,i[a],i[a+1],r);return r&&La(r,r.next)&&(Uo(r),r=r.next),r}function Tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(La(t,t.next)||en(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Io(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ab(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Q1(i,n,s,r):Z1(i)){e.push(l.i,i.i,c.i),Uo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$1(Tr(i),e),Io(i,e,t,n,s,r,2)):a===2&&eb(i,e,t,n,s,r):Io(Tr(i),e,t,n,s,r,1);break}}}function Z1(i){const e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=d&&lo(s,o,r,l,a,c,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Q1(i,e,t,n){const s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),x=Math.min(u,h,f),M=Math.max(o,l,c),p=Math.max(u,h,f),m=jh(d,x,e,t,n),b=jh(M,p,e,t,n);let g=i.prevZ,v=i.nextZ;for(;g&&g.z>=m&&v&&v.z<=b;){if(g.x>=d&&g.x<=M&&g.y>=x&&g.y<=p&&g!==s&&g!==a&&lo(o,u,l,h,c,f,g.x,g.y)&&en(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=d&&v.x<=M&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&lo(o,u,l,h,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=m;){if(g.x>=d&&g.x<=M&&g.y>=x&&g.y<=p&&g!==s&&g!==a&&lo(o,u,l,h,c,f,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=M&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&lo(o,u,l,h,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $1(i,e){let t=i;do{const n=t.prev,s=t.next.next;!La(n,s)&&S0(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),Uo(t),Uo(t.next),t=i=s),t=t.next}while(t!==i);return Tr(t)}function eb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cb(a,o)){let l=w0(a,o);a=Tr(a,a.next),l=Tr(l,l.next),Io(a,e,t,n,s,r,0),Io(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tb(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=y0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(lb(c))}s.sort(nb);for(let r=0;r<s.length;r++)t=ib(s[r],t);return t}function nb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ib(i,e){const t=sb(i,e);if(!t)return e;const n=w0(t,i);return Tr(n,n.next),Tr(t,t.next)}function sb(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(La(i,t))return t;do{if(La(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&M0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&rb(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function rb(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function ab(i,e,t,n){let s=i;do s.z===0&&(s.z=jh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ob(s)}function ob(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function M0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function lo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&M0(i,e,t,n,s,r,a,o)}function cb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ub(i,e)&&(Do(i,e)&&Do(e,i)&&hb(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||La(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function S0(i,e,t,n){const s=kl(en(i,e,t)),r=kl(en(i,e,n)),a=kl(en(t,n,i)),o=kl(en(t,n,e));return!!(s!==r&&a!==o||s===0&&Ul(i,t,e)||r===0&&Ul(i,n,e)||a===0&&Ul(t,i,n)||o===0&&Ul(t,e,n))}function Ul(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function kl(i){return i>0?1:i<0?-1:0}function ub(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&S0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function hb(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function w0(i,e){const t=qh(i.i,i.x,i.y),n=qh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lp(i,e,t,n){const s=qh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function db(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class fb{static triangulate(e,t,n=2){return J1(e,t,n)}}class pa{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return pa.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];cp(e),up(n,e);let a=e.length;t.forEach(cp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,up(n,t[l]);const o=fb.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function cp(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function up(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ar extends jo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ar(e.radius,e.detail)}}class qo extends It{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new F,f=new Ee,d=new F,x=new F,M=new F;let p=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(x)}for(let b=0;b<=t;b++){const g=n+b*u*s,v=Math.sin(g),y=Math.cos(g);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*y,a.push(h.x,h.y,h.z),f.x=b/t,f.y=w/(e.length-1),o.push(f.x,f.y);const E=l[3*w+0]*v,C=l[3*w+1],_=l[3*w+0]*y;c.push(E,C,_)}}for(let b=0;b<t;b++)for(let g=0;g<e.length-1;g++){const v=g+b*e.length,y=v,w=v+e.length,E=v+e.length+1,C=v+1;r.push(y,w,C),r.push(E,C,w)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.points,e.segments,e.phiStart,e.phiLength)}}class ko extends jo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ko(e.radius,e.detail)}}class xn extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],x=[],M=[],p=[];for(let m=0;m<u;m++){const b=m*f-a;for(let g=0;g<c;g++){const v=g*h-r;x.push(v,-b,0),M.push(0,0,1),p.push(g/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const g=b+c*m,v=b+c*(m+1),y=b+1+c*(m+1),w=b+1+c*m;d.push(g,v,w),d.push(v,y,w)}this.setIndex(d),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(M,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ki extends It{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const f=(t-e)/s,d=new F,x=new Ee;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){const m=r+p/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let M=0;M<s;M++){const p=M*(n+1);for(let m=0;m<n;m++){const b=m+p,g=b,v=b+n+1,y=b+n+2,w=b+1;o.push(g,v,w),o.push(v,y,w)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mu extends It{constructor(e=new Gd([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(a,2));function c(u){const h=s.length/3,f=u.extractPoints(t);let d=f.shape;const x=f.holes;pa.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=x.length;p<m;p++){const b=x[p];pa.isClockWise(b)===!0&&(x[p]=b.reverse())}const M=pa.triangulateShape(d,x);for(let p=0,m=x.length;p<m;p++){const b=x[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){const b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=M.length;p<m;p++){const b=M[p],g=b[0]+h,v=b[1]+h,y=b[2]+h;n.push(g,v,y),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return pb(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new mu(n,e.curveSegments)}}function pb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class yn extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new F,f=new F,d=[],x=[],M=[],p=[];for(let m=0;m<=n;m++){const b=[],g=m/n;let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){const w=y/t;h.x=-e*Math.cos(s+w*r)*Math.sin(a+g*o),h.y=e*Math.cos(a+g*o),h.z=e*Math.sin(s+w*r)*Math.sin(a+g*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),p.push(w+v,1-g),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){const g=u[m][b+1],v=u[m][b],y=u[m+1][b],w=u[m+1][b+1];(m!==0||a>0)&&d.push(g,v,w),(m!==n-1||l<Math.PI)&&d.push(v,y,w)}this.setIndex(d),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(M,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dn extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){const M=x/s*r,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(M),h.y=(e+t*Math.cos(p))*Math.sin(M),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){const M=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,b=(s+1)*d+x;a.push(M,p,b),a.push(p,m,b)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Rr extends It{constructor(e=new Hd(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Ee;let u=new F;const h=[],f=[],d=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function M(){for(let g=0;g<t;g++)p(g);p(r===!1?t:0),b(),m()}function p(g){u=e.getPointAt(g/t,u);const v=a.normals[g],y=a.binormals[g];for(let w=0;w<=s;w++){const E=w/s*Math.PI*2,C=Math.sin(E),_=-Math.cos(E);l.x=_*v.x+C*y.x,l.y=_*v.y+C*y.y,l.z=_*v.z+C*y.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let g=1;g<=t;g++)for(let v=1;v<=s;v++){const y=(s+1)*(g-1)+(v-1),w=(s+1)*g+(v-1),E=(s+1)*g+v,C=(s+1)*(g-1)+v;x.push(y,w,C),x.push(w,E,C)}}function b(){for(let g=0;g<=t;g++)for(let v=0;v<=s;v++)c.x=g/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Rr(new Gh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Nt extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bi extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class E0 extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class T0 extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Fl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gb(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hp(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function A0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Va{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class R0 extends Va{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:br,endingEnd:br}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vr:r=e,o=2*t-n;break;case To:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vr:a=e,l=2*n-t;break;case To:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),M=x*x,p=M*x,m=-f*p+2*f*M-f*x,b=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*x+1,g=(-1-d)*p+(1.5+d)*M+.5*x,v=d*p-d*M;for(let y=0;y!==o;++y)r[y]=m*a[u+y]+b*a[c+y]+g*a[l+y]+v*a[h+y];return r}}class Wd extends Va{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}}class C0 extends Va{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class _i{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fl(t,this.TimeBufferType),this.values=Fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fl(e.times,Array),values:Fl(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new C0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new R0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case ql:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&mb(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ql,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){const M=t[h+x];if(M!==t[f+x]||M!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Ea;class Nr extends _i{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=wa;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class jd extends _i{constructor(e,t,n,s){super(e,t,n,s)}}jd.prototype.ValueTypeName="color";class Cr extends _i{constructor(e,t,n,s){super(e,t,n,s)}}Cr.prototype.ValueTypeName="number";class P0 extends Va{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Pr extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new P0(this.times,this.values,this.getValueSize(),e)}}Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class zr extends _i{constructor(e,t,n){super(e,t,n)}}zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=wa;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends _i{constructor(e,t,n,s){super(e,t,n,s)}}Lr.prototype.ValueTypeName="vector";class Gc{constructor(e="",t=-1,n=[],s=lu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(vb(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(_i.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=gb(l);l=hp(l,1,u),c=hp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Cr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,x,M){if(d.length!==0){const p=[],m=[];A0(d,p,m,x),p.length!==0&&M.push(new h(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let M=0;M<f[x].morphTargets.length;M++)d[f[x].morphTargets[M]]=-1;for(const M in d){const p=[],m=[];for(let b=0;b!==f[x].morphTargets.length;++b){const g=f[x];p.push(g.time),m.push(g.morphTarget===M?1:0)}s.push(new Cr(".morphTargetInfluence["+M+"]",p,m))}l=d.length*a}else{const d=".bones["+t[h].name+"]";n(Lr,d+".position",f,"pos",s),n(Pr,d+".quaternion",f,"rot",s),n(Lr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function bb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cr;case"vector":case"vector2":case"vector3":case"vector4":return Lr;case"color":return jd;case"quaternion":return Pr;case"bool":case"boolean":return Nr;case"string":return zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=bb(i.type);if(i.times===void 0){const t=[],n=[];A0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class L0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const I0=new L0;class Or{constructor(e){this.manager=e!==void 0?e:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Or.DEFAULT_MATERIAL_NAME="__DEFAULT";const vs={};class xb extends Error{constructor(e,t){super(e),this.response=t}}class qd extends Or{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=es.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(vs[e]!==void 0){vs[e].push({onLoad:t,onProgress:n,onError:s});return}vs[e]=[],vs[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=vs[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,x=d!==0;let M=0;const p=new ReadableStream({start(m){b();function b(){h.read().then(({done:g,value:v})=>{if(g)m.close();else{M+=v.byteLength;const y=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:d});for(let w=0,E=u.length;w<E;w++){const C=u[w];C.onProgress&&C.onProgress(y)}m.enqueue(v),b()}},g=>{m.error(g)})}}});return new Response(p)}else throw new xb(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(x=>d.decode(x))}}}).then(c=>{es.add(`file:${e}`,c);const u=vs[e];delete vs[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=vs[e];if(u===void 0)throw this.manager.itemError(e),c;delete vs[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const oa=new WeakMap;class D0 extends Or{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=es.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=oa.get(a);h===void 0&&(h=[],oa.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Co("img");function l(){u(),t&&t(this);const h=oa.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}oa.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),es.remove(`image:${e}`);const f=oa.get(this)||[];for(let d=0;d<f.length;d++){const x=f[d];x.onError&&x.onError(h)}oa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),es.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class gu extends Or{constructor(e){super(e)}load(e,t,n,s){const r=new fn,a=new D0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Xo extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xd extends Xo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const uh=new mt,dp=new F,fp=new F;class Yd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new du,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(dp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _b extends Yd{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ta*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class U0 extends Xo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _b}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const pp=new mt,no=new F,hh=new F;class yb extends Yd{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),no.setFromMatrixPosition(e.matrixWorld),n.position.copy(no),hh.copy(n.position),hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hh),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,n.coordinateSystem,n.reversedDepth)}}class Kd extends Xo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class bu extends Cd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mb extends Yd{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ia extends Xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Mb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ma{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class k0 extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const dh=new WeakMap;class F0 extends Or{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=es.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(dh.has(a)===!0)s&&s(dh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return es.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),dh.set(l,c),es.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class N0 extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class z0{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){tn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;tn.multiplyQuaternionsFlat(e,a,e,t,e,n),tn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const Jd="\\[\\]\\.:\\/",Sb=new RegExp("["+Jd+"]","g"),Zd="[^"+Jd+"]",wb="[^"+Jd.replace("\\.","")+"]",Eb=/((?:WC+[\/:])*)/.source.replace("WC",Zd),Tb=/(WCOD+)?/.source.replace("WCOD",wb),Ab=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zd),Rb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zd),Cb=new RegExp("^"+Eb+Tb+Ab+Rb+"$"),Pb=["material","materials","bones","map"];class Lb{constructor(e,t,n){const s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ft{constructor(e,t,n){this.path=t,this.parsedPath=n||Ft.parseTrackName(t),this.node=Ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ft.Composite(e,t,n):new Ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sb,"")}static parseTrackName(e){const t=Cb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Pb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ft.Composite=Lb;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class O0{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:br,endingEnd:br};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Vm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Wm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case lu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===Gm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Hm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=vr,s.endingEnd=vr):(e?s.endingStart=this.zeroSlopeAtStart?vr:br:s.endingStart=To,t?s.endingEnd=this.zeroSlopeAtEnd?vr:br:s.endingEnd=To)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Ib=new Float32Array(1);class B0 extends $s{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const f=s[h],d=f.name;let x=u[d];if(x!==void 0)++x.referenceCount,a[h]=x;else{if(x=a[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,d));continue}const M=t&&t._propertyBindings[h].binding.parsedPath;x=new z0(Ft.create(n,d,M),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,d),a[h]=x}o[h].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Wd(new Float32Array(2),new Float32Array(2),1,Ib),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Gc.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=lu),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new O0(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Gc.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function mp(i,e,t,n){const s=Db(n);switch(t){case vd:return i*e;case Vo:return i*e/s.components*s.byteLength;case ru:return i*e/s.components*s.byteLength;case _d:return i*e*2/s.components*s.byteLength;case au:return i*e*2/s.components*s.byteLength;case xd:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case ou:return i*e*4/s.components*s.byteLength;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:case pc:return Math.max(i,16)*Math.max(e,8)/4;case hc:case fc:return Math.max(i,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Db(i){switch(i){case Di:case pd:return{byteLength:1,components:1};case _a:case md:case kr:return{byteLength:2,components:1};case iu:case su:return{byteLength:2,components:4};case Ks:case nu:case di:return{byteLength:4,components:1};case gd:case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tu);function H0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ub(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){const x=h[f],M=h[d];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){const M=h[d];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fb=`#ifdef USE_ALPHAHASH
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
#endif`,Nb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ob=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hb=`#ifdef USE_AOMAP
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
#endif`,Vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gb=`#ifdef USE_BATCHING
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
#endif`,Wb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yb=`#ifdef USE_IRIDESCENCE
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
#endif`,Kb=`#ifdef USE_BUMPMAP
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Dv=`struct PhysicalMaterial {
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
}`,Uv=`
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:kb,alphahash_pars_fragment:Fb,alphamap_fragment:Nb,alphamap_pars_fragment:zb,alphatest_fragment:Ob,alphatest_pars_fragment:Bb,aomap_fragment:Hb,aomap_pars_fragment:Vb,batching_pars_vertex:Gb,batching_vertex:Wb,begin_vertex:jb,beginnormal_vertex:qb,bsdfs:Xb,iridescence_fragment:Yb,bumpmap_pars_fragment:Kb,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:Zb,clipping_planes_pars_vertex:Qb,clipping_planes_vertex:$b,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:sv,cube_uv_reflection_fragment:rv,defaultnormal_vertex:av,displacementmap_pars_vertex:ov,displacementmap_vertex:lv,emissivemap_fragment:cv,emissivemap_pars_fragment:uv,colorspace_fragment:hv,colorspace_pars_fragment:dv,envmap_fragment:fv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Av,envmap_vertex:bv,fog_vertex:vv,fog_pars_vertex:xv,fog_fragment:_v,fog_pars_fragment:yv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:Sv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Tv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Uv,lights_fragment_maps:kv,lights_fragment_end:Fv,logdepthbuf_fragment:Nv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Ov,logdepthbuf_vertex:Bv,map_fragment:Hv,map_pars_fragment:Vv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:jv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Xv,morphcolor_vertex:Yv,morphnormal_vertex:Kv,morphtarget_pars_vertex:Jv,morphtarget_vertex:Zv,normal_fragment_begin:Qv,normal_fragment_maps:$v,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:ux,project_vertex:hx,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:bx,shadowmap_vertex:vx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:Mx,skinnormal_vertex:Sx,specularmap_fragment:wx,specularmap_pars_fragment:Ex,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Ix,worldpos_vertex:Dx,background_vert:Ux,background_frag:kx,backgroundCube_vert:Fx,backgroundCube_frag:Nx,cube_vert:zx,cube_frag:Ox,depth_vert:Bx,depth_frag:Hx,distanceRGBA_vert:Vx,distanceRGBA_frag:Gx,equirect_vert:Wx,equirect_frag:jx,linedashed_vert:qx,linedashed_frag:Xx,meshbasic_vert:Yx,meshbasic_frag:Kx,meshlambert_vert:Jx,meshlambert_frag:Zx,meshmatcap_vert:Qx,meshmatcap_frag:$x,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:u_,shadow_frag:h_,sprite_vert:d_,sprite_frag:f_},Le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ti={basic:{uniforms:Hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Hn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Hn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new We(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Hn([Le.points,Le.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Hn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Hn([Le.common,Le.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Hn([Le.sprite,Le.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Hn([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Hn([Le.lights,Le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ti.physical={uniforms:Hn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Nl={r:0,b:0,g:0},or=new Ln,p_=new mt;function m_(i,e,t,n,s,r,a){const o=new We(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function x(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function M(g){let v=!1;const y=x(g);y===null?m(o,l):y&&y.isColor&&(m(y,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(g,v){const y=x(v);y&&(y.isCubeTexture||y.mapping===Ho)?(u===void 0&&(u=new St(new Ui(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Aa(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),or.copy(v.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(or)),u.material.toneMapped=At.getTransfer(y.colorSpace)!==Ht,(h!==y||f!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new St(new xn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Aa(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=At.getTransfer(y.colorSpace)!==Ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,v){g.getRGB(Nl,c0(i)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,v,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,m(o,l)},render:M,addToRenderList:p,dispose:b}}function g_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,T,R,D,N){let P=!1;const I=h(D,R,T);r!==I&&(r=I,c(r.object)),P=d(S,D,R,N),P&&x(S,D,R,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,v(S,T,R,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,T,R){const D=R.wireframe===!0;let N=n[S.id];N===void 0&&(N={},n[S.id]=N);let P=N[T.id];P===void 0&&(P={},N[T.id]=P);let I=P[D];return I===void 0&&(I=f(l()),P[D]=I),I}function f(S){const T=[],R=[],D=[];for(let N=0;N<t;N++)T[N]=0,R[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,T,R,D){const N=r.attributes,P=T.attributes;let I=0;const O=R.getAttributes();for(const k in O)if(O[k].location>=0){const te=N[k];let V=P[k];if(V===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),te===void 0||te.attribute!==V||V&&te.data!==V.data)return!0;I++}return r.attributesNum!==I||r.index!==D}function x(S,T,R,D){const N={},P=T.attributes;let I=0;const O=R.getAttributes();for(const k in O)if(O[k].location>=0){let te=P[k];te===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));const V={};V.attribute=te,te&&te.data&&(V.data=te.data),N[k]=V,I++}r.attributes=N,r.attributesNum=I,r.index=D}function M(){const S=r.newAttributes;for(let T=0,R=S.length;T<R;T++)S[T]=0}function p(S){m(S,0)}function m(S,T){const R=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;R[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),N[S]!==T&&(i.vertexAttribDivisor(S,T),N[S]=T)}function b(){const S=r.newAttributes,T=r.enabledAttributes;for(let R=0,D=T.length;R<D;R++)T[R]!==S[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function g(S,T,R,D,N,P,I){I===!0?i.vertexAttribIPointer(S,T,R,N,P):i.vertexAttribPointer(S,T,R,D,N,P)}function v(S,T,R,D){M();const N=D.attributes,P=R.getAttributes(),I=T.defaultAttributeValues;for(const O in P){const k=P[O];if(k.location>=0){let G=N[O];if(G===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const te=G.normalized,V=G.itemSize,Y=e.get(G);if(Y===void 0)continue;const ue=Y.buffer,B=Y.type,J=Y.bytesPerElement,q=B===i.INT||B===i.UNSIGNED_INT||G.gpuType===nu;if(G.isInterleavedBufferAttribute){const Z=G.data,he=Z.stride,me=G.offset;if(Z.isInstancedInterleavedBuffer){for(let Se=0;Se<k.locationSize;Se++)m(k.location+Se,Z.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Se=0;Se<k.locationSize;Se++)p(k.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Se=0;Se<k.locationSize;Se++)g(k.location+Se,V/k.locationSize,B,te,he*J,(me+V/k.locationSize*Se)*J,q)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z,G.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Z=0;Z<k.locationSize;Z++)g(k.location+Z,V/k.locationSize,B,te,V*J,V/k.locationSize*Z*J,q)}}else if(I!==void 0){const te=I[O];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(k.location,te);break;case 3:i.vertexAttrib3fv(k.location,te);break;case 4:i.vertexAttrib4fv(k.location,te);break;default:i.vertexAttrib1fv(k.location,te)}}}}b()}function y(){C();for(const S in n){const T=n[S];for(const R in T){const D=T[R];for(const N in D)u(D[N].object),delete D[N];delete T[R]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const T=n[S.id];for(const R in T){const D=T[R];for(const N in D)u(D[N].object),delete D[N];delete T[R]}delete n[S.id]}function E(S){for(const T in n){const R=n[T];if(R[S.id]===void 0)continue;const D=R[S.id];for(const N in D)u(D[N].object),delete D[N];delete R[S.id]}}function C(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:p,disableUnusedAttributes:b}}function b_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let x=0;for(let M=0;M<h;M++)x+=u[M]*f[M];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function v_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Di&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==di&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:y,maxSamples:w}}function x_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Hs,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const x=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{const b=r?0:n,g=b*4;let v=m.clippingState||null;l.value=v,v=u(x,f,g,d);for(let y=0;y!==g;++y)v[y]=t[y];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,x){const M=h!==null?h.length:0;let p=null;if(M!==0){if(p=l.value,x!==!0||p===null){const m=d+M*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let g=0,v=d;g!==M;++g,v+=4)a.copy(h[g]).applyMatrix4(b,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function __(i){let e=new WeakMap;function t(a,o){return o===cc?a.mapping=Sr:o===uc&&(a.mapping=wr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===cc||o===uc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new d0(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ha=4,gp=[.125,.215,.35,.446,.526,.582],mr=20,fh=new bu,bp=new We;let ph=null,mh=0,gh=0,bh=!1;const pr=(1+Math.sqrt(5))/2,la=1/pr,vp=[new F(-pr,la,0),new F(pr,la,0),new F(-la,0,pr),new F(la,0,pr),new F(0,pr,-la),new F(0,pr,la),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],y_=new F;class Wc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=y_}=r;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=bh,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:kr,format:qn,colorSpace:On,depthBuffer:!1},s=xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=S_(r,e,t)}return s}_compileMaterial(e){const t=new St(this._lodPlanes[0],e);this._renderer.compile(t,fh)}_sceneToCubeUV(e,t,n,s,r){const l=new Un(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(bp),h.toneMapping=Es,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const M=new Mt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),p=new St(new Ui,M);let m=!1;const b=e.background;b?b.isColor&&(M.color.copy(b),e.background=null,m=!0):(M.color.copy(bp),m=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[g],r.y,r.z)):v===1?(l.up.set(0,0,c[g]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[g],r.z)):(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[g]));const y=this._cubeSize;zl(s,v*y,g>2?y:0,y,y),h.setRenderTarget(s),m&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Sr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;zl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,fh)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vp[(s-r-1)%vp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new St(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mr-1),M=r/x,p=isFinite(r)?1+Math.floor(u*M):mr;p>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mr}`);const m=[];let b=0;for(let E=0;E<mr;++E){const C=E/M,_=Math.exp(-C*C/2);m.push(_),E===0?b+=_:E<p&&(b+=2*_)}for(let E=0;E<m.length;E++)m[E]=m[E]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:g}=this;f.dTheta.value=x,f.mipInt.value=g-n;const v=this._sizeLods[s],y=3*v*(s>g-ha?s-g+ha:0),w=4*(this._cubeSize-v);zl(t,y,w,3*v,2*v),l.setRenderTarget(t),l.render(h,fh)}}function M_(i){const e=[],t=[],n=[];let s=i;const r=i-ha+1+gp.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ha?l=gp[a-i+ha-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,M=3,p=2,m=1,b=new Float32Array(M*x*d),g=new Float32Array(p*x*d),v=new Float32Array(m*x*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,C=w>2?0:-1,_=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(_,M*x*w),g.set(f,p*x*w);const S=[w,w,w,w,w,w];v.set(S,m*x*w)}const y=new It;y.setAttribute("position",new vn(b,M)),y.setAttribute("uv",new vn(g,p)),y.setAttribute("faceIndex",new vn(v,m)),e.push(y),s>ha&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xp(i,e,t){const n=new Zs(i,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function S_(i,e,t){const n=new Float32Array(mr),s=new F(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function _p(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function yp(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function w_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===cc||l===uc,u=l===Sr||l===wr;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Wc(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Wc(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function E_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,e,t,n){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,x=h.attributes.position;let M=0;if(d!==null){const b=d.array;M=d.version;for(let g=0,v=b.length;g<v;g+=3){const y=b[g+0],w=b[g+1],E=b[g+2];f.push(y,w,w,E,E,y)}}else if(x!==void 0){const b=x.array;M=x.version;for(let g=0,v=b.length/3-1;g<v;g+=3){const y=g+0,w=g+1,E=g+2;f.push(y,w,w,E,E,y)}}else return;const p=new(n0(f)?Rd:Ad)(f,1);p.version=M;const m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function A_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*a,x),t.update(d,n,x))}function u(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let p=0;for(let m=0;m<x;m++)p+=d[m];t.update(p,n,1)}function h(f,d,x,M){if(x===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],M[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,x);let m=0;for(let b=0;b<x;b++)m+=d[b]*M[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function R_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C_(i,e,t){const n=new WeakMap,s=new Pt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const x=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),p===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*w*4*h),C=new Ed(E,y,w,h);C.type=di,C.needsUpdate=!0;const _=v*4;for(let T=0;T<h;T++){const R=m[T],D=b[T],N=g[T],P=y*w*4*T;for(let I=0;I<R.count;I++){const O=I*_;x===!0&&(s.fromBufferAttribute(R,I),E[P+O+0]=s.x,E[P+O+1]=s.y,E[P+O+2]=s.z,E[P+O+3]=0),M===!0&&(s.fromBufferAttribute(D,I),E[P+O+4]=s.x,E[P+O+5]=s.y,E[P+O+6]=s.z,E[P+O+7]=0),p===!0&&(s.fromBufferAttribute(N,I),E[P+O+8]=s.x,E[P+O+9]=s.y,E[P+O+10]=s.z,E[P+O+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Ee(y,w)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const M=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const V0=new fn,Mp=new kd(1,1),G0=new Ed,W0=new a0,j0=new Pd,Sp=[],wp=[],Ep=new Float32Array(16),Tp=new Float32Array(9),Ap=new Float32Array(4);function Ga(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vu(i,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function k_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Ap.set(n),i.uniformMatrix2fv(this.addr,!1,Ap),Sn(t,n)}}function F_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Tp.set(n),i.uniformMatrix3fv(this.addr,!1,Tp),Sn(t,n)}}function N_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Ep.set(n),i.uniformMatrix4fv(this.addr,!1,Ep),Sn(t,n)}}function z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function B_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function V_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function W_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function j_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mp.compareFunction=Sd,r=Mp):r=V0,t.setTexture2D(e||r,s)}function X_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||W0,s)}function Y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||j0,s)}function K_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||G0,s)}function J_(i){switch(i){case 5126:return L_;case 35664:return I_;case 35665:return D_;case 35666:return U_;case 35674:return k_;case 35675:return F_;case 35676:return N_;case 5124:case 35670:return z_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return K_}}function Z_(i,e){i.uniform1fv(this.addr,e)}function Q_(i,e){const t=Ga(e,this.size,2);i.uniform2fv(this.addr,t)}function $_(i,e){const t=Ga(e,this.size,3);i.uniform3fv(this.addr,t)}function ey(i,e){const t=Ga(e,this.size,4);i.uniform4fv(this.addr,t)}function ty(i,e){const t=Ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ny(i,e){const t=Ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iy(i,e){const t=Ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sy(i,e){i.uniform1iv(this.addr,e)}function ry(i,e){i.uniform2iv(this.addr,e)}function ay(i,e){i.uniform3iv(this.addr,e)}function oy(i,e){i.uniform4iv(this.addr,e)}function ly(i,e){i.uniform1uiv(this.addr,e)}function cy(i,e){i.uniform2uiv(this.addr,e)}function uy(i,e){i.uniform3uiv(this.addr,e)}function hy(i,e){i.uniform4uiv(this.addr,e)}function dy(i,e,t){const n=this.cache,s=e.length,r=vu(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||V0,r[a])}function fy(i,e,t){const n=this.cache,s=e.length,r=vu(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||W0,r[a])}function py(i,e,t){const n=this.cache,s=e.length,r=vu(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||j0,r[a])}function my(i,e,t){const n=this.cache,s=e.length,r=vu(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||G0,r[a])}function gy(i){switch(i){case 5126:return Z_;case 35664:return Q_;case 35665:return $_;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return uy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}class by{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J_(t.type)}}class vy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}}class xy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const vh=/(\w+)(\])?(\[|\.)?/g;function Rp(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){const n=i.name,s=n.length;for(vh.lastIndex=0;;){const r=vh.exec(n),a=vh.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rp(t,c===void 0?new by(o,i,e):new vy(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new xy(o),Rp(t,h)),t=h}}}class Yl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);_y(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Cp(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const yy=37297;let My=0;function Sy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Pp=new xt;function wy(i){At._getMatrix(Pp,At.workingColorSpace,i);const e=`mat3( ${Pp.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Ao:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lp(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sy(i.getShaderSource(e),o)}else return r}function Ey(i,e){const t=wy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ty(i,e){let t;switch(e){case Dm:t="Linear";break;case Um:t="Reinhard";break;case km:t="Cineon";break;case Fm:t="ACESFilmic";break;case zm:t="AgX";break;case Om:t="Neutral";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ol=new F;function Ay(){At.getLuminanceCoefficients(Ol);const i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Cy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function co(i){return i!==""}function Ip(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(Ly,Dy)}const Iy=new Map;function Dy(i,e){let t=_t[e];if(t===void 0){const n=Iy.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xh(t)}const Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(Uy,ky)}function ky(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Fy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ny(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case wr:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wr&&(e="ENVMAP_MODE_REFRACTION"),e}function Oy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hd:e="ENVMAP_BLENDING_MULTIPLY";break;case Lm:e="ENVMAP_BLENDING_MIX";break;case Im:e="ENVMAP_BLENDING_ADD";break}return e}function By(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hy(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Fy(t),c=Ny(t),u=zy(t),h=Oy(t),f=By(t),d=Ry(t),x=Cy(r),M=s.createProgram();let p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(co).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(co).join(`
`),m.length>0&&(m+=`
`)):(p=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?_t.tonemapping_pars_fragment:"",t.toneMapping!==Es?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=Xh(a),a=Ip(a,t),a=Dp(a,t),o=Xh(o),o=Ip(o,t),o=Dp(o,t),a=Up(a),o=Up(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const g=b+p+a,v=b+m+o,y=Cp(s,s.VERTEX_SHADER,g),w=Cp(s,s.FRAGMENT_SHADER,v);s.attachShader(M,y),s.attachShader(M,w),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(T){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",P=R.trim(),I=D.trim(),O=N.trim();let k=!0,G=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,y,w);else{const te=Lp(s,y,"vertex"),V=Lp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+te+`
`+V)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||O==="")&&(G=!1);G&&(T.diagnostics={runnable:k,programLog:P,vertexShader:{log:I,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(y),s.deleteShader(w),C=new Yl(s,M),_=Py(s,M)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,yy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=y,this.fragmentShader=w,this}let Vy=0;class Gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wy(e),t.set(e,n)),n}}class Wy{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}}function jy(i,e,t,n,s,r,a){const o=new Td,l=new Gy,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,T,R,D){const N=R.fog,P=D.geometry,I=_.isMeshStandardMaterial?R.environment:null,O=(_.isMeshStandardMaterial?t:e).get(_.envMap||I),k=O&&O.mapping===Ho?O.image.height:null,G=x[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=te!==void 0?te.length:0;let Y=0;P.morphAttributes.position!==void 0&&(Y=1),P.morphAttributes.normal!==void 0&&(Y=2),P.morphAttributes.color!==void 0&&(Y=3);let ue,B,J,q;if(G){const Rt=Ti[G];ue=Rt.vertexShader,B=Rt.fragmentShader}else ue=_.vertexShader,B=_.fragmentShader,l.update(_),J=l.getVertexShaderID(_),q=l.getFragmentShaderID(_);const Z=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),me=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,tt=!!_.map,Ze=!!_.matcap,z=!!O,st=!!_.aoMap,De=!!_.lightMap,Ue=!!_.bumpMap,ve=!!_.normalMap,Je=!!_.displacementMap,de=!!_.emissiveMap,Ye=!!_.metalnessMap,pt=!!_.roughnessMap,Et=_.anisotropy>0,U=_.clearcoat>0,A=_.dispersion>0,K=_.iridescence>0,ne=_.sheen>0,fe=_.transmission>0,ie=Et&&!!_.anisotropyMap,je=U&&!!_.clearcoatMap,we=U&&!!_.clearcoatNormalMap,Ge=U&&!!_.clearcoatRoughnessMap,Be=K&&!!_.iridescenceMap,ye=K&&!!_.iridescenceThicknessMap,Ie=ne&&!!_.sheenColorMap,nt=ne&&!!_.sheenRoughnessMap,Ve=!!_.specularMap,Re=!!_.specularColorMap,Qe=!!_.specularIntensityMap,H=fe&&!!_.transmissionMap,_e=fe&&!!_.thicknessMap,Te=!!_.gradientMap,Ne=!!_.alphaMap,ge=_.alphaTest>0,re=!!_.alphaHash,Ce=!!_.extensions;let it=Es;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(it=i.toneMapping);const Bt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:B,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:me,instancingColor:me&&D.instanceColor!==null,instancingMorph:me&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:On,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:Ze,envMap:z,envMapMode:z&&O.mapping,envMapCubeUVHeight:k,aoMap:st,lightMap:De,bumpMap:Ue,normalMap:ve,displacementMap:f&&Je,emissiveMap:de,normalMapObjectSpace:ve&&_.normalMapType===Ym,normalMapTangentSpace:ve&&_.normalMapType===Md,metalnessMap:Ye,roughnessMap:pt,anisotropy:Et,anisotropyMap:ie,clearcoat:U,clearcoatMap:je,clearcoatNormalMap:we,clearcoatRoughnessMap:Ge,dispersion:A,iridescence:K,iridescenceMap:Be,iridescenceThicknessMap:ye,sheen:ne,sheenColorMap:Ie,sheenRoughnessMap:nt,specularMap:Ve,specularColorMap:Re,specularIntensityMap:Qe,transmission:fe,transmissionMap:H,thicknessMap:_e,gradientMap:Te,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ge,alphaHash:re,combine:_.combine,mapUv:tt&&M(_.map.channel),aoMapUv:st&&M(_.aoMap.channel),lightMapUv:De&&M(_.lightMap.channel),bumpMapUv:Ue&&M(_.bumpMap.channel),normalMapUv:ve&&M(_.normalMap.channel),displacementMapUv:Je&&M(_.displacementMap.channel),emissiveMapUv:de&&M(_.emissiveMap.channel),metalnessMapUv:Ye&&M(_.metalnessMap.channel),roughnessMapUv:pt&&M(_.roughnessMap.channel),anisotropyMapUv:ie&&M(_.anisotropyMap.channel),clearcoatMapUv:je&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&M(_.sheenRoughnessMap.channel),specularMapUv:Ve&&M(_.specularMap.channel),specularColorMapUv:Re&&M(_.specularColorMap.channel),specularIntensityMapUv:Qe&&M(_.specularIntensityMap.channel),transmissionMapUv:H&&M(_.transmissionMap.channel),thicknessMapUv:_e&&M(_.thicknessMap.channel),alphaMapUv:Ne&&M(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||Et),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(tt||Ne),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&At.getTransfer(_.map.colorSpace)===Ht,decodeVideoTextureEmissive:de&&_.emissiveMap.isVideoTexture===!0&&At.getTransfer(_.emissiveMap.colorSpace)===Ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ce&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&_.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function m(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(b(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){const S=x[_.type];let T;if(S){const R=Ti[S];T=u0.clone(R.uniforms)}else T=_.uniforms;return T}function y(_,S){let T;for(let R=0,D=u.length;R<D;R++){const N=u[R];if(N.cacheKey===S){T=N,++T.usedTimes;break}}return T===void 0&&(T=new Hy(i,S,_,r),u.push(T)),T}function w(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function E(_){l.remove(_)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:y,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:C}}function qy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Np(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,d,x,M,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:M,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=M,m.group=p),e++,m}function o(h,f,d,x,M,p){const m=a(h,f,d,x,M,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(h,f,d,x,M,p){const m=a(h,f,d,x,M,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||Xy),n.length>1&&n.sort(f||Fp),s.length>1&&s.sort(f||Fp)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Yy(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Np,i.set(n,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ky(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new We};break;case"SpotLight":t={position:new F,direction:new F,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Jy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zy=0;function Qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $y(i){const e=new Ky,t=Jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new mt,a=new mt;function o(c){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,x=0,M=0,p=0,m=0,b=0,g=0,v=0,y=0,w=0,E=0;c.sort(Qy);for(let _=0,S=c.length;_<S;_++){const T=c[_],R=T.color,D=T.intensity,N=T.distance,P=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=R.r*D,h+=R.g*D,f+=R.b*D;else if(T.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(T.sh.coefficients[I],D);E++}else if(T.isDirectionalLight){const I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const O=T.shadow,k=t.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=T.shadow.matrix,b++}n.directional[d]=I,d++}else if(T.isSpotLight){const I=e.get(T);I.position.setFromMatrixPosition(T.matrixWorld),I.color.copy(R).multiplyScalar(D),I.distance=N,I.coneCos=Math.cos(T.angle),I.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),I.decay=T.decay,n.spot[M]=I;const O=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,O.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[M]=O.matrix,T.castShadow){const k=t.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=P,v++}M++}else if(T.isRectAreaLight){const I=e.get(T);I.color.copy(R).multiplyScalar(D),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=I,p++}else if(T.isPointLight){const I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),I.distance=T.distance,I.decay=T.decay,T.castShadow){const O=T.shadow,k=t.get(T);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=T.shadow.matrix,g++}n.point[x]=I,x++}else if(T.isHemisphereLight){const I=e.get(T);I.skyColor.copy(T.color).multiplyScalar(D),I.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[m]=I,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==b||C.numPointShadows!==g||C.numSpotShadows!==v||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=d,C.pointLength=x,C.spotLength=M,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=b,C.numPointShadows=g,C.numSpotShadows=v,C.numSpotMaps=y,C.numLightProbes=E,n.version=Zy++)}function l(c,u){let h=0,f=0,d=0,x=0,M=0;const p=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){const g=c[m];if(g.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),h++}else if(g.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(g.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(g.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),f++}else if(g.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function zp(i){const e=new $y(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function e2(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new zp(i),e.set(s,[o])):r>=a.length?(o=new zp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`;function i2(i,e,t){let n=new du;const s=new Ee,r=new Ee,a=new Pt,o=new E0({depthPacking:Xm}),l=new T0,c={},u=t.maxTextureSize,h={[os]:$t,[$t]:os,[Kt]:Kt},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new It;x.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new St(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let m=this.type;this.render=function(w,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const _=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(is),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=m!==Yi&&this.type===Yi,N=m===Yi&&this.type!==Yi;for(let P=0,I=w.length;P<I;P++){const O=w[P],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const G=k.getFrameExtents();if(s.multiply(G),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,k.mapSize.y=r.y)),k.map===null||D===!0||N===!0){const V=this.type!==Yi?{minFilter:zn,magFilter:zn}:{};k.map!==null&&k.map.dispose(),k.map=new Zs(s.x,s.y,V),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const te=k.getViewportCount();for(let V=0;V<te;V++){const Y=k.getViewport(V);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(a),k.updateMatrices(O,V),n=k.getFrustum(),v(E,C,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Yi&&b(k,C),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(_,S,T)};function b(w,E){const C=e.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zs(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,d,M,null)}function g(w,E,C,_){let S=null;const T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)S=T;else if(S=C.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const R=S.uuid,D=E.uuid;let N=c[R];N===void 0&&(N={},c[R]=N);let P=N[D];P===void 0&&(P=S.clone(),N[D]=P,E.addEventListener("dispose",y)),S=P}if(S.visible=E.visible,S.wireframe=E.wireframe,_===Yi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=i.properties.get(S);R.light=C}return S}function v(w,E,C,_,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Yi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const D=e.update(w),N=w.material;if(Array.isArray(N)){const P=D.groups;for(let I=0,O=P.length;I<O;I++){const k=P[I],G=N[k.materialIndex];if(G&&G.visible){const te=g(w,G,_,S);w.onBeforeShadow(i,w,E,C,D,te,k),i.renderBufferDirect(C,null,D,te,w,k),w.onAfterShadow(i,w,E,C,D,te,k)}}}else if(N.visible){const P=g(w,N,_,S);w.onBeforeShadow(i,w,E,C,D,P,null),i.renderBufferDirect(C,null,D,P,w,null),w.onAfterShadow(i,w,E,C,D,P,null)}}const R=w.children;for(let D=0,N=R.length;D<N;D++)v(R[D],E,C,_,S)}function y(w){w.target.removeEventListener("dispose",y);for(const C in c){const _=c[C],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const s2={[ic]:Eo,[sc]:oc,[rc]:lc,[Ys]:ac,[Eo]:ic,[oc]:sc,[lc]:rc,[ac]:Ys};function r2(i,e){function t(){let H=!1;const _e=new Pt;let Te=null;const Ne=new Pt(0,0,0,0);return{setMask:function(ge){Te!==ge&&!H&&(i.colorMask(ge,ge,ge,ge),Te=ge)},setLocked:function(ge){H=ge},setClear:function(ge,re,Ce,it,Bt){Bt===!0&&(ge*=it,re*=it,Ce*=it),_e.set(ge,re,Ce,it),Ne.equals(_e)===!1&&(i.clearColor(ge,re,Ce,it),Ne.copy(_e))},reset:function(){H=!1,Te=null,Ne.set(-1,0,0,0)}}}function n(){let H=!1,_e=!1,Te=null,Ne=null,ge=null;return{setReversed:function(re){if(_e!==re){const Ce=e.get("EXT_clip_control");re?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),_e=re;const it=ge;ge=null,this.setClear(it)}},getReversed:function(){return _e},setTest:function(re){re?Z(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(re){Te!==re&&!H&&(i.depthMask(re),Te=re)},setFunc:function(re){if(_e&&(re=s2[re]),Ne!==re){switch(re){case ic:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=re}},setLocked:function(re){H=re},setClear:function(re){ge!==re&&(_e&&(re=1-re),i.clearDepth(re),ge=re)},reset:function(){H=!1,Te=null,Ne=null,ge=null,_e=!1}}}function s(){let H=!1,_e=null,Te=null,Ne=null,ge=null,re=null,Ce=null,it=null,Bt=null;return{setTest:function(Rt){H||(Rt?Z(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Rt){_e!==Rt&&!H&&(i.stencilMask(Rt),_e=Rt)},setFunc:function(Rt,Gn,nn){(Te!==Rt||Ne!==Gn||ge!==nn)&&(i.stencilFunc(Rt,Gn,nn),Te=Rt,Ne=Gn,ge=nn)},setOp:function(Rt,Gn,nn){(re!==Rt||Ce!==Gn||it!==nn)&&(i.stencilOp(Rt,Gn,nn),re=Rt,Ce=Gn,it=nn)},setLocked:function(Rt){H=Rt},setClear:function(Rt){Bt!==Rt&&(i.clearStencil(Rt),Bt=Rt)},reset:function(){H=!1,_e=null,Te=null,Ne=null,ge=null,re=null,Ce=null,it=null,Bt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],x=null,M=!1,p=null,m=null,b=null,g=null,v=null,y=null,w=null,E=new We(0,0,0),C=0,_=!1,S=null,T=null,R=null,D=null,N=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,O=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=O>=2);let G=null,te={};const V=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),ue=new Pt().fromArray(V),B=new Pt().fromArray(Y);function J(H,_e,Te,Ne){const ge=new Uint8Array(4),re=i.createTexture();i.bindTexture(H,re),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Te;Ce++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(_e+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return re}const q={};q[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Ys),Ue(!1),ve(Fh),Z(i.CULL_FACE),st(is);function Z(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function he(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function me(H,_e){return h[H]!==_e?(i.bindFramebuffer(H,_e),h[H]=_e,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_e),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Se(H,_e){let Te=d,Ne=!1;if(H){Te=f.get(_e),Te===void 0&&(Te=[],f.set(_e,Te));const ge=H.textures;if(Te.length!==ge.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ce=ge.length;re<Ce;re++)Te[re]=i.COLOR_ATTACHMENT0+re;Te.length=ge.length,Ne=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Te)}function tt(H){return x!==H?(i.useProgram(H),x=H,!0):!1}const Ze={[Vs]:i.FUNC_ADD,[mm]:i.FUNC_SUBTRACT,[gm]:i.FUNC_REVERSE_SUBTRACT};Ze[bm]=i.MIN,Ze[vm]=i.MAX;const z={[xm]:i.ZERO,[ud]:i.ONE,[_m]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[Tm]:i.SRC_ALPHA_SATURATE,[wm]:i.DST_COLOR,[Mm]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[wo]:i.ONE_MINUS_SRC_ALPHA,[Em]:i.ONE_MINUS_DST_COLOR,[Sm]:i.ONE_MINUS_DST_ALPHA,[Am]:i.CONSTANT_COLOR,[Rm]:i.ONE_MINUS_CONSTANT_COLOR,[Cm]:i.CONSTANT_ALPHA,[Pm]:i.ONE_MINUS_CONSTANT_ALPHA};function st(H,_e,Te,Ne,ge,re,Ce,it,Bt,Rt){if(H===is){M===!0&&(he(i.BLEND),M=!1);return}if(M===!1&&(Z(i.BLEND),M=!0),H!==cd){if(H!==p||Rt!==_){if((m!==Vs||v!==Vs)&&(i.blendEquation(i.FUNC_ADD),m=Vs,v=Vs),Rt)switch(H){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,g=null,y=null,w=null,E.set(0,0,0),C=0,p=H,_=Rt}return}ge=ge||_e,re=re||Te,Ce=Ce||Ne,(_e!==m||ge!==v)&&(i.blendEquationSeparate(Ze[_e],Ze[ge]),m=_e,v=ge),(Te!==b||Ne!==g||re!==y||Ce!==w)&&(i.blendFuncSeparate(z[Te],z[Ne],z[re],z[Ce]),b=Te,g=Ne,y=re,w=Ce),(it.equals(E)===!1||Bt!==C)&&(i.blendColor(it.r,it.g,it.b,Bt),E.copy(it),C=Bt),p=H,_=!1}function De(H,_e){H.side===Kt?he(i.CULL_FACE):Z(i.CULL_FACE);let Te=H.side===$t;_e&&(Te=!Te),Ue(Te),H.blending===_r&&H.transparent===!1?st(is):st(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ne=H.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),de(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(H){S!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),S=H)}function ve(H){H!==dm?(Z(i.CULL_FACE),H!==T&&(H===Fh?i.cullFace(i.BACK):H===fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),T=H}function Je(H){H!==R&&(I&&i.lineWidth(H),R=H)}function de(H,_e,Te){H?(Z(i.POLYGON_OFFSET_FILL),(D!==_e||N!==Te)&&(i.polygonOffset(_e,Te),D=_e,N=Te)):he(i.POLYGON_OFFSET_FILL)}function Ye(H){H?Z(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function pt(H){H===void 0&&(H=i.TEXTURE0+P-1),G!==H&&(i.activeTexture(H),G=H)}function Et(H,_e,Te){Te===void 0&&(G===null?Te=i.TEXTURE0+P-1:Te=G);let Ne=te[Te];Ne===void 0&&(Ne={type:void 0,texture:void 0},te[Te]=Ne),(Ne.type!==H||Ne.texture!==_e)&&(G!==Te&&(i.activeTexture(Te),G=Te),i.bindTexture(H,_e||q[H]),Ne.type=H,Ne.texture=_e)}function U(){const H=te[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(H){ue.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ue.copy(H))}function nt(H){B.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function Ve(H,_e){let Te=c.get(_e);Te===void 0&&(Te=new WeakMap,c.set(_e,Te));let Ne=Te.get(H);Ne===void 0&&(Ne=i.getUniformBlockIndex(_e,H.name),Te.set(H,Ne))}function Re(H,_e){const Ne=c.get(_e).get(H);l.get(_e)!==Ne&&(i.uniformBlockBinding(_e,Ne,H.__bindingPointIndex),l.set(_e,Ne))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,te={},h={},f=new WeakMap,d=[],x=null,M=!1,p=null,m=null,b=null,g=null,v=null,y=null,w=null,E=new We(0,0,0),C=0,_=!1,S=null,T=null,R=null,D=null,N=null,ue.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:he,bindFramebuffer:me,drawBuffers:Se,useProgram:tt,setBlending:st,setMaterial:De,setFlipSided:Ue,setCullFace:ve,setLineWidth:Je,setPolygonOffset:de,setScissorTest:Ye,activeTexture:pt,bindTexture:Et,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:K,texImage2D:Be,texImage3D:ye,updateUBOMapping:Ve,uniformBlockBinding:Re,texStorage2D:we,texStorage3D:Ge,texSubImage2D:ne,texSubImage3D:fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:je,scissor:Ie,viewport:nt,reset:Qe}}function a2(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,A){return d?new OffscreenCanvas(U,A):Co("canvas")}function M(U,A,K){let ne=1;const fe=Et(U);if((fe.width>K||fe.height>K)&&(ne=K/Math.max(fe.width,fe.height)),ne<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ie=Math.floor(ne*fe.width),je=Math.floor(ne*fe.height);h===void 0&&(h=x(ie,je));const we=A?x(ie,je):h;return we.width=ie,we.height=je,we.getContext("2d").drawImage(U,0,0,ie,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ie+"x"+je+")."),we}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function p(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(U,A,K,ne,fe=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ie=A;if(A===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),A===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),A===i.RGBA){const je=fe?Ao:At.getTransfer(ne);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=je===Ht?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(U,A){let K;return U?A===null||A===Ks||A===ya?K=i.DEPTH24_STENCIL8:A===di?K=i.DEPTH32F_STENCIL8:A===_a&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ks||A===ya?K=i.DEPTH_COMPONENT24:A===di?K=i.DEPTH_COMPONENT32F:A===_a&&(K=i.DEPTH_COMPONENT16),K}function y(U,A){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==zn&&U.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function w(U){const A=U.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&u.delete(A)}function E(U){const A=U.target;A.removeEventListener("dispose",E),S(A)}function C(U){const A=n.get(U);if(A.__webglInit===void 0)return;const K=U.source,ne=f.get(K);if(ne){const fe=ne[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&_(U),Object.keys(ne).length===0&&f.delete(K)}n.remove(U)}function _(U){const A=n.get(U);i.deleteTexture(A.__webglTexture);const K=U.source,ne=f.get(K);delete ne[A.__cacheKey],a.memory.textures--}function S(U){const A=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let fe=0;fe<A.__webglFramebuffer[ne].length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[ne][fe]);else i.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)i.deleteFramebuffer(A.__webglFramebuffer[ne]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=U.textures;for(let ne=0,fe=K.length;ne<fe;ne++){const ie=n.get(K[ne]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(K[ne])}n.remove(U)}let T=0;function R(){T=0}function D(){const U=T;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),T+=1,U}function N(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function P(U,A){const K=n.get(U);if(U.isVideoTexture&&Ye(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){const ne=U.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,U,A);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function I(U,A){const K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){q(K,U,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function O(U,A){const K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){q(K,U,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function k(U,A){const K=n.get(U);if(U.version>0&&K.__version!==U.version){Z(K,U,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}const G={[xi]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},te={[zn]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},V={[Km]:i.NEVER,[t0]:i.ALWAYS,[Jm]:i.LESS,[Sd]:i.LEQUAL,[Zm]:i.EQUAL,[e0]:i.GEQUAL,[Qm]:i.GREATER,[$m]:i.NOTEQUAL};function Y(U,A){if(A.type===di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===uo||A.magFilter===ua||A.magFilter===Ci||A.minFilter===_n||A.minFilter===uo||A.minFilter===ua||A.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,te[A.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===zn||A.minFilter!==ua&&A.minFilter!==Ci||A.type===di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ue(U,A){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",w));const ne=A.source;let fe=f.get(ne);fe===void 0&&(fe={},f.set(ne,fe));const ie=N(A);if(ie!==U.__cacheKey){fe[ie]===void 0&&(fe[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),fe[ie].usedTimes++;const je=fe[U.__cacheKey];je!==void 0&&(fe[U.__cacheKey].usedTimes--,je.usedTimes===0&&_(A)),U.__cacheKey=ie,U.__webglTexture=fe[ie].texture}return K}function B(U,A,K){return Math.floor(Math.floor(U/K)/A)}function J(U,A,K,ne){const ie=U.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,ne,A.data);else{ie.sort((ye,Ie)=>ye.start-Ie.start);let je=0;for(let ye=1;ye<ie.length;ye++){const Ie=ie[je],nt=ie[ye],Ve=Ie.start+Ie.count,Re=B(nt.start,A.width,4),Qe=B(Ie.start,A.width,4);nt.start<=Ve+1&&Re===Qe&&B(nt.start+nt.count-1,A.width,4)===Re?Ie.count=Math.max(Ie.count,nt.start+nt.count-Ie.start):(++je,ie[je]=nt)}ie.length=je+1;const we=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ye=0,Ie=ie.length;ye<Ie;ye++){const nt=ie[ye],Ve=Math.floor(nt.start/4),Re=Math.ceil(nt.count/4),Qe=Ve%A.width,H=Math.floor(Ve/A.width),_e=Re,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Qe,H,_e,Te,K,ne,A.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function q(U,A,K){let ne=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=i.TEXTURE_3D);const fe=ue(U,A),ie=A.source;t.bindTexture(ne,U.__webglTexture,i.TEXTURE0+K);const je=n.get(ie);if(ie.version!==je.__version||fe===!0){t.activeTexture(i.TEXTURE0+K);const we=At.getPrimaries(At.workingColorSpace),Ge=A.colorSpace===_s?null:At.getPrimaries(A.colorSpace),Be=A.colorSpace===_s||we===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ye=M(A.image,!1,s.maxTextureSize);ye=pt(A,ye);const Ie=r.convert(A.format,A.colorSpace),nt=r.convert(A.type);let Ve=g(A.internalFormat,Ie,nt,A.colorSpace,A.isVideoTexture);Y(ne,A);let Re;const Qe=A.mipmaps,H=A.isVideoTexture!==!0,_e=je.__version===void 0||fe===!0,Te=ie.dataReady,Ne=y(A,ye);if(A.isDepthTexture)Ve=v(A.format===Sa,A.type),_e&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ve,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ye.width,ye.height,0,Ie,nt,null));else if(A.isDataTexture)if(Qe.length>0){H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ne,Ve,Qe[0].width,Qe[0].height);for(let ge=0,re=Qe.length;ge<re;ge++)Re=Qe[ge],H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Ie,nt,Re.data):t.texImage2D(i.TEXTURE_2D,ge,Ve,Re.width,Re.height,0,Ie,nt,Re.data);A.generateMipmaps=!1}else H?(_e&&t.texStorage2D(i.TEXTURE_2D,Ne,Ve,ye.width,ye.height),Te&&J(A,ye,Ie,nt)):t.texImage2D(i.TEXTURE_2D,0,Ve,ye.width,ye.height,0,Ie,nt,ye.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){H&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Ve,Qe[0].width,Qe[0].height,ye.depth);for(let ge=0,re=Qe.length;ge<re;ge++)if(Re=Qe[ge],A.format!==qn)if(Ie!==null)if(H){if(Te)if(A.layerUpdates.size>0){const Ce=mp(Re.width,Re.height,A.format,A.type);for(const it of A.layerUpdates){const Bt=Re.data.subarray(it*Ce/Re.data.BYTES_PER_ELEMENT,(it+1)*Ce/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,it,Re.width,Re.height,1,Ie,Bt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,ye.depth,Ie,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ve,Re.width,Re.height,ye.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,ye.depth,Ie,nt,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ve,Re.width,Re.height,ye.depth,0,Ie,nt,Re.data)}else{H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ne,Ve,Qe[0].width,Qe[0].height);for(let ge=0,re=Qe.length;ge<re;ge++)Re=Qe[ge],A.format!==qn?Ie!==null?H?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Ie,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Ie,nt,Re.data):t.texImage2D(i.TEXTURE_2D,ge,Ve,Re.width,Re.height,0,Ie,nt,Re.data)}else if(A.isDataArrayTexture)if(H){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Ve,ye.width,ye.height,ye.depth),Te)if(A.layerUpdates.size>0){const ge=mp(ye.width,ye.height,A.format,A.type);for(const re of A.layerUpdates){const Ce=ye.data.subarray(re*ge/ye.data.BYTES_PER_ELEMENT,(re+1)*ge/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ye.width,ye.height,1,Ie,nt,Ce)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ie,nt,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ye.width,ye.height,ye.depth,0,Ie,nt,ye.data);else if(A.isData3DTexture)H?(_e&&t.texStorage3D(i.TEXTURE_3D,Ne,Ve,ye.width,ye.height,ye.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ie,nt,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ye.width,ye.height,ye.depth,0,Ie,nt,ye.data);else if(A.isFramebufferTexture){if(_e)if(H)t.texStorage2D(i.TEXTURE_2D,Ne,Ve,ye.width,ye.height);else{let ge=ye.width,re=ye.height;for(let Ce=0;Ce<Ne;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ve,ge,re,0,Ie,nt,null),ge>>=1,re>>=1}}else if(Qe.length>0){if(H&&_e){const ge=Et(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ne,Ve,ge.width,ge.height)}for(let ge=0,re=Qe.length;ge<re;ge++)Re=Qe[ge],H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie,nt,Re):t.texImage2D(i.TEXTURE_2D,ge,Ve,Ie,nt,Re);A.generateMipmaps=!1}else if(H){if(_e){const ge=Et(ye);t.texStorage2D(i.TEXTURE_2D,Ne,Ve,ge.width,ge.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,nt,ye)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ie,nt,ye);p(A)&&m(ne),je.__version=ie.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Z(U,A,K){if(A.image.length!==6)return;const ne=ue(U,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+K);const ie=n.get(fe);if(fe.version!==ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+K);const je=At.getPrimaries(At.workingColorSpace),we=A.colorSpace===_s?null:At.getPrimaries(A.colorSpace),Ge=A.colorSpace===_s||je===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);const Be=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,Ie=[];for(let re=0;re<6;re++)!Be&&!ye?Ie[re]=M(A.image[re],!0,s.maxCubemapSize):Ie[re]=ye?A.image[re].image:A.image[re],Ie[re]=pt(A,Ie[re]);const nt=Ie[0],Ve=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),Qe=g(A.internalFormat,Ve,Re,A.colorSpace),H=A.isVideoTexture!==!0,_e=ie.__version===void 0||ne===!0,Te=fe.dataReady;let Ne=y(A,nt);Y(i.TEXTURE_CUBE_MAP,A);let ge;if(Be){H&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Qe,nt.width,nt.height);for(let re=0;re<6;re++){ge=Ie[re].mipmaps;for(let Ce=0;Ce<ge.length;Ce++){const it=ge[Ce];A.format!==qn?Ve!==null?H?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,it.width,it.height,Ve,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,Qe,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,it.width,it.height,Ve,Re,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,Qe,it.width,it.height,0,Ve,Re,it.data)}}}else{if(ge=A.mipmaps,H&&_e){ge.length>0&&Ne++;const re=Et(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Qe,re.width,re.height)}for(let re=0;re<6;re++)if(ye){H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ie[re].width,Ie[re].height,Ve,Re,Ie[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,Ie[re].width,Ie[re].height,0,Ve,Re,Ie[re].data);for(let Ce=0;Ce<ge.length;Ce++){const Bt=ge[Ce].image[re].image;H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,Bt.width,Bt.height,Ve,Re,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,Qe,Bt.width,Bt.height,0,Ve,Re,Bt.data)}}else{H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ve,Re,Ie[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,Ve,Re,Ie[re]);for(let Ce=0;Ce<ge.length;Ce++){const it=ge[Ce];H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,Ve,Re,it.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,Qe,Ve,Re,it.image[re])}}}p(A)&&m(i.TEXTURE_CUBE_MAP),ie.__version=fe.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function he(U,A,K,ne,fe,ie){const je=r.convert(K.format,K.colorSpace),we=r.convert(K.type),Ge=g(K.internalFormat,je,we,K.colorSpace),Be=n.get(A),ye=n.get(K);if(ye.__renderTarget=A,!Be.__hasExternalTextures){const Ie=Math.max(1,A.width>>ie),nt=Math.max(1,A.height>>ie);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,ie,Ge,Ie,nt,A.depth,0,je,we,null):t.texImage2D(fe,ie,Ge,Ie,nt,0,je,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),de(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,fe,ye.__webglTexture,0,Je(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,fe,ye.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(U,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){const ne=A.depthTexture,fe=ne&&ne.isDepthTexture?ne.type:null,ie=v(A.stencilBuffer,fe),je=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=Je(A);de(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ie,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,je,i.RENDERBUFFER,U)}else{const ne=A.textures;for(let fe=0;fe<ne.length;fe++){const ie=ne[fe],je=r.convert(ie.format,ie.colorSpace),we=r.convert(ie.type),Ge=g(ie.internalFormat,je,we,ie.colorSpace),Be=Je(A);K&&de(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ge,A.width,A.height):de(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Ge,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(A.depthTexture);ne.__renderTarget=A,(!ne.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);const fe=ne.__webglTexture,ie=Je(A);if(A.depthTexture.format===Ma)de(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(A.depthTexture.format===Sa)de(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function tt(U){const A=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const ne=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){const fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",fe)};ne.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=ne}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const ne=U.texture.mipmaps;ne&&ne.length>0?Se(A.__webglFramebuffer[0],U):Se(A.__webglFramebuffer,U)}else if(K){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=i.createRenderbuffer(),me(A.__webglDepthbuffer[ne],U,!1);else{const fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ie)}}else{const ne=U.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),me(A.__webglDepthbuffer,U,!1);else{const fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(U,A,K){const ne=n.get(U);A!==void 0&&he(ne.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&tt(U)}function z(U){const A=U.texture,K=n.get(U),ne=n.get(A);U.addEventListener("dispose",E);const fe=U.textures,ie=U.isWebGLCubeRenderTarget===!0,je=fe.length>1;if(je||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=A.version,a.memory.textures++),ie){K.__webglFramebuffer=[];for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[we]=[];for(let Ge=0;Ge<A.mipmaps.length;Ge++)K.__webglFramebuffer[we][Ge]=i.createFramebuffer()}else K.__webglFramebuffer[we]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let we=0;we<A.mipmaps.length;we++)K.__webglFramebuffer[we]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(je)for(let we=0,Ge=fe.length;we<Ge;we++){const Be=n.get(fe[we]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&de(U)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let we=0;we<fe.length;we++){const Ge=fe[we];K.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[we]);const Be=r.convert(Ge.format,Ge.colorSpace),ye=r.convert(Ge.type),Ie=g(Ge.internalFormat,Be,ye,Ge.colorSpace,U.isXRRenderTarget===!0),nt=Je(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Ie,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,K.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),me(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Y(i.TEXTURE_CUBE_MAP,A);for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)he(K.__webglFramebuffer[we][Ge],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge);else he(K.__webglFramebuffer[we],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let we=0,Ge=fe.length;we<Ge;we++){const Be=fe[we],ye=n.get(Be);let Ie=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ie=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ye.__webglTexture),Y(Ie,Be),he(K.__webglFramebuffer,U,Be,i.COLOR_ATTACHMENT0+we,Ie,0),p(Be)&&m(Ie)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(we=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ne.__webglTexture),Y(we,A),A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)he(K.__webglFramebuffer[Ge],U,A,i.COLOR_ATTACHMENT0,we,Ge);else he(K.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,we,0);p(A)&&m(we),t.unbindTexture()}U.depthBuffer&&tt(U)}function st(U){const A=U.textures;for(let K=0,ne=A.length;K<ne;K++){const fe=A[K];if(p(fe)){const ie=b(U),je=n.get(fe).__webglTexture;t.bindTexture(ie,je),m(ie),t.unbindTexture()}}}const De=[],Ue=[];function ve(U){if(U.samples>0){if(de(U)===!1){const A=U.textures,K=U.width,ne=U.height;let fe=i.COLOR_BUFFER_BIT;const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(U),we=A.length>1;if(we)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);const Ge=U.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Be]);const ye=n.get(A[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,K,ne,0,0,K,ne,fe,i.NEAREST),l===!0&&(De.length=0,Ue.length=0,De.push(i.COLOR_ATTACHMENT0+Be),U.depthBuffer&&U.resolveDepthBuffer===!1&&(De.push(ie),Ue.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,je.__webglColorRenderbuffer[Be]);const ye=n.get(A[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Je(U){return Math.min(s.maxSamples,U.samples)}function de(U){const A=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ye(U){const A=a.render.frame;u.get(U)!==A&&(u.set(U,A),U.update())}function pt(U,A){const K=U.colorSpace,ne=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==On&&K!==_s&&(At.getTransfer(K)===Ht?(ne!==qn||fe!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function Et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=I,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Ze,this.setupRenderTarget=z,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de}function q0(i,e){function t(n,s=_s){let r;const a=At.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===iu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===su)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===nu)return i.INT;if(n===Ks)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===xd)return i.RGB;if(n===qn)return i.RGBA;if(n===Ma)return i.DEPTH_COMPONENT;if(n===Sa)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===ru)return i.RED_INTEGER;if(n===_d)return i.RG;if(n===au)return i.RG_INTEGER;if(n===ou)return i.RGBA_INTEGER;if(n===ho||n===fo||n===po||n===mo)if(a===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===xc||n===_c||n===yc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Dc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===Fc||n===Nc||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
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

}`;class c2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Fd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:o2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u2 extends $s{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null;const M=typeof XRWebGLBinding<"u",p=new c2,m={},b=t.getContextAttributes();let g=null,v=null;const y=[],w=[],E=new Ee;let C=null;const _=new Un;_.viewport=new Pt;const S=new Un;S.viewport=new Pt;const T=[_,S],R=new N0;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=y[q];return Z===void 0&&(Z=new Xl,y[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=y[q];return Z===void 0&&(Z=new Xl,y[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=y[q];return Z===void 0&&(Z=new Xl,y[q]=Z),Z.getHandSpace()};function P(q){const Z=w.indexOf(q.inputSource);if(Z===-1)return;const he=y[Z];he!==void 0&&(he.update(q.inputSource,q.frame,c||a),he.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",O);for(let q=0;q<y.length;q++){const Z=w[q];Z!==null&&(w[q]=null,y[q].disconnect(Z))}D=null,N=null,p.reset();for(const q in m)delete m[q];e.setRenderTarget(g),d=null,f=null,h=null,s=null,v=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",I),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,me=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?Sa:Ma,me=b.stencil?ya:Ks);const tt={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Zs(f.textureWidth,f.textureHeight,{format:qn,type:Di,depthTexture:new kd(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const he={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Zs(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(q){for(let Z=0;Z<q.removed.length;Z++){const he=q.removed[Z],me=w.indexOf(he);me>=0&&(w[me]=null,y[me].disconnect(he))}for(let Z=0;Z<q.added.length;Z++){const he=q.added[Z];let me=w.indexOf(he);if(me===-1){for(let tt=0;tt<y.length;tt++)if(tt>=w.length){w.push(he),me=tt;break}else if(w[tt]===null){w[tt]=he,me=tt;break}if(me===-1)break}const Se=y[me];Se&&Se.connect(he)}}const k=new F,G=new F;function te(q,Z,he){k.setFromMatrixPosition(Z.matrixWorld),G.setFromMatrixPosition(he.matrixWorld);const me=k.distanceTo(G),Se=Z.projectionMatrix.elements,tt=he.projectionMatrix.elements,Ze=Se[14]/(Se[10]-1),z=Se[14]/(Se[10]+1),st=(Se[9]+1)/Se[5],De=(Se[9]-1)/Se[5],Ue=(Se[8]-1)/Se[0],ve=(tt[8]+1)/tt[0],Je=Ze*Ue,de=Ze*ve,Ye=me/(-Ue+ve),pt=Ye*-Ue;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pt),q.translateZ(Ye),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Et=Ze+Ye,U=z+Ye,A=Je-pt,K=de+(me-pt),ne=st*z/U*Et,fe=De*z/U*Et;q.projectionMatrix.makePerspective(A,K,ne,fe,Et,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function V(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,he=q.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(he=p.depthFar)),R.near=S.near=_.near=Z,R.far=S.far=_.far=he,(D!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,N=R.far),R.layers.mask=q.layers.mask|6,_.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;const me=q.parent,Se=R.cameras;V(R,me);for(let tt=0;tt<Se.length;tt++)V(Se[tt],me);Se.length===2?te(R,_,S):R.projectionMatrix.copy(_.projectionMatrix),Y(q,R,me)};function Y(q,Z,he){he===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ta*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(q){return m[q]};let ue=null;function B(q,Z){if(u=Z.getViewerPose(c||a),x=Z,u!==null){const he=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let me=!1;he.length!==R.cameras.length&&(R.cameras.length=0,me=!0);for(let z=0;z<he.length;z++){const st=he[z];let De=null;if(d!==null)De=d.getViewport(st);else{const ve=h.getViewSubImage(f,st);De=ve.viewport,z===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let Ue=T[z];Ue===void 0&&(Ue=new Un,Ue.layers.enable(z),Ue.viewport=new Pt,T[z]=Ue),Ue.matrix.fromArray(st.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(st.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(De.x,De.y,De.width,De.height),z===0&&(R.matrix.copy(Ue.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),me===!0&&R.cameras.push(Ue)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const z=h.getDepthInformation(he[0]);z&&z.isValid&&z.texture&&p.init(z,s.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<he.length;z++){const st=he[z].camera;if(st){let De=m[st];De||(De=new Fd,m[st]=De);const Ue=h.getCameraImage(st);De.sourceTexture=Ue}}}}for(let he=0;he<y.length;he++){const me=w[he],Se=y[he];me!==null&&Se!==void 0&&Se.update(me,Z,c||a)}ue&&ue(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}const J=new H0;J.setAnimationLoop(B),this.setAnimationLoop=function(q){ue=q},this.dispose=function(){}}}const lr=new Ln,h2=new mt;function d2(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,c0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,g,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,g):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$t&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$t&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=e.get(m),g=b.envMap,v=b.envMapRotation;g&&(p.envMap.value=g,lr.copy(v),lr.x*=-1,lr.y*=-1,lr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),p.envMapRotation.value.setFromMatrix4(h2.makeRotationFromEuler(lr)),p.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,g){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=g*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f2(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,g){const v=g.program;n.uniformBlockBinding(b,v)}function c(b,g){let v=s[b.id];v===void 0&&(x(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",p));const y=g.program;n.updateUBOMapping(b,y);const w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function u(b){const g=h();b.__bindingPointIndex=g;const v=i.createBuffer(),y=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const g=s[b.id],v=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let w=0,E=v.length;w<E;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,S=C.length;_<S;_++){const T=C[_];if(d(T,w,_,y)===!0){const R=T.__offset,D=Array.isArray(T.value)?T.value:[T.value];let N=0;for(let P=0;P<D.length;P++){const I=D[P],O=M(I);typeof I=="number"||typeof I=="boolean"?(T.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,R+N,T.__data)):I.isMatrix3?(T.__data[0]=I.elements[0],T.__data[1]=I.elements[1],T.__data[2]=I.elements[2],T.__data[3]=0,T.__data[4]=I.elements[3],T.__data[5]=I.elements[4],T.__data[6]=I.elements[5],T.__data[7]=0,T.__data[8]=I.elements[6],T.__data[9]=I.elements[7],T.__data[10]=I.elements[8],T.__data[11]=0):(I.toArray(T.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,g,v,y){const w=b.value,E=g+"_"+v;if(y[E]===void 0)return typeof w=="number"||typeof w=="boolean"?y[E]=w:y[E]=w.clone(),!0;{const C=y[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return y[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(b){const g=b.uniforms;let v=0;const y=16;for(let E=0,C=g.length;E<C;E++){const _=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,T=_.length;S<T;S++){const R=_[S],D=Array.isArray(R.value)?R.value:[R.value];for(let N=0,P=D.length;N<P;N++){const I=D[N],O=M(I),k=v%y,G=k%O.boundary,te=k+G;v+=G,te!==0&&y-te<O.storage&&(v+=y-te),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=O.storage}}}const w=v%y;return w>0&&(v+=y-w),b.__size=v,b.__cache={},this}function M(b){const g={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=48,g.storage=48):b.isMatrix4?(g.boundary=64,g.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),g}function p(b){const g=b.target;g.removeEventListener("dispose",p);const v=a.indexOf(g.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function m(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class X0{constructor(e={}){const{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const x=new Uint32Array(4),M=new Int32Array(4);let p=null,m=null;const b=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let y=!1;this._outputColorSpace=hn;let w=0,E=0,C=null,_=-1,S=null;const T=new Pt,R=new Pt;let D=null;const N=new We(0);let P=0,I=t.width,O=t.height,k=1,G=null,te=null;const V=new Pt(0,0,I,O),Y=new Pt(0,0,I,O);let ue=!1;const B=new du;let J=!1,q=!1;const Z=new mt,he=new F,me=new Pt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Ze(){return C===null?k:1}let z=n;function st(L,j){return t.getContext(L,j)}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tu}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){const j="webgl2";if(z=st(j,L),z===null)throw st(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let De,Ue,ve,Je,de,Ye,pt,Et,U,A,K,ne,fe,ie,je,we,Ge,Be,ye,Ie,nt,Ve,Re,Qe;function H(){De=new E_(z),De.init(),Ve=new q0(z,De),Ue=new v_(z,De,e,Ve),ve=new r2(z,De),Ue.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Je=new R_(z),de=new qy,Ye=new a2(z,De,ve,de,Ue,Ve,Je),pt=new __(v),Et=new w_(v),U=new Ub(z),Re=new g_(z,U),A=new T_(z,U,Je,Re),K=new P_(z,A,U,Je),ye=new C_(z,Ue,Ye),we=new x_(de),ne=new jy(v,pt,Et,De,Ue,Re,we),fe=new d2(v,de),ie=new Yy,je=new e2(De),Be=new m_(v,pt,Et,ve,K,d,l),Ge=new i2(v,K,Ue),Qe=new f2(z,Je,Ue,ve),Ie=new b_(z,De,Je),nt=new A_(z,De,Je),Je.programs=ne.programs,v.capabilities=Ue,v.extensions=De,v.properties=de,v.renderLists=ie,v.shadowMap=Ge,v.state=ve,v.info=Je}H();const _e=new u2(v,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const L=De.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=De.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(I,O,!1))},this.getSize=function(L){return L.set(I,O)},this.setSize=function(L,j,Q=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=L,O=j,t.width=Math.floor(L*k),t.height=Math.floor(j*k),Q===!0&&(t.style.width=L+"px",t.style.height=j+"px"),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(I*k,O*k).floor()},this.setDrawingBufferSize=function(L,j,Q){I=L,O=j,k=Q,t.width=Math.floor(L*Q),t.height=Math.floor(j*Q),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(T)},this.getViewport=function(L){return L.copy(V)},this.setViewport=function(L,j,Q,ee){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,j,Q,ee),ve.viewport(T.copy(V).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(Y)},this.setScissor=function(L,j,Q,ee){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,j,Q,ee),ve.scissor(R.copy(Y).multiplyScalar(k).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(L){ve.setScissorTest(ue=L)},this.setOpaqueSort=function(L){G=L},this.setTransparentSort=function(L){te=L},this.getClearColor=function(L){return L.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,Q=!0){let ee=0;if(L){let X=!1;if(C!==null){const be=C.texture.format;X=be===ou||be===au||be===ru}if(X){const be=C.texture.type,Pe=be===Di||be===Ks||be===_a||be===ya||be===iu||be===su,Oe=Be.getClearColor(),Fe=Be.getClearAlpha(),et=Oe.r,rt=Oe.g,qe=Oe.b;Pe?(x[0]=et,x[1]=rt,x[2]=qe,x[3]=Fe,z.clearBufferuiv(z.COLOR,0,x)):(M[0]=et,M[1]=rt,M[2]=qe,M[3]=Fe,z.clearBufferiv(z.COLOR,0,M))}else ee|=z.COLOR_BUFFER_BIT}j&&(ee|=z.DEPTH_BUFFER_BIT),Q&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be.dispose(),ie.dispose(),je.dispose(),de.dispose(),pt.dispose(),Et.dispose(),K.dispose(),Re.dispose(),Qe.dispose(),ne.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",nn),_e.removeEventListener("sessionend",cs),si.stop()};function Te(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const L=Je.autoReset,j=Ge.enabled,Q=Ge.autoUpdate,ee=Ge.needsUpdate,X=Ge.type;H(),Je.autoReset=L,Ge.enabled=j,Ge.autoUpdate=Q,Ge.needsUpdate=ee,Ge.type=X}function ge(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function re(L){const j=L.target;j.removeEventListener("dispose",re),Ce(j)}function Ce(L){it(L),de.remove(L)}function it(L){const j=de.get(L).programs;j!==void 0&&(j.forEach(function(Q){ne.releaseProgram(Q)}),L.isShaderMaterial&&ne.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,Q,ee,X,be){j===null&&(j=Se);const Pe=X.isMesh&&X.matrixWorld.determinant()<0,Oe=Qo(L,j,Q,ee,X);ve.setMaterial(ee,Pe);let Fe=Q.index,et=1;if(ee.wireframe===!0){if(Fe=A.getWireframeAttribute(Q),Fe===void 0)return;et=2}const rt=Q.drawRange,qe=Q.attributes.position;let wt=rt.start*et,Ot=(rt.start+rt.count)*et;be!==null&&(wt=Math.max(wt,be.start*et),Ot=Math.min(Ot,(be.start+be.count)*et)),Fe!==null?(wt=Math.max(wt,0),Ot=Math.min(Ot,Fe.count)):qe!=null&&(wt=Math.max(wt,0),Ot=Math.min(Ot,qe.count));const ae=Ot-wt;if(ae<0||ae===1/0)return;Re.setup(X,ee,Oe,Q,Fe);let oe,pe=Ie;if(Fe!==null&&(oe=U.get(Fe),pe=nt,pe.setIndex(oe)),X.isMesh)ee.wireframe===!0?(ve.setLineWidth(ee.wireframeLinewidth*Ze()),pe.setMode(z.LINES)):pe.setMode(z.TRIANGLES);else if(X.isLine){let W=ee.linewidth;W===void 0&&(W=1),ve.setLineWidth(W*Ze()),X.isLineSegments?pe.setMode(z.LINES):X.isLineLoop?pe.setMode(z.LINE_LOOP):pe.setMode(z.LINE_STRIP)}else X.isPoints?pe.setMode(z.POINTS):X.isSprite&&pe.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const W=X._multiDrawStarts,xe=X._multiDrawCounts,ke=X._multiDrawCount,Jt=Fe?U.get(Fe).bytesPerElement:1,pn=de.get(ee).currentProgram.getUniforms();for(let Xe=0;Xe<ke;Xe++)pn.setValue(z,"_gl_DrawID",Xe),pe.render(W[Xe]/Jt,xe[Xe])}else if(X.isInstancedMesh)pe.renderInstances(wt,ae,X.count);else if(Q.isInstancedBufferGeometry){const W=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,xe=Math.min(Q.instanceCount,W);pe.renderInstances(wt,ae,xe)}else pe.render(wt,ae)};function Bt(L,j,Q){L.transparent===!0&&L.side===Kt&&L.forceSinglePass===!1?(L.side=$t,L.needsUpdate=!0,Ls(L,j,Q),L.side=os,L.needsUpdate=!0,Ls(L,j,Q),L.side=Kt):Ls(L,j,Q)}this.compile=function(L,j,Q=null){Q===null&&(Q=L),m=je.get(Q),m.init(j),g.push(m),Q.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),L!==Q&&L.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const ee=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const be=X.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){const Oe=be[Pe];Bt(Oe,Q,X),ee.add(Oe)}else Bt(be,Q,X),ee.add(be)}),m=g.pop(),ee},this.compileAsync=function(L,j,Q=null){const ee=this.compile(L,j,Q);return new Promise(X=>{function be(){if(ee.forEach(function(Pe){de.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){X(L);return}setTimeout(be,10)}De.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Rt=null;function Gn(L){Rt&&Rt(L)}function nn(){si.stop()}function cs(){si.start()}const si=new H0;si.setAnimationLoop(Gn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(L){Rt=L,_e.setAnimationLoop(L),L===null?si.stop():si.start()},_e.addEventListener("sessionstart",nn),_e.addEventListener("sessionend",cs),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(j),j=_e.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,j,C),m=je.get(L,g.length),m.init(j),g.push(m),Z.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B.setFromProjectionMatrix(Z,Pi,j.reversedDepth),q=this.localClippingEnabled,J=we.init(this.clippingPlanes,q),p=ie.get(L,b.length),p.init(),b.push(p),_e.enabled===!0&&_e.isPresenting===!0){const be=v.xr.getDepthSensingMesh();be!==null&&Ps(be,j,-1/0,v.sortObjects)}Ps(L,j,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(G,te),tt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,tt&&Be.addToRenderList(p,L),this.info.render.frame++,J===!0&&we.beginShadows();const Q=m.state.shadowsArray;Ge.render(Q,L,j),J===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=p.opaque,X=p.transmissive;if(m.setupLights(),j.isArrayCamera){const be=j.cameras;if(X.length>0)for(let Pe=0,Oe=be.length;Pe<Oe;Pe++){const Fe=be[Pe];us(ee,X,L,Fe)}tt&&Be.render(L);for(let Pe=0,Oe=be.length;Pe<Oe;Pe++){const Fe=be[Pe];Hi(p,L,Fe,Fe.viewport)}}else X.length>0&&us(ee,X,L,j),tt&&Be.render(L),Hi(p,L,j);C!==null&&E===0&&(Ye.updateMultisampleRenderTarget(C),Ye.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(v,L,j),Re.resetDefaultState(),_=-1,S=null,g.pop(),g.length>0?(m=g[g.length-1],J===!0&&we.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Ps(L,j,Q,ee){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||B.intersectsSprite(L)){ee&&me.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Z);const Pe=K.update(L),Oe=L.material;Oe.visible&&p.push(L,Pe,Oe,Q,me.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||B.intersectsObject(L))){const Pe=K.update(L),Oe=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),me.copy(L.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),me.copy(Pe.boundingSphere.center)),me.applyMatrix4(L.matrixWorld).applyMatrix4(Z)),Array.isArray(Oe)){const Fe=Pe.groups;for(let et=0,rt=Fe.length;et<rt;et++){const qe=Fe[et],wt=Oe[qe.materialIndex];wt&&wt.visible&&p.push(L,Pe,wt,Q,me.z,qe)}}else Oe.visible&&p.push(L,Pe,Oe,Q,me.z,null)}}const be=L.children;for(let Pe=0,Oe=be.length;Pe<Oe;Pe++)Ps(be[Pe],j,Q,ee)}function Hi(L,j,Q,ee){const X=L.opaque,be=L.transmissive,Pe=L.transparent;m.setupLightsView(Q),J===!0&&we.setGlobalState(v.clippingPlanes,Q),ee&&ve.viewport(T.copy(ee)),X.length>0&&tr(X,j,Q),be.length>0&&tr(be,j,Q),Pe.length>0&&tr(Pe,j,Q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function us(L,j,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new Zs(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?kr:Di,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const be=m.state.transmissionRenderTarget[ee.id],Pe=ee.viewport||T;be.setSize(Pe.z*v.transmissionResolutionScale,Pe.w*v.transmissionResolutionScale);const Oe=v.getRenderTarget(),Fe=v.getActiveCubeFace(),et=v.getActiveMipmapLevel();v.setRenderTarget(be),v.getClearColor(N),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Be.render(Q);const rt=v.toneMapping;v.toneMapping=Es;const qe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),J===!0&&we.setGlobalState(v.clippingPlanes,ee),tr(L,Q,ee),Ye.updateMultisampleRenderTarget(be),Ye.updateRenderTargetMipmap(be),De.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Ot=0,ae=j.length;Ot<ae;Ot++){const oe=j[Ot],pe=oe.object,W=oe.geometry,xe=oe.material,ke=oe.group;if(xe.side===Kt&&pe.layers.test(ee.layers)){const Jt=xe.side;xe.side=$t,xe.needsUpdate=!0,Wa(pe,Q,ee,W,xe,ke),xe.side=Jt,xe.needsUpdate=!0,wt=!0}}wt===!0&&(Ye.updateMultisampleRenderTarget(be),Ye.updateRenderTargetMipmap(be))}v.setRenderTarget(Oe,Fe,et),v.setClearColor(N,P),qe!==void 0&&(ee.viewport=qe),v.toneMapping=rt}function tr(L,j,Q){const ee=j.isScene===!0?j.overrideMaterial:null;for(let X=0,be=L.length;X<be;X++){const Pe=L[X],Oe=Pe.object,Fe=Pe.geometry,et=Pe.group;let rt=Pe.material;rt.allowOverride===!0&&ee!==null&&(rt=ee),Oe.layers.test(Q.layers)&&Wa(Oe,j,Q,Fe,rt,et)}}function Wa(L,j,Q,ee,X,be){L.onBeforeRender(v,j,Q,ee,X,be),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(v,j,Q,ee,L,be),X.transparent===!0&&X.side===Kt&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,v.renderBufferDirect(Q,j,ee,X,L,be),X.side=os,X.needsUpdate=!0,v.renderBufferDirect(Q,j,ee,X,L,be),X.side=Kt):v.renderBufferDirect(Q,j,ee,X,L,be),L.onAfterRender(v,j,Q,ee,X,be)}function Ls(L,j,Q){j.isScene!==!0&&(j=Se);const ee=de.get(L),X=m.state.lights,be=m.state.shadowsArray,Pe=X.state.version,Oe=ne.getParameters(L,X.state,be,j,Q),Fe=ne.getProgramCacheKey(Oe);let et=ee.programs;ee.environment=L.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(L.isMeshStandardMaterial?Et:pt).get(L.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,et===void 0&&(L.addEventListener("dispose",re),et=new Map,ee.programs=et);let rt=et.get(Fe);if(rt!==void 0){if(ee.currentProgram===rt&&ee.lightsStateVersion===Pe)return ri(L,Oe),rt}else Oe.uniforms=ne.getUniforms(L),L.onBeforeCompile(Oe,v),rt=ne.acquireProgram(Oe,Fe),et.set(Fe,rt),ee.uniforms=Oe.uniforms;const qe=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qe.clippingPlanes=we.uniform),ri(L,Oe),ee.needsLights=Is(L),ee.lightsStateVersion=Pe,ee.needsLights&&(qe.ambientLightColor.value=X.state.ambient,qe.lightProbe.value=X.state.probe,qe.directionalLights.value=X.state.directional,qe.directionalLightShadows.value=X.state.directionalShadow,qe.spotLights.value=X.state.spot,qe.spotLightShadows.value=X.state.spotShadow,qe.rectAreaLights.value=X.state.rectArea,qe.ltc_1.value=X.state.rectAreaLTC1,qe.ltc_2.value=X.state.rectAreaLTC2,qe.pointLights.value=X.state.point,qe.pointLightShadows.value=X.state.pointShadow,qe.hemisphereLights.value=X.state.hemi,qe.directionalShadowMap.value=X.state.directionalShadowMap,qe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qe.spotShadowMap.value=X.state.spotShadowMap,qe.spotLightMatrix.value=X.state.spotLightMatrix,qe.spotLightMap.value=X.state.spotLightMap,qe.pointShadowMap.value=X.state.pointShadowMap,qe.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=rt,ee.uniformsList=null,rt}function Ru(L){if(L.uniformsList===null){const j=L.currentProgram.getUniforms();L.uniformsList=Yl.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function ri(L,j){const Q=de.get(L);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function Qo(L,j,Q,ee,X){j.isScene!==!0&&(j=Se),Ye.resetTextureUnits();const be=j.fog,Pe=ee.isMeshStandardMaterial?j.environment:null,Oe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:On,Fe=(ee.isMeshStandardMaterial?Et:pt).get(ee.envMap||Pe),et=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,rt=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!Q.morphAttributes.position,wt=!!Q.morphAttributes.normal,Ot=!!Q.morphAttributes.color;let ae=Es;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ae=v.toneMapping);const oe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pe=oe!==void 0?oe.length:0,W=de.get(ee),xe=m.state.lights;if(J===!0&&(q===!0||L!==S)){const gt=L===S&&ee.id===_;we.setState(ee,L,gt)}let ke=!1;ee.version===W.__version?(W.needsLights&&W.lightsStateVersion!==xe.state.version||W.outputColorSpace!==Oe||X.isBatchedMesh&&W.batching===!1||!X.isBatchedMesh&&W.batching===!0||X.isBatchedMesh&&W.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&W.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&W.instancing===!1||!X.isInstancedMesh&&W.instancing===!0||X.isSkinnedMesh&&W.skinning===!1||!X.isSkinnedMesh&&W.skinning===!0||X.isInstancedMesh&&W.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&W.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&W.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&W.instancingMorph===!1&&X.morphTexture!==null||W.envMap!==Fe||ee.fog===!0&&W.fog!==be||W.numClippingPlanes!==void 0&&(W.numClippingPlanes!==we.numPlanes||W.numIntersection!==we.numIntersection)||W.vertexAlphas!==et||W.vertexTangents!==rt||W.morphTargets!==qe||W.morphNormals!==wt||W.morphColors!==Ot||W.toneMapping!==ae||W.morphTargetsCount!==pe)&&(ke=!0):(ke=!0,W.__version=ee.version);let Jt=W.currentProgram;ke===!0&&(Jt=Ls(ee,j,X));let pn=!1,Xe=!1,ot=!1;const Ke=Jt.getUniforms(),lt=W.uniforms;if(ve.useProgram(Jt.program)&&(pn=!0,Xe=!0,ot=!0),ee.id!==_&&(_=ee.id,Xe=!0),pn||S!==L){ve.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ke.setValue(z,"projectionMatrix",L.projectionMatrix),Ke.setValue(z,"viewMatrix",L.matrixWorldInverse);const Wt=Ke.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,he.setFromMatrixPosition(L.matrixWorld)),Ue.logarithmicDepthBuffer&&Ke.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ke.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Xe=!0,ot=!0)}if(X.isSkinnedMesh){Ke.setOptional(z,X,"bindMatrix"),Ke.setOptional(z,X,"bindMatrixInverse");const gt=X.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),Ke.setValue(z,"boneTexture",gt.boneTexture,Ye))}X.isBatchedMesh&&(Ke.setOptional(z,X,"batchingTexture"),Ke.setValue(z,"batchingTexture",X._matricesTexture,Ye),Ke.setOptional(z,X,"batchingIdTexture"),Ke.setValue(z,"batchingIdTexture",X._indirectTexture,Ye),Ke.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Ke.setValue(z,"batchingColorTexture",X._colorsTexture,Ye));const kt=Q.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&ye.update(X,Q,Jt),(Xe||W.receiveShadow!==X.receiveShadow)&&(W.receiveShadow=X.receiveShadow,Ke.setValue(z,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(lt.envMap.value=Fe,lt.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&j.environment!==null&&(lt.envMapIntensity.value=j.environmentIntensity),Xe&&(Ke.setValue(z,"toneMappingExposure",v.toneMappingExposure),W.needsLights&&$o(lt,ot),be&&ee.fog===!0&&fe.refreshFogUniforms(lt,be),fe.refreshMaterialUniforms(lt,ee,k,O,m.state.transmissionRenderTarget[L.id]),Yl.upload(z,Ru(W),lt,Ye)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Yl.upload(z,Ru(W),lt,Ye),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ke.setValue(z,"center",X.center),Ke.setValue(z,"modelViewMatrix",X.modelViewMatrix),Ke.setValue(z,"normalMatrix",X.normalMatrix),Ke.setValue(z,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const gt=ee.uniformsGroups;for(let Wt=0,wn=gt.length;Wt<wn;Wt++){const Xn=gt[Wt];Qe.update(Xn,Jt),Qe.bind(Xn,Jt)}}return Jt}function $o(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function Is(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,j,Q){const ee=de.get(L);ee.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),de.get(L.texture).__webglTexture=j,de.get(L.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){const Q=de.get(L);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0};const nr=z.createFramebuffer();this.setRenderTarget=function(L,j=0,Q=0){C=L,w=j,E=Q;let ee=!0,X=null,be=!1,Pe=!1;if(L){const Fe=de.get(L);if(Fe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1;else if(Fe.__webglFramebuffer===void 0)Ye.setupRenderTarget(L);else if(Fe.__hasExternalTextures)Ye.rebindTextures(L,de.get(L.texture).__webglTexture,de.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const qe=L.depthTexture;if(Fe.__boundDepthTexture!==qe){if(qe!==null&&de.has(qe)&&(L.width!==qe.image.width||L.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(L)}}const et=L.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Pe=!0);const rt=de.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(rt[j])?X=rt[j][Q]:X=rt[j],be=!0):L.samples>0&&Ye.useMultisampledRTT(L)===!1?X=de.get(L).__webglMultisampledFramebuffer:Array.isArray(rt)?X=rt[Q]:X=rt,T.copy(L.viewport),R.copy(L.scissor),D=L.scissorTest}else T.copy(V).multiplyScalar(k).floor(),R.copy(Y).multiplyScalar(k).floor(),D=ue;if(Q!==0&&(X=nr),ve.bindFramebuffer(z.FRAMEBUFFER,X)&&ee&&ve.drawBuffers(L,X),ve.viewport(T),ve.scissor(R),ve.setScissorTest(D),be){const Fe=de.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe.__webglTexture,Q)}else if(Pe){const Fe=j;for(let et=0;et<L.textures.length;et++){const rt=de.get(L.textures[et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+et,rt.__webglTexture,Q,Fe)}}else if(L!==null&&Q!==0){const Fe=de.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,Q)}_=-1},this.readRenderTargetPixels=function(L,j,Q,ee,X,be,Pe,Oe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=de.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){ve.bindFramebuffer(z.FRAMEBUFFER,Fe);try{const et=L.textures[Oe],rt=et.format,qe=et.type;if(!Ue.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-ee&&Q>=0&&Q<=L.height-X&&(L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe),z.readPixels(j,Q,ee,X,Ve.convert(rt),Ve.convert(qe),be))}finally{const et=C!==null?de.get(C).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(L,j,Q,ee,X,be,Pe,Oe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=de.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe)if(j>=0&&j<=L.width-ee&&Q>=0&&Q<=L.height-X){ve.bindFramebuffer(z.FRAMEBUFFER,Fe);const et=L.textures[Oe],rt=et.format,qe=et.type;if(!Ue.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,be.byteLength,z.STREAM_READ),L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe),z.readPixels(j,Q,ee,X,Ve.convert(rt),Ve.convert(qe),0);const Ot=C!==null?de.get(C).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,Ot);const ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await m1(z,ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,be),z.deleteBuffer(wt),z.deleteSync(ae),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,Q=0){const ee=Math.pow(2,-Q),X=Math.floor(L.image.width*ee),be=Math.floor(L.image.height*ee),Pe=j!==null?j.x:0,Oe=j!==null?j.y:0;Ye.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Pe,Oe,X,be),ve.unbindTexture()};const Ds=z.createFramebuffer(),hs=z.createFramebuffer();this.copyTextureToTexture=function(L,j,Q=null,ee=null,X=0,be=null){be===null&&(X!==0?(Po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=X,X=0):be=0);let Pe,Oe,Fe,et,rt,qe,wt,Ot,ae;const oe=L.isCompressedTexture?L.mipmaps[be]:L.image;if(Q!==null)Pe=Q.max.x-Q.min.x,Oe=Q.max.y-Q.min.y,Fe=Q.isBox3?Q.max.z-Q.min.z:1,et=Q.min.x,rt=Q.min.y,qe=Q.isBox3?Q.min.z:0;else{const kt=Math.pow(2,-X);Pe=Math.floor(oe.width*kt),Oe=Math.floor(oe.height*kt),L.isDataArrayTexture?Fe=oe.depth:L.isData3DTexture?Fe=Math.floor(oe.depth*kt):Fe=1,et=0,rt=0,qe=0}ee!==null?(wt=ee.x,Ot=ee.y,ae=ee.z):(wt=0,Ot=0,ae=0);const pe=Ve.convert(j.format),W=Ve.convert(j.type);let xe;j.isData3DTexture?(Ye.setTexture3D(j,0),xe=z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Ye.setTexture2DArray(j,0),xe=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(j,0),xe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);const ke=z.getParameter(z.UNPACK_ROW_LENGTH),Jt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),pn=z.getParameter(z.UNPACK_SKIP_PIXELS),Xe=z.getParameter(z.UNPACK_SKIP_ROWS),ot=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,et),z.pixelStorei(z.UNPACK_SKIP_ROWS,rt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qe);const Ke=L.isDataArrayTexture||L.isData3DTexture,lt=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){const kt=de.get(L),gt=de.get(j),Wt=de.get(kt.__renderTarget),wn=de.get(gt.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Wt.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let Xn=0;Xn<Fe;Xn++)Ke&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(L).__webglTexture,X,qe+Xn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(j).__webglTexture,be,ae+Xn)),z.blitFramebuffer(et,rt,Pe,Oe,wt,Ot,Pe,Oe,z.DEPTH_BUFFER_BIT,z.NEAREST);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||de.has(L)){const kt=de.get(L),gt=de.get(j);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ds),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,hs);for(let Wt=0;Wt<Fe;Wt++)Ke?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.__webglTexture,X,qe+Wt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,kt.__webglTexture,X),lt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,be,ae+Wt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,be),X!==0?z.blitFramebuffer(et,rt,Pe,Oe,wt,Ot,Pe,Oe,z.COLOR_BUFFER_BIT,z.NEAREST):lt?z.copyTexSubImage3D(xe,be,wt,Ot,ae+Wt,et,rt,Pe,Oe):z.copyTexSubImage2D(xe,be,wt,Ot,et,rt,Pe,Oe);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else lt?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(xe,be,wt,Ot,ae,Pe,Oe,Fe,pe,W,oe.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(xe,be,wt,Ot,ae,Pe,Oe,Fe,pe,oe.data):z.texSubImage3D(xe,be,wt,Ot,ae,Pe,Oe,Fe,pe,W,oe):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,be,wt,Ot,Pe,Oe,pe,W,oe.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,be,wt,Ot,oe.width,oe.height,pe,oe.data):z.texSubImage2D(z.TEXTURE_2D,be,wt,Ot,Pe,Oe,pe,W,oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,ke),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,pn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ot),be===0&&j.generateMipmaps&&z.generateMipmap(xe),ve.unbindTexture()},this.initRenderTarget=function(L){de.get(L).__webglFramebuffer===void 0&&Ye.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ye.setTextureCube(L,0):L.isData3DTexture?Ye.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ye.setTexture2DArray(L,0):Ye.setTexture2D(L,0),ve.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,ve.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const p2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Fm,AddEquation:Vs,AddOperation:Im,AdditiveAnimationBlendMode:Wm,AdditiveBlending:Rs,AgXToneMapping:zm,AlphaFormat:vd,AlwaysCompare:t0,AlwaysDepth:Eo,AlwaysStencilFunc:Bh,AnimationAction:O0,AnimationClip:Gc,AnimationMixer:B0,ArcCurve:b0,ArrayCamera:N0,AttachedBindMode:Oh,BackSide:$t,BasicDepthPacking:qm,Bone:Ud,BooleanKeyframeTrack:Nr,Box3:ls,BoxGeometry:Ui,BufferAttribute:vn,BufferGeometry:It,ByteType:pd,Cache:es,Camera:Cd,CanvasTexture:g0,CatmullRomCurve3:Pa,CineonToneMapping:km,CircleGeometry:Ha,ClampToEdgeWrapping:Ss,Color:We,ColorKeyframeTrack:jd,ColorManagement:At,ConeGeometry:fu,ConstantAlphaFactor:Cm,ConstantColorFactor:Am,CubeCamera:h0,CubeReflectionMapping:Sr,CubeRefractionMapping:wr,CubeTexture:Pd,CubeUVReflectionMapping:Ho,CubicBezierCurve:zd,CubicBezierCurve3:v0,CubicInterpolant:R0,CullFaceBack:Fh,CullFaceFront:fm,CullFaceNone:dm,Curve:Oi,CurvePath:_0,CustomBlending:cd,CustomToneMapping:Nm,CylinderGeometry:Xt,Data3DTexture:a0,DataArrayTexture:Ed,DataTexture:Fr,DataUtils:l0,DefaultLoadingManager:I0,DepthFormat:Ma,DepthStencilFormat:Sa,DepthTexture:kd,DetachedBindMode:Bm,DirectionalLight:Ia,DiscreteInterpolant:C0,DoubleSide:Kt,DstAlphaFactor:Mm,DstColorFactor:wm,DynamicDrawUsage:Js,EllipseCurve:pu,EqualCompare:Zm,EqualDepth:rc,EquirectangularReflectionMapping:cc,EquirectangularRefractionMapping:uc,Euler:Ln,EventDispatcher:$s,ExternalTexture:Fd,FileLoader:qd,Float32BufferAttribute:ht,FloatType:di,FrontSide:os,Frustum:du,GLSL3:Hh,GreaterCompare:Qm,GreaterDepth:oc,GreaterEqualCompare:e0,GreaterEqualDepth:ac,Group:Ut,HalfFloatType:kr,HemisphereLight:Xd,IcosahedronGeometry:Ar,ImageBitmapLoader:F0,ImageLoader:D0,ImageUtils:s0,InstancedBufferAttribute:Lo,InstancedBufferGeometry:k0,InstancedMesh:ti,IntType:nu,InterleavedBuffer:Id,InterleavedBufferAttribute:Ra,Interpolant:Va,InterpolateDiscrete:wa,InterpolateLinear:Ea,InterpolateSmooth:ql,KeepStencilOp:fr,KeyframeTrack:_i,LatheGeometry:qo,Layers:Td,LessCompare:Jm,LessDepth:sc,LessEqualCompare:Sd,LessEqualDepth:Ys,Light:Xo,Line:Ba,LineBasicMaterial:er,LineCurve:Od,LineCurve3:x0,LineLoop:m0,LineSegments:Wo,LinearFilter:_n,LinearInterpolant:Wd,LinearMipmapLinearFilter:Ci,LinearMipmapNearestFilter:uo,LinearSRGBColorSpace:On,LinearToneMapping:Dm,LinearTransfer:Ao,Loader:Or,LoaderUtils:ma,LoadingManager:L0,LoopOnce:Hm,LoopPingPong:Gm,LoopRepeat:Vm,Material:pi,MathUtils:Me,Matrix3:xt,Matrix4:mt,MaxEquation:vm,Mesh:St,MeshBasicMaterial:Mt,MeshDepthMaterial:E0,MeshDistanceMaterial:T0,MeshPhysicalMaterial:Bi,MeshStandardMaterial:Nt,MinEquation:bm,MirroredRepeatWrapping:xa,MixOperation:Lm,MultiplyBlending:zh,MultiplyOperation:hd,NearestFilter:zn,NearestMipmapLinearFilter:ua,NearestMipmapNearestFilter:fd,NeutralToneMapping:Om,NeverCompare:Km,NeverDepth:ic,NoBlending:is,NoColorSpace:_s,NoToneMapping:Es,NormalAnimationBlendMode:lu,NormalBlending:_r,NotEqualCompare:$m,NotEqualDepth:lc,NumberKeyframeTrack:Cr,Object3D:Lt,ObjectSpaceNormalMap:Ym,OctahedronGeometry:ko,OneFactor:ud,OneMinusConstantAlphaFactor:Pm,OneMinusConstantColorFactor:Rm,OneMinusDstAlphaFactor:Sm,OneMinusDstColorFactor:Em,OneMinusSrcAlphaFactor:wo,OneMinusSrcColorFactor:ym,OrthographicCamera:bu,PCFShadowMap:ld,PCFSoftShadowMap:pm,PMREMGenerator:Wc,Path:Wh,PerspectiveCamera:Un,Plane:Hs,PlaneGeometry:xn,PointLight:Kd,Points:Ca,PointsMaterial:Er,PolyhedronGeometry:jo,PropertyBinding:Ft,PropertyMixer:z0,QuadraticBezierCurve:Bd,QuadraticBezierCurve3:Hd,Quaternion:tn,QuaternionKeyframeTrack:Pr,QuaternionLinearInterpolant:P0,RED_GREEN_RGTC2_Format:Nc,RED_RGTC1_Format:kc,REVISION:tu,RGBADepthPacking:Xm,RGBAFormat:qn,RGBAIntegerFormat:ou,RGBA_ASTC_10x10_Format:Cc,RGBA_ASTC_10x5_Format:Tc,RGBA_ASTC_10x6_Format:Ac,RGBA_ASTC_10x8_Format:Rc,RGBA_ASTC_12x10_Format:Pc,RGBA_ASTC_12x12_Format:Lc,RGBA_ASTC_4x4_Format:vc,RGBA_ASTC_5x4_Format:xc,RGBA_ASTC_5x5_Format:_c,RGBA_ASTC_6x5_Format:yc,RGBA_ASTC_6x6_Format:Mc,RGBA_ASTC_8x5_Format:Sc,RGBA_ASTC_8x6_Format:wc,RGBA_ASTC_8x8_Format:Ec,RGBA_BPTC_Format:Ic,RGBA_ETC2_EAC_Format:bc,RGBA_PVRTC_2BPPV1_Format:pc,RGBA_PVRTC_4BPPV1_Format:fc,RGBA_S3TC_DXT1_Format:fo,RGBA_S3TC_DXT3_Format:po,RGBA_S3TC_DXT5_Format:mo,RGBFormat:xd,RGB_BPTC_SIGNED_Format:Dc,RGB_BPTC_UNSIGNED_Format:Uc,RGB_ETC1_Format:mc,RGB_ETC2_Format:gc,RGB_PVRTC_2BPPV1_Format:dc,RGB_PVRTC_4BPPV1_Format:hc,RGB_S3TC_DXT1_Format:ho,RGFormat:_d,RGIntegerFormat:au,Ray:Go,RedFormat:Vo,RedIntegerFormat:ru,ReinhardToneMapping:Um,RenderTarget:r0,RepeatWrapping:xi,ReverseSubtractEquation:gm,RingGeometry:ki,SIGNED_RED_GREEN_RGTC2_Format:zc,SIGNED_RED_RGTC1_Format:Fc,SRGBColorSpace:hn,SRGBTransfer:Ht,Scene:Ld,ShaderChunk:_t,ShaderLib:Ti,ShaderMaterial:Rn,Shape:Gd,ShapeGeometry:mu,ShapeUtils:pa,ShortType:md,Skeleton:hu,SkinnedMesh:p0,Source:cu,Sphere:zi,SphereGeometry:yn,SplineCurve:Vd,SpotLight:U0,Sprite:Dd,SpriteMaterial:uu,SrcAlphaFactor:nc,SrcAlphaSaturateFactor:Tm,SrcColorFactor:_m,StaticDrawUsage:Bc,StringKeyframeTrack:zr,SubtractEquation:mm,SubtractiveBlending:Nh,TangentSpaceNormalMap:Md,Texture:fn,TextureLoader:gu,TorusGeometry:dn,Triangle:Qn,TriangleFanDrawMode:Oc,TriangleStripDrawMode:yd,TrianglesDrawMode:jm,TubeGeometry:Rr,UVMapping:dd,Uint16BufferAttribute:Ad,Uint32BufferAttribute:Rd,UniformsLib:Le,UniformsUtils:u0,UnsignedByteType:Di,UnsignedInt101111Type:bd,UnsignedInt248Type:ya,UnsignedInt5999Type:gd,UnsignedIntType:Ks,UnsignedShort4444Type:iu,UnsignedShort5551Type:su,UnsignedShortType:_a,VSMShadowMap:Yi,Vector2:Ee,Vector3:F,Vector4:Pt,VectorKeyframeTrack:Lr,WebGLCoordinateSystem:Pi,WebGLCubeRenderTarget:d0,WebGLRenderTarget:Zs,WebGLRenderer:X0,WebGLUtils:q0,WebGPUCoordinateSystem:Ro,WebXRController:Xl,WrapAroundEnding:To,ZeroCurvatureEnding:br,ZeroFactor:xm,ZeroSlopeEnding:vr,createCanvasElement:i0},Symbol.toStringTag,{value:"Module"}));function m2(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new It;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Op(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<a[u].length;++M)d.push(a[u][M][f]);const x=Op(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Op(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new vn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<t;x++){const M=u.getComponent(f,x);o.setComponent(f+h,x,M)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function g2(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let a=0;const o=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let b=0,g=o.length;b<g;b++){const v=o[b],y=i.attributes[v];l[v]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const w=i.morphAttributes[v];w&&(c[v]||(c[v]=[]),w.forEach((E,C)=>{const _=new E.array.constructor(E.count*E.itemSize);c[v][C]=new E.constructor(_,E.itemSize,E.normalized)}))}const d=e*.5,x=Math.log10(1/e),M=Math.pow(10,x),p=d*M;for(let b=0;b<r;b++){const g=n?n.getX(b):b;let v="";for(let y=0,w=o.length;y<w;y++){const E=o[y],C=i.getAttribute(E),_=C.itemSize;for(let S=0;S<_;S++)v+=`${~~(C[h[S]](g)*M+p)},`}if(v in t)u.push(t[v]);else{for(let y=0,w=o.length;y<w;y++){const E=o[y],C=i.getAttribute(E),_=i.morphAttributes[E],S=C.itemSize,T=l[E],R=c[E];for(let D=0;D<S;D++){const N=h[D],P=f[D];if(T[P](a,C[N](g)),_)for(let I=0,O=_.length;I<O;I++)R[I][P](a,_[I][N](g))}}t[v]=a,u.push(a),a++}}const m=i.clone();for(const b in i.attributes){const g=l[b];if(m.setAttribute(b,new g.constructor(g.array.slice(0,a*g.itemSize),g.itemSize,g.normalized)),b in c)for(let v=0;v<c[b].length;v++){const y=c[b][v];m.morphAttributes[b][v]=new y.constructor(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)}}return m.setIndex(u),m}function Bp(i,e){if(e===jm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Oc||e===yd){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Oc)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const io=new F;function oi(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;io.copy(e),io[n]=0,io.normalize();const c=.5*a/(a+o),u=1-io.angleTo(i)/l;return Math.sign(io[t])===1?u*c:o/(a+o)+c+c*(1-u)}class $d extends Ui{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,M=new F,p=.5/a;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:M.set(1,0,0),d[b+0]=oi(M,c,"z","y",r,n),d[b+1]=1-oi(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[b+0]=1-oi(M,c,"z","y",r,n),d[b+1]=1-oi(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[b+0]=1-oi(M,c,"x","z",r,e),d[b+1]=oi(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[b+0]=1-oi(M,c,"x","z",r,e),d[b+1]=1-oi(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[b+0]=1-oi(M,c,"x","y",r,e),d[b+1]=1-oi(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[b+0]=oi(M,c,"x","y",r,e),d[b+1]=1-oi(M,c,"y","x",r,t);break}}static fromJSON(e){return new $d(e.width,e.height,e.depth,e.segments,e.radius)}}const $=(...i)=>new F(...i),Kl=1495978707e-1,qt=946073e7,Fo=299792.458,kn=44e5,b2=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),ef=i=>kn*(b2.get(i)??i**.43),an=[],le={},jc=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let Yo=0;function zt(i,e,t,n,s,r,a=3.05){const o={id:i,name:e,kind:t,r:n,p:s,info:r,section:Yo,view:a,delta:$()};return an.push(o),le[i]=o,s}zt("station","天宫空间站","空间站",.022,$(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Y0=zt("earth","地球","行星",6371,$(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");zt("moon","月球","卫星",1737,Y0.clone().add($(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");Yo++;const K0=zt("sun","太阳","恒星",696340,Y0.clone().add($(-.48,0,-1).setLength(kn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function ii(i,e,t=0){return $(Math.cos(e),t,Math.sin(e)).setLength(ef(i)).add(K0)}zt("mercury","水星","行星",2440,ii(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");zt("venus","金星","行星",6052,ii(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");zt("mars","火星","行星",3390,ii(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");zt("belt","小行星带","岩石群",.6,ii(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const xu=zt("jupiter","木星","行星",69911,ii(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),v2=zt("saturn","土星","行星",58232,ii(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);zt("uranus","天王星","行星",25362,ii(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");zt("neptune","海王星","行星",24622,ii(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");Yo++;function Ko(i,e,t,n,s,r,a,o){zt(i,e,"卫星",t,$(r,a,1).setLength(s).add(n),o)}Ko("io","木卫一",1822,xu,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");Ko("europa","木卫二",1561,xu,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");Ko("ganymede","木卫三",2634,xu,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");Ko("callisto","木卫四",2410,xu,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");Ko("titan","土卫六",2575,v2,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");zt("ceres","谷神星","矮行星",470,ii(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");zt("pluto","冥王星","矮行星",1188,ii(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");zt("haumea","妊神星","矮行星",800,ii(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");zt("makemake","鸟神星","矮行星",715,ii(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");zt("eris","阋神星","矮行星",1163,ii(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");Yo++;zt("voyager","旅行者 1 号","探测器",.003,$(.31,.52,-1).setLength(Fo*86400).add(K0),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const J0=zt("tris","三体星","行星",8440,$(-.53,.13,-1).setLength(4.37*qt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");zt("tri","智子实验场","科幻场景",.012,J0.clone().add($(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])zt(i,e,"恒星",t,J0.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");zt("sirius","天狼星","恒星",119e4,$(.82,.47,-1).setLength(8.6*qt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");zt("vega","织女星","恒星",164e4,$(-.19,.38,1).setLength(25*qt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");Yo++;const Z0=$(-26e3*qt,0,0);zt("milky","银河系","棒旋星系",5e4*qt,Z0,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);zt("hole","人马座 A*","超大质量黑洞",127e5,Z0,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);zt("m31","仙女座星系","M31",105e3*qt,$(.52,-.23,-1).setLength(25e5*qt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");zt("heic0506a","涡状星系","M51",38e3*qt,$(-.34,.26,-1).setLength(23e6*qt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");zt("opo0328a","草帽星系","M104",25e3*qt,$(.87,.12,.44).setLength(29e6*qt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");zt("heic0602a","风车星系","M101",85e3*qt,$(-.67,-.32,.98).setLength(21e6*qt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");zt("horizon","宇宙的尽头","空间形态想象",1e6*qt,$(.05,.03,-1).setLength(46e9*qt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function $n(i){for(const[e,t]of[[qt*1e6,"百万光年"],[qt,"光年"],[Fo*86400,"光日"],[Kl,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=e*.99999||e===.001)return(i/e).toLocaleString("en-US",{maximumFractionDigits:i/e<10?2:1})+" "+t}const dt=15001320,$e=9543342,Yt=1516082,Vn=13144133,qc=14495780;function on(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new g0(n);return s.colorSpace=hn,s.anisotropy=4,s}const As=i=>new Mt({color:i});function mi(){const i=new Map,e=new Ut;function t(c,u,h,f,d,x=0,M=0,p=0){const m=c.index?c.toNonIndexed():c;m.rotateX(x).rotateY(M).rotateZ(p).translate(h,f,d),i.has(u)||i.set(u,[]),i.get(u).push(m)}const n=(c,u,h,f,...d)=>t(new Ui(u,h,f),c,...d),s=(c,u,h,f,d,...x)=>t(new $d(u,h,f,2,d),c,...x),r=(c,u,h,...f)=>t(new Xt(u,u,h,24),c,...f),a=(c,u,h,f,...d)=>t(new yn(1,24,16).scale(u,h,f),c,...d);function o(c,u,h,f){const d=$(...h),x=$(...f),M=x.clone().sub(d),p=new Xt(u,u,M.length(),8);p.applyQuaternion(new tn().setFromUnitVectors($(0,1),M.normalize())),t(p,c,...d.lerp(x,.5))}function l(){for(const[c,u]of i){const h=c.isMaterial?c:new Nt({color:c,roughness:c===Vn?.31:.59,metalness:c===Vn?.45:.16});e.add(new St(m2(u),h))}return e}return{put:t,box:n,pad:s,cyl:r,ball:a,rod:o,end:l}}const Dt=Math.PI/2;function tf(i,e,t,n){i.fillStyle="#eb2119",i.fillRect(e,t,n,n*2/3),i.fillStyle="#ffdf41";for(const[s,r,a]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let o=0;o<10;o++){let l=o*Math.PI/5-Dt,c=n*a*(o%2?.42:1);i.lineTo(e+s*n+Math.cos(l)*c,t+r*n+Math.sin(l)*c)}i.fill()}}function x2(){return new Nt({roughness:.5,metalness:.12,map:on(1024,512,i=>{i.fillStyle="#e6e8ea",i.fillRect(0,0,1024,512);for(let e=0;e<16;e++)for(let t=0;t<6;t++){const n=(e*37+t*61)%11,s=e*64,r=t*512/6,a=512/6;i.fillStyle=n<2?"#d3d8dd":n<4?"#dfe2e4":n===5?"#f2f2ef":"#e6e8ea",i.fillRect(s,r,64,a),i.strokeStyle="#9aa4af",i.lineWidth=2,i.strokeRect(s,r,64,a),i.fillStyle="#a9b2bb";for(const o of[7,57])for(const l of[8,a-8])i.fillRect(s+o-1,r+l-1,3,3);n===7&&(i.strokeStyle="#77828e",i.strokeRect(s+15,r+20,34,a-40)),n===9&&(i.fillStyle="#c39a4e",i.fillRect(s+12,r+26,40,9))}})})}function _2(){const{box:i,cyl:e,ball:t,rod:n,put:s,end:r}=mi(),a=x2(),o=new Nt({map:on(256,512,p=>{p.fillStyle="#8590b7",p.fillRect(0,0,256,512);for(let m=0;m<12;m++)for(let b=0;b<40;b++)p.fillStyle=["#243874","#263992","#1b2861","#304783"][(m*17+b*3)%4],p.fillRect(m*21+2,b*12.7+2,20.4,11.8);p.fillStyle="#c7b68c";for(let m=1;m<5;m++)p.fillRect(0,m*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),l=new Mt({map:on(512,128,p=>{p.fillStyle="#e5e5e4",p.fillRect(0,0,512,128),tf(p,8,11,156),p.fillStyle="#161c35",p.font="bold 59px sans-serif",p.fillText("中国空间站",189,72),p.font="21px sans-serif",p.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=As(6811647);function u(p,m,b,g=a){e(g,m,b,p,0,0,0,0,Dt);for(let v of[-1,1])for(let y of[.07,.24,.46])e(y===.24?Yt:$e,m+.04,.085,p+v*(b/2-y),0,0,0,0,Dt);for(let v=0;v<12;v++){const y=v*Math.PI/6;i($e,b,.035,.045,p,m*Math.cos(y),m*Math.sin(y),y)}}const h=(p,m,b,g)=>s(new Xt(m,m,b,56,1,!0),p,0,0,g,Dt);h(a,2.12,17.5,-3.06);for(const p of[-1,1])u(p*2.01,1.56,.44);for(const p of[-1,1]){u(p*6.25,1.63,8),u(p*11.12,1.36,1.8,Vn),u(p*13.1,1.03,2.3),u(p*15.1,.65,1.7,Yt),e(Yt,.4,5,p*17,0,0,0,0,Dt);for(let m=0;m<7;m++)i(m%3?dt:$e,.88,.14,1.52,p*(2.8+m),1.56,0),i(m%2?13817563:dt,.94,1.1,.13,p*(2.7+m),.07,1.6),i(Vn,.07,.07,1.2,p*(3+m),1.9,.3),n($e,.045,[p*(2.5+m),1.6,0],[p*(3+m),1.9,.3]);s(new xn(3.8,.95),l,p*6.1,.12,1.7);for(const m of[-1,1]){const b=p*17.3;for(let g=0;g<3;g++){let v=m*(3.94+5.8*g);i(o,4.15,5.68,.07,b,v,0);for(const y of[-1,1])i($e,.047,5.76,.095,b+y*2.08,v,0);i(Vn,4.2,.065,.1,b,v+m*2.87,0)}i($e,.15,18,.15,b,m*9.7,-.12),i(Vn,.46,1.3,.55,b,m*.6,0),t(c,.095,.095,.095,b,m*18.47,.11)}e($e,.23,2,p*9,2.2,0),t(dt,.84,.22,.84,p*9,3.24,0,.61)}for(const[p,m,b,g]of[[-5.6,1.6,8,a],[-11,2.07,5.4,a],[-14.2,1.55,1.3,Vn],[-17,1.1,4,$e],[2.5,1,2,Vn],[4.4,1.26,2.3,dt],[6.7,1.05,2.5,Yt],[8.4,.98,1,dt]]){p<-12?e(g,m,b,0,0,p,Dt):p>5.6&&h(g,m,b,p);for(let v of[-.47,-.39,.4,.47])h($e,p<5.6&&p>-12?2.16:m+.07,.105,p+b*v)}for(const p of[-1,1]){for(const m of[-17,4.5])i($e,5.4,.09,.12,p*4.6,0,m),i(o,4.6,1.77,.05,p*4.2,0,m,.5);for(let m=0;m<2;m++)i(o,4.3,.08,3.56,p*(4.6+m*4.46),0,-11);e($e,.22,8,p*8,0,-11,0,0,Dt),n(dt,.15,[p*1.58,1.48,-4],[p*3,3,-6]),n(dt,.15,[p*3,3,-6],[p*7,2,-7])}for(let p=0;p<3;p++)s(new dn(.91+p*.133,.058,8,48),p===1?c:$e,0,0,9.02);s(new ki(.855,1.18,64),$e,0,0,9.01),s(new ki(.87,2.12,64),dt,0,0,5.697);const f=new Nt({color:7504540,side:$t});h(f,.875,3.38,7.335);for(let p=0;p<7;p++)s(new dn(.852,.024,8,64),p%3?Yt:c,0,0,8.89-p*.49);for(let p=0;p<8;p++){const m=p*Math.PI/4;i(p%2?As(13891327):$e,.033,.048,3.22,.836*Math.cos(m),.836*Math.sin(m),7.33,0,0,m)}for(let p=0;p<4;p++){const m=p*Dt;i(c,.44,.09,.06,1.48*Math.cos(m),1.48*Math.sin(m),9.06,0,0,m)}const d=r(),x=new yn(.13,10,8),M=[[16726832,-19.6,0,0,0],[3735418,19.6,0,0,0],[16777215,0,2.35,-9,1],[16777215,0,-2.35,-9,1]].map(([p,m,b,g,v])=>{const y=new St(x,As(p));return y.position.set(m,b,g),d.add(y),{lamp:y,flash:v}});return d.userData.tick=p=>{const m=p%1.6;for(const{lamp:b,flash:g}of M)b.scale.setScalar(g?m<.07||m>.2&&m<.27?1.5:.35:.8+.25*Math.sin(p*2.6))},d}function y2(){const{pad:i,cyl:e,ball:t,rod:n,box:s,end:r}=mi(),a=As(7928575),o=new Mt({map:on(192,128,l=>tf(l,0,0,192))});i(dt,.54,.64,.37,.14,0,.1,0),t(dt,.26,.265,.265,0,.57,0),t(Yt,.255,.215,.24,0,.57,-.065),t(Vn,.249,.195,.24,0,.57,-.081),e($e,.235,.07,0,.36,0),i(Yt,.54,.7,.28,.055,0,.07,.21),i(dt,.495,.65,.26,.05,0,.08,.265),i($e,.4,.27,.04,.015,0,.212,.399),s(o,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)s(Yt,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(dt,.146,.155,.16,l*.29,.24,0),n(dt,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),n(qc,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t($e,.111,.108,.11,.46*l,-.06,-.08),n(dt,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(dt,.09,.092,.145,l*.6,-.16,-.34),i(dt,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t($e,.116,.12,.12,l*.18,-.534,.025),i(dt,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e(qc,.11,.045,l*.2,-.71,.16,-.55),i(dt,.216,.19,.34,.045,l*.22,-.85,.17,-.5),i(Yt,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e($e,.077,.53,.302*l,.04,.25),e(Yt,.085,.125,.302*l,-.187,.25),e(a,.089,.03,.302*l,-.237,.25),s(a,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return r()}function M2(i){const{put:e,box:t,cyl:n,rod:s,end:r}=mi(),a=11765828,o=2435129;for(let b=0;b<24;b++){const g=b*Math.PI/12,v=Math.cos(g),y=Math.sin(g),w=E=>[E*v,.82+.523*E*E*.205-.852*E*y,.852*E*E*.205+.523*E*y];s($e,.009,w(.16),w(.9)),s($e,.009,w(.9),w(1.84)),b%6===3&&s($e,.025,w(1.8),[0,1.69,1.53]),t(b%3?a:o,.216,.39,.076,.93*v,.038,.93*y,0,Dt-g);for(let E=0;E<3;E++)t($e,.17,.015,.02,.975*v,.22-E*.06,.975*y,0,Dt-g);n($e,.006,.01,.224*v,.05+.224*y,1.119,Dt)}e(new dn(1.84,.026,8,88),$e,0,1.183,.592,1.02-Dt);for(let b=0;b<4;b++)n(b%2?Vn:o,.094-b*.01,.085,0,1.747+b*.046,1.624+b*.073,1.02);for(let b of[-1,1]){for(let g=0;g<3;g++){const v=(y,w)=>[b*(.83+y*.21),.19*Math.sin(w*2.094),.19*Math.cos(w*2.094)];for(let y=0;y<11;y++)s($e,.012,v(y,g),v(y+1,g)),s(a,.011,v(y,g),v(y+1,g+1));t(o,.24,.23,.31,b*3.54,.27-g*.195,.24),n($e,.09,.17,b*3.54,.27-g*.195,.45,Dt),n(397353,.073,.018,b*3.54,.27-g*.195,.54,Dt)}for(let g=0;g<9;g++)t(g%2?$e:a,.14,.022,.012,b*.345,-.155+g*.048,1.077);for(let g=0;g<4;g++)s(g%2?$e:Vn,.007,[b*.46,.19-g*.027,1.02],[b*.675,-.26,.78])}for(let b=0;b<3;b++){const g=-2.98-b*.49;n(o,.189,.46,g,0,0,0,0,Dt),n(As(5380104),.193,.12,g,0,0,0,0,Dt);for(let v=0;v<10;v++)t($e,.442,.025,.55,g,0,0,v*.314)}for(let b=0;b<32;b++){const g=(v,y)=>[-.7-v*.262,.23+v*.127+y*.074,-v*.0625];s($e,.009,g(b,1),g(b+1,1)),s($e,.007,g(b,b%2),g(b+1,1-b%2))}const l=[];for(let b=0;b<24;b++)l.push(new Ee(b*.08,(b*.08)**2*.205));e(new qo(l,72),new Nt({color:dt,roughness:.58,metalness:.14,side:Kt}),0,.82,0,1.02),n(Yt,.92,.67,0,.05,0),n(Vn,.96,.12,0,.36,0),n(Vn,.96,.08,0,-.28,0),t(Yt,.93,.55,.52,0,.04,.805);const c=new Nt({color:14198856,metalness:.84,roughness:.24});n(c,.236,.072,0,.05,1.08,Dt),e(new dn(.226,.014,10,64),c,0,.05,1.116);for(let b=0;b<16;b++){const g=b*Math.PI/8;n($e,.0065,.018,.227*Math.cos(g),.05+.227*Math.sin(g),1.124,Dt)}const u=new Ha(.214,72),h=u.attributes.uv;for(let b=0;b<h.count;b++)h.setXY(b,.238+(h.getX(b)-.5)*.456,.51+(h.getY(b)-.5)*.807);const f={value:0},d=new Rn({uniforms:{pic:{value:i},time:f},vertexShader:`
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
      }`});e(u,d,0,.05,1.119);for(let b of[-1,1]){s(dt,.032,[b*1.4,1.13,.54],[0,1.69,1.53]),s($e,.016,[b*.53,-.19,0],[b*4,-3.55,.5]);for(let g=0;g<3;g++)s($e,.018,[b*.8,.21*Math.cos(g*2),.19*Math.sin(g*2)],[b*3.14,0,0]);for(let g=0;g<12;g++)s($e,.013,[b*(.92+.18*g),-.13,0],[b*(1.13+.18*g),.13,0])}n(Vn,.115,.26,0,1.69,1.53,1.02);for(let b=0;b<15;b++)n(Yt,.21,.079,-2.73-.098*b,0,0,0,0,Dt);for(let b=0;b<3;b++)t(Vn,.31,.25,.56,2.82+b*.32,0,0);s($e,.025,[-.7,.23,0],[-9.1,4.3,-2]);const x=r(),M=new Mt({color:8189439,transparent:!0,opacity:0,blending:Rs,depthWrite:!1,side:Kt}),p=new St(new ki(.22,.28,48),M);p.position.set(0,1.78,1.68),p.rotation.x=1.02-Dt,x.add(p);const m=new St(new yn(.032,12,8),As(7927295));return m.position.set(0,1.84,1.76),x.add(m),x.userData.pingAt=-1/0,x.userData.tick=b=>{f.value=b,m.scale.setScalar(.8+.35*Math.sin(b*3.2));const g=b-x.userData.pingAt;if(p.visible=g>=0&&g<2.4,p.visible){const v=g/2.4;p.scale.setScalar(1+v*14),p.position.set(0,1.78+v*1.8,1.68+v*2.8),M.opacity=(1-v)*(1-v)*.85}},x}function S2(){const{box:i,pad:e,cyl:t,ball:n,end:s}=mi(),r=As(5369087);e(dt,.46,.54,.31,.1,0,-.455,.1),e($e,.43,.58,.24,.046,0,-.45,.31);for(const Y of[-1,1])t(dt,.079,.49,.236*Y,-.47,.32),t(Yt,.06,.062,.236*Y,-.742,.32);e(Yt,.39,.2,.145,.04,0,-.36,-.075),e($e,.36,.165,.135,.023,0,-.36,-.097),e(Yt,.228,.15,.092,.019,0,-.335,-.14);for(let Y=0;Y<6;Y++)i(r,.021,.006,.034,(Y-2.5)*.031,-.257,-.15);for(const Y of[-1,1])t(Yt,.029,.038,Y*.154,-.275,-.118),t(r,.025,.012,Y*.154,-.252,-.118),n(dt,.115,.12,.12,Y*.235,-.275,.049);const a=s(),o=mi();for(const Y of[-1,1]){const{rod:ue,cyl:B,ball:J,pad:q,box:Z}=o;ue(dt,.105,[Y*.111,-.625,.06],[Y*.174,-1.014,-.163]);for(let he=0;he<6;he++)B(he===4?qc:$e,.109,.015,Y*(.14+he*.005),-.82-he*.03,-.045-he*.016,.52);J(Yt,.1,.123,.118,Y*.175,-1.022,-.17),q(dt,.215,.17,.162,.047,Y*.174,-1.02,-.222,.24),ue(dt,.097,[Y*.176,-1.06,-.163],[Y*.21,-1.38,-.46]),B(qc,.1,.044,Y*.202,-1.31,-.399,.74),q(dt,.218,.204,.348,.063,Y*.216,-1.445,-.525,.34),q(Yt,.227,.057,.354,.018,Y*.216,-1.547,-.542,.34);for(let he=0;he<4;he++)Z($e,.14,.014,.014,Y*.216,-1.324-he*.008,-.54-he*.023)}const l=o.end();l.position.set(0,-.625,.06);for(const Y of l.children)Y.position.sub(l.position);a.add(l);const c=new Xt(1,1,1,16),u=new ti(c,new Nt({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(Js);const h=new ti(new yn(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(Js),a.add(u,h);const f=[-1,1].map(Y=>{const{pad:ue,ball:B,end:J}=mi();ue(dt,.104,.083,.12,.037,0,0,0),ue(Yt,.082,.013,.064,.006,0,.043,0);for(let Z=0;Z<4;Z++)B(dt,.014,.028,.052,.023*(Z-1.5),-.006,-.078+.007*Math.abs(Z-1.5));B(dt,.026,.026,.047,-Y*.05,-.01,-.024,.2,Y*.5);const q=J();return a.add(q),q}),d=new Lt,x=new We,M=$(0,1),p=$(),m=$(),b=$(),g=$(),v=$();let y=0;function w(Y,ue,B,J){d.position.lerpVectors(Y,ue,.5),d.quaternion.setFromUnitVectors(M,p.subVectors(ue,Y).normalize()),d.scale.set(B,Y.distanceTo(ue)+.012,B),d.updateMatrix(),u.setMatrixAt(y,d.matrix),u.setColorAt(y++,x.setHex(J))}function E(Y,ue,B,J){d.position.copy(ue),d.scale.setScalar(B),d.updateMatrix(),h.setMatrixAt(Y,d.matrix),h.setColorAt(Y,x.setHex(J))}const C=$(),_=new tn,S=$(),T=$(),R=$(),D=$(),N=$(),P=[$(-.75,-1,.45).normalize(),$(.75,-1,.45).normalize()],I=new Ln(0,0,0,"YXZ");let O=0,k=0,G=0,te=0;a.userData.pose=(Y,ue,B,J,q,Z=0,he)=>{q?a.quaternion.copy(q):a.quaternion.identity(),_.copy(a.quaternion).invert(),S.copy(ue).applyQuaternion(_);const me=Me.smoothstep(-S.y,.22,.96),Se=J&&he;Se&&T.copy(he).applyQuaternion(_);const tt=Se?T:S,Ze=Me.smoothstep(Math.hypot(tt.x,tt.z),.32,.62),z=Math.atan2(-tt.x,-tt.z),st=Se||!q?z:z*Me.smoothstep(Math.abs(z),.23,1.36),De=1-Math.exp(-Z*5),Ue=Math.atan2(Math.sin(st-O),Math.cos(st-O))*De;O+=(Se?Me.clamp(Ue,-2.4*Z,2.4*Z):Ue)*Ze,k+=((Se?-.48+.53*T.y:-.13*me)-k)*De,te+=((Se?0:me)-te)*De,l.rotation.x=.51*te,l.visible=S.y<-.18,G+=((Se?-.15*T.x*Ze:0)-G)*De,a.position.set(0,-.27,.062+.234*te).applyAxisAngle(M,O).applyQuaternion(a.quaternion).add(Y),a.quaternion.multiply(_.setFromEuler(I.set(k,O,G))),a.position.sub(C.set(0,-.27,.048).applyQuaternion(a.quaternion));for(const ve of a.children)ve.isMesh&&ve!==u&&ve!==h&&(ve.visible=S.y<-.18);a.updateMatrixWorld(!0),_.copy(a.quaternion).invert(),y=0;for(let ve=0;ve<2;ve++){const Je=ve===0?-1:1,de=B?.children[ve];g.set(Je*.235,-.27,.048),f[ve].visible=!de?.visible,de?.visible?(m.copy(de.userData.wrist),a.worldToLocal(de.localToWorld(m)),N.copy(de.userData.toward).transformDirection(de.matrixWorld).applyQuaternion(_)):(m.set((.42+.09*me)*Je,-.61,-.29+.095*me),f[ve].rotation.set(-.18,Je*.32,Je*-.46),N.set(0,0,-1).applyQuaternion(f[ve].quaternion),f[ve].position.copy(m).addScaledVector(N,.045)),R.subVectors(m,g);const Ye=R.length();Ye<1e-5?R.set(0,0,-1):R.divideScalar(Ye),g.addScaledVector(R,.065*Me.smoothstep(Ye,.49,.71));const pt=Math.max(1e-5,g.distanceTo(m)),Et=.33,U=Math.max(.3,Et-pt*.5),A=pt>Et+U?pt*Et/(Et+U):(Et**2-U**2+pt*pt)/(2*pt),K=Math.sqrt(Math.max(0,Et**2-A**2)),ne=P[ve];D.set(Je*.89,-.97,.59).addScaledVector(N,-.65),D.addScaledVector(R,-D.dot(R)).normalize(),ne.lerp(D,1-Math.exp(-Z*18)),ne.addScaledVector(R,-ne.dot(R)).normalize(),ne.lengthSq()<.01&&ne.crossVectors(R,Math.abs(R.y)<.9?M:p.set(0,0,1)).normalize(),b.copy(g).addScaledVector(R,A).addScaledVector(ne,K),w(g,b,.083,dt),w(g,v.lerpVectors(g,b,.3),.085,$e),w(v.lerpVectors(g,b,.35),V.lerpVectors(g,b,.43),.086,665e4),E(ve*2,b,.085,$e),w(b,m,.067,dt),w(v.lerpVectors(b,m,.76),V.lerpVectors(b,m,.94),.071,Yt),w(v.lerpVectors(b,m,.8),V.lerpVectors(b,m,.85),.072,$e),E(ve*2+1,m,.068,Yt)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const V=$();return a}function w2(i){const e=on(2048,2048,n=>{function s(c,u,h,f,d){n.fillStyle=d,n.fillRect(c,u,h,f)}function r(c,u,h,f,d){n.fillStyle=d,n.font="bold "+f+"px system-ui",n.fillText(c,u,h)}function a(c,u,h,f){for(let d=0;d<f;d++){s(c,u+9*d,h,6,"#63717e"),s(c,u+9*d,h,2,"#2a3544");for(let x=32;x<h;x+=44)s(c+x,u+9*d,4,6,"#acb9bf")}}function o(c,u,h,f){s(c,u,h,f,"#71808c"),s(c+2,u+3,h-4,f-5,"#faf9f5");const d=n.createLinearGradient(0,u,0,u+f);for(const[x,M]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])d.addColorStop(x,M);s(c+4,u+6,h-8,f-9,d);for(const x of[c+12,c+h-12])for(const M of[u+13,u+f-14])n.beginPath(),n.arc(x,M,4,0,Math.PI*2),n.fillStyle="#869298",n.fill(),s(x-2,M-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(n.save(),n.translate(c%4*512,Math.floor(c/4)*512),s(0,0,512,512,"#647684"),c<12){o(2,2,508,508);const u=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(s(21,23,470,52,u),r("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let h=0;h<3;h++)o(19,88+h*121,306,115),a(45,114+h*121,110,6),s(188,133+h*121,85,20,"#536778"),s(192,136+h*121,77,9,"#aec4d3");else if(c%3===1){s(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let f=0;f<3;f++){const d=44+h*69,x=116+f*102;s(d,x,55,69,"#1e3043"),s(d+9,x+14,38,14,f===2?"#e6a13b":"#68ecc6"),r("K"+(f*4+h+1),d+9,x+55,18,"#dcecf6")}}else{o(19,91,306,346),s(55,130,214,172,"#f6f6ef"),r("操作规程",73,165,22,u);for(let h=0;h<8;h++)s(75,179+h*14,164-h%3*20,4,"#94a2ad");a(60,337,211,7)}o(337,91,154,348),a(359,122,106,9);for(let h=0;h<2;h++){const f=263+h*102;s(355,f,118,50,"#4a5a69"),s(363,f+8,102,16,"#adbabe"),r(h?"备用":"电源",396,f-8,17,"#314763")}for(let h=0;h<53;h++)s(346+h*2.4,456,h%3===0?3:1,25,"#354656");r("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let u=0;u<3;u++){o(2+u*170,2,168,508);for(const h of[41,370])a(20+u*170,h,131,11);s(32+u*170,223,106,56,"#a0acb8"),s(44+u*170,234,82,23,"#4d5e6d"),s(44+u*170,247,82,16,"#dbe3e5")}if(c===13)for(let u=0;u<32;u++)s(0,u*16,512,7,"#72879d70")}else if(c===14){s(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)s(u,0,1,512,"#c9c6ba"),s(0,u,512,2,"#e9e6d8");s(74,105,364,306,"#f6f4ed"),s(82,113,348,290,"#2d5481"),s(88,121,336,273,"#f6f4ed"),r("天和   /   TIANHE",116,190,32,"#1e4774"),r("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)s(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{s(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const f=h*36+5,d=u*79+24;s(f,d,32,66,"#1d2c3a"),s(f+2,d+2,28,56,"#455361"),r(String.fromCharCode(65+(u*14+h)%26),f+7,d+36,18,"white")}}n.restore()}}),t=new Mt({map:e});return(n,s,r,...a)=>{const o=new xn(s,r),l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(n%4+.008+.984*l.getX(c))/4,(3-Math.floor(n/4)+.008+.984*l.getY(c))/4);i(o,t,...a)}}function E2(){const{box:i,put:e,rod:t,cyl:n,pad:s,end:r}=mi(),a=2118806,o=As(14875391),l=As(3931608),c=new Mt({map:on(512,320,g=>{g.fillStyle="#062241",g.fillRect(0,0,512,320),g.fillStyle="#1484c1",g.fillRect(0,0,512,52),g.fillStyle="white",g.font="bold 27px sans-serif",g.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){g.fillStyle=v%2?"#17456a":"#123657",g.fillRect(10,66+40*v,490,36),g.fillStyle="#62ffe3",g.font="23px monospace",g.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let y=0;y<60;y++)g.fillRect(251+3.8*y,82+40*v+9*Math.sin(.26*y+v),3,3)}})}),u=new Mt({map:on(512,100,g=>{g.fillStyle="#132d54",g.fillRect(0,0,512,100),tf(g,15,12,110),g.fillStyle="white",g.font="bold 42px sans-serif",g.fillText("天和   TIANHE",160,65)})}),h=w2(e),f=14840878,d=5990523,x=14210503,M=new Mt({map:on(768,480,g=>{g.fillStyle="#092438",g.fillRect(0,0,768,480),g.fillStyle="#17799e",g.fillRect(0,0,768,60),g.font="bold 30px sans-serif",g.fillStyle="#fff",g.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let y=0;y<11;y++)g.fillStyle="#16526c",g.fillRect(22+32*v,80+32*y,30,30);for(let v=0;v<720;v++){const y=240-126*Math.sin(v*.012);g.fillStyle="#ffca60",g.fillRect(22+v,y,4,5),g.fillStyle="#7bdcd0",g.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}g.fillStyle="white",g.fillRect(367,337,19,19),g.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),p=(g,v,...y)=>e(new Rr(new Pa(y.map(w=>$(...w))),22,v,6,!1),g,0,0,0);for(const g of[-1,1]){i(d,.08,3.28,18,g*1.74,0,-3),i(d,3.46,.08,18,0,g*1.61,-3);for(const v of[-1,1]){i($e,.52,.54,18,g*1.49,v*1.37,-3,0,0,Math.PI/4);for(let y=0;y<3;y++){const w=g*(1.19+y*.064),E=v*(1.14-y*.054);t([a,dt,d][y],.023,[w,E,6],[w,E,-12])}}for(let v=0;v<10;v++){const y=5-v*1.69,w=v<2?0:v<5?1:2,E=v===1&&g===1||v===3&&g>0||v===6&&g<0||v===9,C=g<0?v===2||v===8:v===4||v===6;for(let _=0;_<3;_++){const S=(_-1)*.76;for(let T=0;T<2;T++){const R=y+(T-.5)*.807;i(dt,.14,.738,.795,g*1.59,S,R),h(4*w+(v+_+2*T+(g===1?1:0))%4,.783,.722,g*1.517,S,R,0,-g*Dt);for(const D of[-1,1])i($e,.084,.037,.035,g*1.476,S+D*.095,R+.29);i(a,.04,.224,.04,g*1.424,S,R+.29)}if(_===1){i($e,.11,.235,.38,g*1.462,S+.095,y-.4),i(Yt,.04,.2,.34,g*1.392,S+.095,y-.4);for(let T=0;T<4;T++)i(T===3?l:f,.033,.029,.043,g*1.363,S+.155,y-.5+T*.068),n($e,.02,.04,g*1.355,S+.058,y-.5+T*.068,0,0,Dt)}}i(13095897,2.16,.07,1.61,0,g*1.535,y),h(g>0?12:13,2.14,1.626,0,g*1.496,y,g*Dt);for(const _ of[-1,1]){i(_>0?o:a,.158,.06,1.59,g*1.07,_*1.394,y,0,0,-g*_*.6),i(dt,.115,.1,.065,g*1.19,_*1.15,y-.58),t(a,.023,[g*.88,_*1.356,y-.5],[g*.88,_*1.356,y+.5]);for(const S of[-1,1])t($e,.025,[g*.88,_*1.355,y+S*.49],[g*.88,_*1.5,y+S*.49])}if(E)for(let _=0;_<(v===3?2:1);_++){const S=-.78+_*.625;s(x,.39,.6,.8,.055,g*1.298,S,y),h(14,.63,.44,g*1.1,S,y,0,-g*Dt),h(14,.304,.38,g*1.3,S,y+.401);for(const T of[-1,1])i(dt,.42,.61,.055,g*1.298,S,y+.265*T);i(a,.032,.08,.38,g*1.081,S+.22,y)}if(g<0&&v===3){s(dt,.415,.77,1.18,.044,-1.303,-.23,y),i(1520715,.061,.56,1.03,-1.091,-.21,y),i(o,.23,.034,1.03,-1.015,.065,y);for(const _ of[-1,1])i($e,.25,.61,.033,-1.01,-.216,y+_*.517);for(let _=0;_<5;_++){const S=y+(_-2)*.187;n(a,.079,.115,-.976,-.419,S);for(let T=0;T<4;T++){const R=T*1.571+_,D=[-.977+Math.cos(R)*.05,-.175+.067*Math.sin(_*3+T),S+.07*Math.sin(R)];t(7316295,.007,[-.976,-.36,S],D),e(new yn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...D,0,R,.53)}}i(dt,.258,.063,1.08,-1.01,-.51,y),i(a,.026,.039,1.07,-.884,-.356,y)}if(C){const _=-g*.83;i(Yt,.62,.423,.046,g*1.192,.102,y,0,_),e(new xn(.58,.373),g>0?M:c,g*1.173,.105,y+.019,0,_),i($e,.61,.034,.362,g*1.051,-.124,y+.13,0,_),h(15,.551,.22,g*1.042,-.104,y+.131,-Dt,_),p(Yt,.012,[g*1.29,-.12,y+.2],[g*1.305,-.38,y+.42],[g*1.22,-.48,y+.21],[g*1.397,.06,y-.42])}if(v%3!==0)for(let _=0;_<3;_++)p([d,dt,f][_],.014,[g*1.32,1.07,y+.805],[g*(1.21+_*.05),.89-_*.08,y+.29],[g*(1.22+_*.06),.72-_*.084,y-.17],[g*1.45,.906-_*.074,y-.58]);if(v===2&&g>0||v===7&&g<0){s(dt,.19,.63,.88,.028,g*1.395,.2,y);for(let _=0;_<3;_++){const S=y+.235*(_-1);n(d,.085,.17,g*1.276,.26,S,0,0,Dt),n([a,f,$e][_],.078,.1,g*1.181,.26,S,0,0,Dt),p(_===1?a:x,.033,[g*1.13,.26,S],[g*1.03,.18,S],[g*1.07,-.33-_*.07,S-.18],[g*1.43,-.57,S-.22])}}if(v===7&&g<0){s(6390955,.31,1.72,1.27,.117,-1.316,-.104,y),s(dt,.18,.38,.79,.08,-1.17,.467,y);for(let _=0;_<7;_++)s(12964315,.18,.149,.83,.045,-1.15,.169-_*.157,y);for(const _ of[-1,1])i(a,.04,1.3,.062,-1.042,-.246,y+_*.313),i(f,.039,.095,.113,-1.02,-.15,y+_*.313)}if(v===4&&g<0||v===7&&g>0){s(dt,.55,.063,.98,.019,g*1.236,-.36,y);for(let _=0;_<4;_++){const S=y+(_-1.5)*.207;n($e,.074,.24,g*1.21,-.2,S),n(_%2?a:f,.078,.039,g*1.21,-.065,S),n(dt,.075,.097,g*1.21,-.195,S)}t(a,.015,[g*1.103,-.17,y-.46],[g*1.103,-.17,y+.46])}}}for(const g of[5.68,-3.2,-11.6]){for(const v of[-1,1])i(dt,.64,3.2,.18,v*1.41,0,g),i(dt,2.42,.57,.18,0,v*1.37,g);for(let v=0;v<4;v++)e(new dn(1.05+v*.075,.061,8,56),[a,dt,$e,dt][v],0,0,g);for(let v=0;v<24;v++){const y=v*Math.PI/12,w=Math.cos(y),E=Math.sin(y);n(d,.035,.17,1.136*w,1.136*E,g+.063,Dt),n(dt,.019,.025,1.136*w,1.136*E,g+.154,Dt),v%3===1&&(i($e,.095,.139,.151,1.024*w,1.024*E,g+.071,0,0,y),i(f,.058,.109,.074,1.017*w,1.017*E,g+.175,0,0,y))}for(const v of[-1,1]){e(new dn(.932,.028,6,19,.66),a,0,0,g+.216,0,0,v===1?-.33:Math.PI-.33);for(const y of[-.297,.297])t($e,.022,[.89*v,y,g+.216],[1.06*v,y,g+.08]);for(let y=0;y<3;y++)i(y===2?l:o,.065,.09,.04,v*(1.07+y*.093),.74,g+.11)}e(new xn(1.13,.219),u,0,1.285,g+.16)}n($e,1.7,.08,0,0,-11.81,Dt),n(a,.7,.09,0,0,-11.7,Dt),n(Yt,.6,.1,0,0,-11.64,Dt),e(new xn(.78,.48),M,0,0,-11.565);for(let g=0;g<2;g++){const v=g?-5.61:.54;for(const y of[-1,1]){const w=y*.24;i(d,.32,.078,.52,w,-1.442,v),p(a,.034,[w-.13,-1.4,v],[w-.12,-1.27,v],[w+.12,-1.27,v],[w+.13,-1.4,v])}}const m=r(),b=new St(new yn(.014,8,6),l);return m.add(b),m.userData.tick=g=>{const v=g*.052%1*720;b.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},m}function T2(i,e){const t=new Ut,{put:n,ball:s,end:r}=mi(),a=new Nt({color:14477554,roughness:.14,metalness:.88,side:Kt}),o=new Nt({color:[792356,1316648,1120806][e],metalness:.78,roughness:.18,side:Kt}),l=new Nt({color:9413560,metalness:.72,roughness:.28}),c=new Nt({color:14203260,metalness:.82,roughness:.22}),u=new Mt({color:i}),h=new Mt({color:i,transparent:!0,opacity:.48,blending:Rs,depthWrite:!1});function f(T,R,D,N){const P=new Pa(D.map(Y=>$(...Y))),I=4*(N.length-1),O=new Rr(P,I,1,10,!1),k=O.attributes.position,G=O.attributes.normal,te=$(),V=$();for(let Y=0;Y<=I;Y++){P.getPointAt(Y/I,te);const ue=Math.min(N.length-2,Math.floor(Y/4)),B=Me.lerp(N[ue],N[ue+1],Y/4-ue);for(let J=Y*11;J<Y*11+11;J++)V.fromBufferAttribute(G,J).multiplyScalar(B).add(te),k.setXYZ(J,V.x,V.y,V.z)}O.computeVertexNormals(),T.put(O,R,0,0,0)}const d={put:n},x=mi();function M(T,R,D=1,N=.76){n(new qo(T.map(([P,I])=>new Ee(P,I)),40).scale(D,1,N),R,0,0,0)}M([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],o),M([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],a,1.06,.78);for(const T of[-1,1]){for(const[I,O,k]of[[.14,a,.0032],[.36,c,.0022],[.62,l,.0028]]){const G=[.08,.18,.31,.42,.49].map(te=>{const V=.038+.048*Math.sin((te-.04)*5.1),Y=.18+I*1.15;return[T*V*Math.sin(Y),te,V*.78*Math.cos(Y)]});f(d,O,G,[5e-4,k,k,8e-4])}const R=[.12,.22,.33,.43,.48].map(I=>{const O=.041+.047*Math.sin((I-.04)*5.1);return[T*O*.38,I,O*.79]});f(d,u,R,[3e-4,.0018,.0022,.0012,4e-4]);const D=[T*.098,.462,-.005],N=[T*.136,.332,.038],P=[T*.076,.368,.168];f(d,o,[D,[T*.126,.398,.014],N],[.015,.019,.015,.011]),s(c,.013,.013,.013,...N),f(x,a,[N,[T*.118,.344,.106],P],[.011,.015,.013,.009,.008]),f(x,u,[[T*.142,.344,.052],[T*.122,.356,.108],[T*.084,.376,.162]],[3e-4,.0015,4e-4]),x.ball(c,.011,.01,.008,...P,0,-T*.45);for(const I of[-1,0,1]){const O=I===-1,k=.064+.014*I,G=.182+.006*I,te=[[T*k,.368,G-.008],[T*(k-.005),.374,G+.009],[T*(k-.012+.005*I),O?.39:.381,G+.026],[T*(k-.021+.007*I),O?.398:.395-.005*I,G+(O?.032:.046-.005*I*I)]];f(x,o,te,[.0038,.0042,.003,.0016]),f(x,a,te.slice(0,3),[.0042,.0048,.0034]),x.ball(u,.0028,.0032,.0028,...te[3])}}n(new ko(.016,0),u,0,.432,.064),n(new dn(.032,.0018,6,32),c,0,.432,.061);const p=[];for(let T=0;T<2;T++){const R=new St(new dn(.052+T*.028,.0022,6,48),T?h:u);R.rotation.x=Math.PI/2,R.position.y=.026-T*.016,t.add(R),p.push(R)}const m=x.end(),b=new Ut;b.position.set(0,.332,.038),m.position.copy(b.position).negate(),b.add(m),t.add(b);const g=new Ut;g.position.set(0,.415,.225).sub(b.position);const v=new St(new ko(.017,0),u),y=new St(new dn(.034,.0016,6,36),c),w=new St(new dn(.044,.0013,6,36),h);w.rotation.x=Math.PI/2.4,g.add(v,y,w),b.add(g),t.add(r());const E=mi();E.ball(a,.051,.086,.058,0,.012,0),E.ball(o,.044,.068,.038,0,.008,.031);for(const T of[-1,1])for(let R=0;R<3;R++){const D=[.006,.016,.027,.036].map((N,P)=>{const I=.014+.005*P-.011*R;return[T*N,I,.032+.038*Math.sqrt(Math.max(.02,1-(N/.046)**2-((I-.008)/.068)**2))]});f(E,u,D,[3e-4,R===0?.0024:.0012,8e-4,2e-4])}E.ball(c,.004,.028,.006,0,.066,.042),E.ball(u,.0022,.018,.004,0,.065,.047);const C=new St(new dn(.082,.0022,6,48),c);C.position.set(0,.032,-.024),C.rotation.x=.32;const _=E.end();_.add(C),_.position.y=.575,t.add(_);const S=new We(i);return t.userData.animate=(T,R)=>{const D=T*.78+e*2.1;t.position.y=-.46+.018*Math.sin(D)+.065*R,b.rotation.x=-.08*Math.sin(D)-.44*R,v.rotation.set(D*1.3,D*2.1,0),y.rotation.set(D*1.6,D*.9,0),w.rotation.set(-D*1.1,D*1.8,0),g.position.y=.083+.012*Math.sin(D*2)+.03*R,g.scale.setScalar(1+.45*R),_.rotation.set(.12-.48*R+.02*Math.sin(D),.09*Math.sin(D*.45),0),C.rotation.z=T*.35+e;for(let N=0;N<p.length;N++)p[N].scale.setScalar(1+.08*Math.sin(D*2+N)+.25*R);u.color.copy(S).multiplyScalar(.85+.18*Math.sin(D*1.5)+R*1.1)},t}const A2=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let _o;function Q0(){_o||(_o=new Image,_o.src="./maps/pale-blue-dot.jpg")}function R2(i,e){const t=new Ut;i.add(t);const n=$();let s=0,r;if(e==="pale"){Q0();const o=on(1584,1568,()=>{}),l=new St(new xn(10.1,10),new Mt({map:o}));t.add(l),l.position.set(0,.64,-11);const c=new St(new ki(.13,.142,64),new Mt({transparent:!0,color:16768926}));c.position.set(.95,.44,-10.97),t.add(c);const u=on(1024,92,d=>{d.fillStyle="white",d.font="500 31px system-ui",d.textAlign="center",d.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new St(new xn(6.9,.62),new Mt({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let f=!1;r=d=>{!f&&_o.naturalWidth&&(o.image.getContext("2d").drawImage(_o,0,0,1584,1568),o.needsUpdate=!0,f=!0),c.visible=f&&d<9,c.material.opacity=Math.min(1,Math.max(0,(d-1)*.8),Math.max(0,9-d)),c.scale.setScalar(1+2.2*Math.exp(-d*.85)),t.scale.setScalar(.99)}}else{let u=function(_,S,T,R){const D=new It;D.setAttribute("position",new ht(_,3)),D.setAttribute("color",new ht(S,3));const N=new Ca(D,new Er({map:c,size:T,vertexColors:!0,blending:Rs,transparent:!0,depthWrite:!1}));return N.frustumCulled=!1,N.material.onBeforeCompile=P=>{P.uniforms.travel={value:n},P.uniforms.period={value:R},P.uniforms.center={value:N.position},P.vertexShader=`uniform vec3 travel,period,center;
`+P.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(N),N};var a=u;let o=3432;const l=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=on(64,64,_=>{const S=_.createRadialGradient(32,32,0,32,32,32);for(const[T,R]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])S.addColorStop(T,"rgba(255,255,255,"+R+")");_.fillStyle=S,_.fillRect(0,0,64,64)}),h=[],f=[],d=[],x=[],M=Array.from({length:382},()=>$(l()-.5,l()-.5,l()-.5).multiplyScalar(110)).filter(_=>_.length()<55);M.push($(0,1,-31),$(-9,5,-38),$(7,-5,-40),$(12,9,-45),$(-6,-8,-25));for(const _ of M){const S=M.slice().sort((T,R)=>T.distanceToSquared(_)-R.distanceToSquared(_));for(const T of S.slice(1,5)){const R=l();for(let D=0;D<54;D++){const N=l(),P=.12+l()**3*2.7,I=_.clone().lerp(T,N);I.y+=Math.sin(Math.PI*N)*.087*_.distanceTo(T),I.addScaledVector($(l()-.5,l()-.5,l()-.5),P),h.push(...I),f.push(.25+.57*R,.35+.21*R,1-.46*R)}}d.push(..._),x.push(1,.55,.18)}const p=u(h,f,.43,$(110,110,110)),m=u(d,x,3.3,$(110,110,110)),b=[],g=[],v=[],y=[];for(let _=0;_<34e3;_++){const S=_%24,T=l()*Math.PI*2,R=$(Math.cos(T),Math.sin(T),0).multiplyScalar(8+l()**5*.42);R.applyAxisAngle($(0,1,0),S*Math.PI/24).applyAxisAngle($(0,0,1),.49),b.push(...R),g.push(.21+.72*Math.abs(Math.cos(T)),.78,.99)}const w=u(b,g,.126,$(78,78,78)),E=Array.from({length:850},(_,S)=>{const T=l()**1.55*2.2,R=T*3.2+S%2*Math.PI+l()*.53;return $(T*Math.cos(R),T*Math.sin(R),.14*(l()-.5)).applyAxisAngle($(1,0,0),.93)});for(let _=-2;_<=2;_++)for(let S=-1;S<=1;S++)for(let T=-2;T<=1;T++)for(const R of E){v.push(R.x+_*8,R.y+S*6,R.z+T*9);const D=R.length()*.45;y.push(1-.65*D,.64,.34+.66*D)}const C=u(v,y,.16,$(40,18,36));r=_=>{const S=_%34,T=Me.smoothstep(S,11,13)*(1-Me.smoothstep(S,21,23)),R=Me.smoothstep(S,21,23)*(1-Me.smoothstep(S,32,34));for(const D of[p,m])D.position.z=6+Math.sin(_*.1)*9,D.rotation.y=_*.026,D.material.opacity=.19+.81*(1-T-R);w.visible=T>0,w.material.opacity=T,w.position.set(0,.9,-23),w.rotation.set(.14+_*.06,_*.19,_*.04),C.visible=R>0,C.material.opacity=R,C.position.set(0,0,-8+(S-21)*.83),C.rotation.z=.32}}return{mode:e,fly(o,l,c){const u=Math.min(1,o.length())*Me.clamp(4*c,.24,31);return u&&n.addScaledVector(o,u*l/o.length()),u/1e3},update(o){s+=o,r(s);const l=s%34;return l<4?-1:l<12?0:l<22?1:2},dispose(){t.removeFromParent(),t.traverse(o=>{o.geometry?.dispose(),o.material?.map?.dispose(),o.material?.dispose()})}}}function C2(){const i=new AudioContext,e=i.createGain(),t=i.createGain(),n=i.createDelay(2),s=i.createGain(),r=i.createBiquadFilter();t.gain.value=0,t.connect(i.destination),e.connect(t),n.delayTime.value=.63,r.frequency.value=1850,s.gain.value=.36,e.connect(n).connect(r).connect(s),s.connect(t),s.connect(n);function a(v,y,w,E,C,_="sine",S=v){const T=i.createOscillator(),R=i.createGain();T.type=_,T.frequency.setValueAtTime(v,y),T.frequency.exponentialRampToValueAtTime(S,y+E),R.gain.setValueAtTime(1e-5,y),R.gain.exponentialRampToValueAtTime(C,y+w),R.gain.exponentialRampToValueAtTime(1e-5,y+E),T.connect(R).connect(e),T.start(y),T.stop(y+E+.1)}const o=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=v=>110*2**(v/12);let c=0,u=0;function h(){if(!(i.state!=="running"||document.hidden))for(u<i.currentTime&&(u=i.currentTime+.03);u<i.currentTime+1.8;){const v=o[c%4];for(const[y,w]of v.entries())for(const E of[.997,1.003])a(l(w)*E,u,1.9+y*.23,19,.051/(1+y*.63));for(let y=0;y<4;y++){const w=v[2+(y*2+c)%3]+(y===1?12:0),E=u+[.13,2.52,4.2,6.72][y];a(l(w),E,.085,6,.036),a(l(w)*2.005,E,.033,2.2,.008)}u+=8.4,c++}}const f=i.createBuffer(1,i.sampleRate*3,i.sampleRate),d=f.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1;const x=i.createBufferSource(),M=i.createBiquadFilter(),p=i.createGain();x.buffer=f,x.loop=!0,p.gain.value=0,x.connect(M).connect(p).connect(t),x.start();const m=i.createOscillator(),b=i.createGain();m.frequency.value=54.9,b.gain.value=0,m.connect(b).connect(t),m.start(),i.onstatechange=h,setInterval(h,750);let g=-1;return{enable(v){v&&(i.resume().then(h),h()),t.gain.setTargetAtTime(v?.85:0,i.currentTime,.09)},update(v,y){const w=i.currentTime;w-g<.06||(g=w,p.gain.setTargetAtTime(.54*v,w,.18),M.frequency.setTargetAtTime(135+v*1210,w,.2),b.gain.setTargetAtTime(y*.12,w,.32))},cue(v){const y=i.currentTime+.01;if(v==="launch"&&a(72,y,.14,2.35,.15,"sine",303),v==="click"&&a(660,y,.009,.24,.043,"sine",875),v==="touchdown"&&a(125,y,.023,.88,.16,"sine",40),v==="step"&&a(92,y,.012,.22,.065,"triangle",46),v==="unfold"&&(a(110,y,.45,4.8,.09,"sine",440),a(220.5,y+.35,.6,4.6,.055,"triangle",659),a(880,y+1.05,.25,3.4,.032,"sine",1318)),v==="ping")for(const[w,E]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])a(E,y+w,.013,.26,.094);if(v==="arrive")for(const[w,E]of[330,494,660].entries())a(E,y+w*.17,.058,2.3,.066)}}}class P2 extends Or{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new k2(t)}),this.register(function(t){return new F2(t)}),this.register(function(t){return new j2(t)}),this.register(function(t){return new q2(t)}),this.register(function(t){return new X2(t)}),this.register(function(t){return new z2(t)}),this.register(function(t){return new O2(t)}),this.register(function(t){return new B2(t)}),this.register(function(t){return new H2(t)}),this.register(function(t){return new U2(t)}),this.register(function(t){return new V2(t)}),this.register(function(t){return new N2(t)}),this.register(function(t){return new W2(t)}),this.register(function(t){return new G2(t)}),this.register(function(t){return new I2(t)}),this.register(function(t){return new Y2(t)}),this.register(function(t){return new K2(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ma.extractUrlBase(e);a=ma.resolveURL(c,this.path)}else a=ma.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new qd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$0){try{a[Tt.KHR_BINARY_GLTF]=new J2(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new cM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Tt.KHR_MATERIALS_UNLIT:a[h]=new D2;break;case Tt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Z2(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:a[h]=new Q2;break;case Tt.KHR_MESH_QUANTIZATION:a[h]=new $2;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function L2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class I2{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new We(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],On);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ia(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kd(u),c.distance=h;break;case"spot":c=new U0(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class D2{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){const s=[];e.color=new We(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(s)}}class U2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class k2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(o,o)}return Promise.all(r)}}class F2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class N2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class z2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],On)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,hn)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class O2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class B2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(o[0],o[1],o[2],On),Promise.all(r)}}class H2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class V2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(o[0],o[1],o[2],On),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,hn)),Promise.all(r)}}class G2{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class W2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class j2{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class q2{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class X2{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Y2{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class K2{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const x of h){const M=new mt,p=new F,m=new tn,b=new F(1,1,1),g=new ti(x.geometry,x.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),g.setMatrixAt(v,M.compose(p,m,b));for(const v in l)if(v==="_COLOR_0"){const y=l[v];g.instanceColor=new Lo(y.array,y.itemSize,y.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,l[v]);Lt.prototype.copy.call(g,x),this.parser.assignFinalMaterial(g),d.push(g)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const $0="glTF",so=12,Hp={JSON:1313821514,BIN:5130562};class J2{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-so,r=new DataView(e,so);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Hp.JSON){const c=new Uint8Array(e,so+a,o);this.content=n.decode(c)}else if(l===Hp.BIN){const c=so+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Z2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Yh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Yh[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=ga[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const x in d.attributes){const M=d.attributes[x],p=l[x];p!==void 0&&(M.normalized=p)}h(d)},o,c,On,f)})})}}class Q2{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class $2{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}}class eg extends Va{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,x=e*c,M=x-c,p=-2*d+3*f,m=d-f,b=1-p,g=m-f+h;for(let v=0;v!==o;v++){const y=a[M+v+o],w=a[M+v+l]*u,E=a[x+v+o],C=a[x+v]*u;r[v]=b*y+g*w+p*E+m*C}return r}}const eM=new tn;class tM extends eg{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return eM.fromArray(r).normalize().toArray(r),r}}const li={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ga={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vp={9728:zn,9729:_n,9984:fd,9985:uo,9986:ua,9987:Ci},Gp={33071:Ss,33648:xa,10497:xi},xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nM={CUBICSPLINE:void 0,LINEAR:Ea,STEP:wa},_h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:os})),i.DefaultMaterial}function cr(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function rM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aM(i){let e;const t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yh(t.attributes):e=i.indices+":"+yh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yh(i.targets[n]);return e}function yh(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Kh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const lM=new mt;class cM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new gu(this.options.manager):this.textureLoader=new F0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return cr(r,o,s),Ki(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ma.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=xh[s.type],o=ga[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new vn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=xh[s.type],c=ga[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0;let M,p;if(d&&d!==h){const m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let g=t.cache.get(b);g||(M=new c(o,m*d,s.count*d/u),g=new Id(M,d/u),t.cache.add(b,g)),p=new Ra(g,l,f%d/u,x)}else o===null?M=new c(s.count*l):M=new c(o,f,s.count*l),p=new vn(M,l,x);if(s.sparse!==void 0){const m=xh.SCALAR,b=ga[s.sparse.indices.componentType],g=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,y=new b(a[1],g,s.sparse.count*m),w=new c(a[2],v,s.sparse.count*l);o!==null&&(p=new vn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,C=y.length;E<C;E++){const _=y[E];if(p.setX(_,w[E*l]),l>=2&&p.setY(_,w[E*l+1]),l>=3&&p.setZ(_,w[E*l+2]),l>=4&&p.setW(_,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=x}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Vp[f.magFilter]||_n,u.minFilter=Vp[f.minFilter]||Ci,u.wrapS=Gp[f.wrapS]||xi,u.wrapT=Gp[f.wrapT]||xi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zn&&u.minFilter!==_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let x=f;t.isImageBitmapLoader===!0&&(x=function(M){const p=new fn(M);p.needsUpdate=!0,f(p)}),t.load(ma.resolveURL(h,r.path),x,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Ki(h,a),h.userData.mimeType=a.mimeType||oM(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Er,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new er,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Nt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){const h=s[Tt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new We(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],On),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,hn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kt);const u=r.alphaMode||_h.OPAQUE;if(u===_h.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===_h.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mt){const h=r.emissiveFactor;o.emissive=new We().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&a!==Mt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&cr(s,h,r),h})}createUniqueName(e){const t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Wp(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=aM(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Wp(new It,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?iM(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,x=u.length;d<x;d++){const M=u[d],p=a[d];let m;const b=c[d];if(p.mode===li.TRIANGLES||p.mode===li.TRIANGLE_STRIP||p.mode===li.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new p0(M,b):new St(M,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===li.TRIANGLE_STRIP?m.geometry=Bp(m.geometry,yd):p.mode===li.TRIANGLE_FAN&&(m.geometry=Bp(m.geometry,Oc));else if(p.mode===li.LINES)m=new Wo(M,b);else if(p.mode===li.LINE_STRIP)m=new Ba(M,b);else if(p.mode===li.LINE_LOOP)m=new m0(M,b);else if(p.mode===li.POINTS)m=new Ca(M,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&rM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ki(m,r),p.extensions&&cr(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,x=h.length;d<x;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&cr(s,h[0],r),h[0];const f=new Ut;r.extensions&&cr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,x=h.length;d<x;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Un(Me.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new mt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],x=s.samplers[d.sampler],M=d.target,p=M.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;M.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(x),u.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],x=h[2],M=h[3],p=h[4],m=[];for(let g=0,v=f.length;g<v;g++){const y=f[g],w=d[g],E=x[g],C=M[g],_=p[g];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,w,E,C,_);if(S)for(let T=0;T<S.length;T++)m.push(S[T])}const b=new Gc(r,void 0,m);return Ki(b,s),b})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,lM)});for(let d=0,x=h.length;d<x;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ud:c.length>1?u=new Ut:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ki(u,r),r.extensions&&cr(n,u,r),r.matrix!==void 0){const h=new mt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ut;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&cr(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof pi||f instanceof fn)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Bs[r.path]===Bs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Bs[r.path]){case Bs.weights:c=Cr;break;case Bs.rotation:c=Pr;break;case Bs.translation:case Bs.scale:c=Lr;break;default:n.itemSize===1?c=Cr:c=Lr;break}const u=s.interpolation!==void 0?nM[s.interpolation]:Ea,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const x=new c(l[f]+"."+Bs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Kh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Pr?tM:eg;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uM(i,e,t){const n=e.attributes,s=new ls;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const u=Kh(ga[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,x=f.max;if(d!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),f.normalized){const M=Kh(ga[f.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new zi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Wp(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Yh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return At.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Ki(i,e),uM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sM(i,e.targets,t):i})}var hM=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),g=0;g<m.length;++g){var v=m.charCodeAt(g);b[g]=v>96?v-97:v>64?v-39:v+4}for(var y=0,g=0;g<m.length;++g)b[y++]=b[g]<60?n[b[g]]:(b[g]-60)*64+b[++g];return b.buffer.slice(0,y)}function l(m,b,g,v,y,w,E){var C=m.exports.sbrk,_=v+3&-4,S=C(_*y),T=C(w.length),R=new Uint8Array(m.exports.memory.buffer);R.set(w,T);var D=b(S,v,y,T,w.length);if(D==0&&E&&E(S,_,y),g.set(R.subarray(S,S+v*y)),C(S-C(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(g){var v=g.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function x(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),g=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(g),y=h.length;y<m;++y)h[y]=d(v);for(var y=m;y<h.length;++y)h[y].object.postMessage({});h.length=m,URL.revokeObjectURL(v)}function M(m,b,g,v,y){for(var w=h[0],E=1;E<h.length;++E)h[E].pending<w.pending&&(w=h[E]);return new Promise(function(C,_){var S=new Uint8Array(g),T=++f;w.pending+=m,w.requests[T]={resolve:C,reject:_},w.object.postMessage({id:T,count:m,size:b,source:S,mode:v,filter:y},[S.buffer])})}function p(m){var b=m.data;if(!b.id)return self.close();self.ready.then(function(g){try{var v=new Uint8Array(b.count*b.size);l(g,g.exports[b.mode],v,b.count,b.size,b.source,g.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(m){x(m)},decodeVertexBuffer:function(m,b,g,v,y){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,g,v,r.exports[c[y]])},decodeIndexBuffer:function(m,b,g,v){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,g,v)},decodeIndexSequence:function(m,b,g,v){l(r,r.exports.meshopt_decodeIndexSequence,m,b,g,v)},decodeGltfBuffer:function(m,b,g,v,y,w){l(r,r.exports[u[y]],m,b,g,v,r.exports[c[w]])},decodeGltfBufferAsync:function(m,b,g,v,y){return h.length>0?M(m,b,g,u[v],c[y]):a.then(function(){var w=new Uint8Array(m*b);return l(r,r.exports[u[v]],w,m,b,g,r.exports[c[y]]),w})}}})();function jp(i,{fill:e=.6,lit:t=.46,gain:n=1.1,shine:s=.1}={}){return i.userData.storybook||(i.userData.storybook=!0,i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
      vec3 paint=max(diffuseColor.rgb,vec3(.004));
      vec3 lamp=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/paint;
      lamp=1.-exp(-lamp*${n.toFixed(3)});
      reflectedLight.directDiffuse=paint*(vec3(1.,.975,.945)*${e.toFixed(3)}+lamp*${t.toFixed(3)});
      reflectedLight.indirectDiffuse=vec3(0.);
      reflectedLight.directSpecular*=${s.toFixed(3)};
      reflectedLight.indirectSpecular*=${s.toFixed(3)};`)},i.customProgramCacheKey=()=>"storybook"+[e,t,n,s]),i}const Gt={x:-4.2,z:22.8,yaw:2.68,clear:9,scale:.76},dM=1.62/Gt.scale,qp=38/30,Xp=2.2,{smoothstep:Bl}=Me;function fM(i,e){const t=i-Gt.x,n=e-Gt.z,s=Math.cos(Gt.yaw),r=Math.sin(Gt.yaw);return[(t*s-n*r)/Gt.scale,(t*r+n*s)/Gt.scale]}function pM(i,e){if(i.y-e>9.6*Gt.scale)return;const[t,n]=fM(i.x,i.z),s=6.9,r=6.5,a=-5.1;if(Math.abs(t)>=s||n>=r||n<=a)return;const o=[[s-t,s,n],[s+t,-s,n],[r-n,t,r],[n-a,t,a]].sort((u,h)=>u[0]-h[0])[0],l=Math.cos(Gt.yaw)*Gt.scale,c=Math.sin(Gt.yaw)*Gt.scale;i.x=Gt.x+o[1]*l+o[2]*c,i.z=Gt.z-o[1]*c+o[2]*l}function mM(){const i=new Xt(1,1,1,8,14,!0).translate(0,.5,0),e=new Rn({transparent:!0,depthWrite:!1,side:Kt,uniforms:{time:{value:0}},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time;varying vec2 vUv;varying vec3 vN,vV;varying float shell;
      void main(){
        vUv=uv;shell=instanceMatrix[3][0];
        float h=position.y,k=mod(shell,2.);
        float a=h*(5.4+k*1.6)-time*(.55+.13*k)+shell*1.257;
        float reach=.03+.17*h+.05*sin(h*7.-time*.9+shell*1.7);
        float r=(.035+.075*h)*(1.+.3*sin(h*11.-time*1.7+shell*2.));
        vec3 p=vec3(position.x*r,h*(.95+.13*shell),position.z*r);
        p.xz+=vec2(cos(a),sin(a))*reach;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vN=normalize(normalMatrix*vec3(position.x,0.,position.z));vV=normalize(-mv.xyz);
        gl_Position=projectionMatrix*mv;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float time;varying vec2 vUv;varying vec3 vN,vV;varying float shell;
      float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        float n=8.;vec2 a=vec2(mod(i.x,n),i.y),b=vec2(mod(i.x+1.,n),i.y);
        return mix(mix(hash(a),hash(b),f.x),mix(hash(a+vec2(0,1)),hash(b+vec2(0,1)),f.x),f.y);}
      void main(){
        #include <logdepthbuf_fragment>
        vec2 p=vec2(vUv.x*8.+vUv.y*2.5,vUv.y*5.6-time*.42+shell*3.);
        float n=noise(p)*.65+noise(p*vec2(1.,2.1)+7.)*.35;
        float facing=abs(dot(normalize(vN),normalize(vV)));
        float body=smoothstep(.22,.66,n)*facing*sqrt(facing);
        body*=smoothstep(0.,.10,vUv.y)*pow(1.-vUv.y,1.25);
        vec3 tint=mix(vec3(1.,.84,.44),vec3(.52,.92,.72),smoothstep(.12,.7,vUv.y));
        gl_FragColor=vec4(tint,body*.62);
        #include <colorspace_fragment>
      }`}),t=5,n=new ti(i,e,t);for(let s=0;s<t;s++)n.setMatrixAt(s,new mt().makeTranslation(s,0,0));return n.frustumCulled=!1,n.renderOrder=3,n}function gM(i){const e=new Ut;e.name="guanghan",e.position.set(Gt.x,i,Gt.z),e.rotation.y=Gt.yaw,e.scale.setScalar(Gt.scale);const t=new Kd(16765850,0,22,1.7);t.position.set(0,4.6,9.5),e.add(t);const n={group:e,ready:!1,shown:!1,strikes:0,update:S,dispose:R,clock:()=>a?a.time%Xp:0};let s,r,a,o=!1,l=0,c=0,u,h=0,f,d=[],x;const M=[],p=new Lt,m={mesh:null,y:0},b=new F;new P2().setMeshoptDecoder(hM).load("./models/guanghan.glb",D=>{if(o){T(D.scene);return}s=D.scene,s.visible=n.shown,s.updateMatrixWorld(!0);const N=[];s.traverse(I=>{if(!I.isMesh)return;const O=I.name.replace(/^NoAO_/,"");if(O.startsWith("Chip_")||O==="Petal"){N.push(I);return}const k=I.material;k.name!=="Glow"&&jp(k),k.name==="Ribbon"&&Object.assign(k,{transparent:!0,opacity:.78,depthWrite:!1}),k.map&&(k.map.anisotropy=8),I.castShadow=k.name!=="Ribbon"&&k.name!=="Glow",I.receiveShadow=!I.isSkinnedMesh,I.isSkinnedMesh&&(I.frustumCulled=!1),O==="NotchGlow"&&(u=I.material=I.material.clone()),O==="WelcomeScroll"&&(m.mesh=I,m.y=I.position.y,I.castShadow=!1)}),s.traverse(I=>{/^Lantern_\d$/.test(I.name)&&M.push(I)}),r=new B0(s);for(const I of D.animations){const O=r.clipAction(I);O.play(),I.name==="WuGang_Chop"&&(a=O)}const P=s.getObjectByName("Elixir");P&&(f=mM(),P.getWorldPosition(b),f.position.copy(b).add(new F(-.05,0,.07)),f.scale.setScalar(.8),s.add(f)),y(N),s.add(v()),e.add(s),n.ready=!0},void 0,D=>console.warn("Guanghan Palace unavailable",D));function v(){const N=new Uint8Array(16384);for(let k=0;k<4096;k++){const G=Math.hypot(k%64-31.5,(k/64|0)-31.5)/31.5;N[k*4+3]=235*(1-Bl(G,.1,1))**1.4}const P=new Fr(N,64,64);P.magFilter=P.minFilter=_n,P.needsUpdate=!0;const I=[[1.35,6.75,1.5,1.7,.006],[1.1,7.3,.8,.8,.012],[-1.86,4.85,1.15,1,.537],[4.75,6.35,1.6,1.3,.006],[6.05,6.85,2.7,2.3,.009],[-6.05,6.35,1.6,.9,.006],[0,2.2,9.6,8.4,.004]],O=new ti(new xn(2,2).rotateX(-Math.PI/2),new Mt({map:P,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),I.length);return I.forEach(([k,G,te,V,Y],ue)=>{p.position.set(k,Y,G),p.rotation.set(0,0,0),p.scale.set(te,1,V),p.updateMatrix(),O.setMatrixAt(ue,p.matrix)}),O.frustumCulled=!1,O}function y(D){for(const N of D){N.removeFromParent();const P=/Petal/.test(N.name),I=P?28:5,O=new ti(N.geometry,jp(N.material),I);O.frustumCulled=!1,O.castShadow=!1,s.add(O),P?x={mesh:O,items:Array.from({length:I},(k,G)=>({a:G*2.399963,r:.5+2.9*Math.sqrt(G*.61803%1),y:G*.7548%1,fall:.13+.07*(G*.33%1),spin:.5+G*.47%1}))}:d.push({mesh:O,items:Array.from({length:I},()=>({p:new F,v:new F,q:new tn,axis:new F,rate:0,size:0,life:0}))})}_(0)}const w=new F(5.52,1.42,6.92),E=new tn;function C(){n.strikes++,h=1;for(const{items:D}of d)for(const N of D){const P=.35+Math.random()*1.15,I=1.2+Math.random()*2.4;N.p.copy(w).add(b.set(-.06,(Math.random()-.5)*.26,(Math.random()-.5)*.26)),N.v.set(-Math.cos(P)*I,.1+Math.random()*1.3,Math.sin(P)*I+.8),N.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),N.q.setFromAxisAngle(N.axis,Math.random()*6),N.rate=4+Math.random()*9,N.size=.26+Math.random()*.42,N.life=2.6+Math.random()*1.2}}function _(D){for(const{mesh:N,items:P}of d)P.forEach((I,O)=>{I.life>0&&(I.life-=D,I.v.y-=dM*D,I.p.addScaledVector(I.v,D),I.p.y<.03&&I.v.y<0&&(I.p.y=.03,I.v.y*=-.38,I.v.x*=.62,I.v.z*=.62,I.rate*=.55,I.v.y<.09&&(I.v.set(0,0,0),I.rate=0)),I.q.premultiply(E.setFromAxisAngle(I.axis,I.rate*D))),p.position.copy(I.p),p.quaternion.copy(I.q),p.scale.setScalar(I.life>0?I.size*Bl(I.life,0,.45):0),p.updateMatrix(),N.setMatrixAt(O,p.matrix)}),N.instanceMatrix.needsUpdate=!0;x&&(x.items.forEach((N,P)=>{const I=1-(N.y+l*N.fall/4.6)%1,O=N.a+l*.11;p.position.set(6.05+Math.cos(O)*N.r,.03+I*4.6,6.85+Math.sin(O)*N.r*.8),p.rotation.set(l*N.spin+N.a,l*N.spin*.7,N.a+Math.sin(l*N.spin)),p.scale.setScalar(1.15*Bl(I,0,.06)*(1-Bl(I,.94,1))),p.updateMatrix(),x.mesh.setMatrixAt(P,p.matrix)}),x.mesh.instanceMatrix.needsUpdate=!0)}function S(D){if(!(D>0))return!1;const N=Math.min(D,.1);l+=N;const P=!n.shown;if(n.shown=!0,t.intensity=19+1.6*Math.sin(l*1.7)+.8*Math.sin(l*4.3),!s)return!1;const I=!s.visible||P;s.visible=!0,r.update(N);const O=a?a.time%Xp:0;return c<qp&&O>=qp&&C(),c=O,h=Math.max(0,h-N*.85),u&&(u.emissiveIntensity=.25+1.6*h*h,u.color.setScalar(.7+.3*h)),_(N),M.forEach((k,G)=>{k.rotation.z=.055*Math.sin(l*1.25+G*1.3),k.rotation.x=.03*Math.sin(l*.9+G*2.1)}),m.mesh&&(m.mesh.position.y=m.y+.04*Math.sin(l*1.1),m.mesh.rotation.z=.012*Math.sin(l*.8)),f&&(f.material.uniforms.time.value=l),I}function T(D){const N=new Set;D.traverse(P=>{P.geometry?.dispose(),P.skeleton?.dispose(),P.isInstancedMesh&&P.dispose(),P.material&&N.add(P.material)});for(const P of N)P.map?.dispose(),P.emissiveMap?.dispose(),P.dispose()}function R(){o||(o=!0,r&&(r.stopAllAction(),r.uncacheRoot(s)),s&&(T(s),s.removeFromParent()),t.dispose())}return n}const ss=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。名称源自中国古代“嫦娥奔月、玉兔捣药”的传统神话；沿两排车辙即可找到停驻在雨海上的玉兔号。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,e,t,n,s,r,a,o],l)=>({id:i,name:e,kind:t,lat:s,lon:r,year:n,relief:a,info:o,seed:362+l*31,china:i.startsWith("ce"),rover:l>=5,coords:Math.abs(s).toFixed(3)+"°"+(s<0?"S":"N")+"  "+Math.abs(r).toFixed(3)+"°"+(r<0?"W":"E")})),ut=Math.PI,gr=Me.clamp,Gs=Me.smoothstep;function _u(i,e){i=gr(i,-90,90),e=gr(e,-180,180);const t=Math.imul(Math.round((i+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:i,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(i).toFixed(3)+"°"+(i<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function nf(i,e){const t=i.lat*ut/180,n=e.lat*ut/180,s=(e.lon-i.lon)*ut/180,r=Math.sin(s)*Math.cos(n),a=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(s),o=1737*Math.atan2(Math.hypot(a,r),Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(s)),l=(360+Math.atan2(r,a)*180/ut)%360,u=(vi.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:o,deg:l,text:o<.001?ze("当前地点"):u+" "+Math.round(l)%360+"° · "+(o<1?Math.round(o*1e3)+" m":o.toFixed(1)+" km")}}const ct=12040377,bt=1645602,jt=15591900,ln=7502211;function bM(i,e){const{box:t,rod:n,ball:s,cyl:r,put:a,end:o}=mi(),l=on(256,256,b=>{b.fillStyle="#cd872a",b.fillRect(0,0,256,256);for(let g=0;g<3100;g++){const v=e()*256,y=e()*256,w=2+e()*28;b.fillStyle=e()<.5?"#ffea8366":"#5e210756",b.beginPath(),b.moveTo(v,y),b.lineTo(v+e()*w,y+e()*w),b.lineTo(v-w,y+3),b.fill()}});l.wrapS=l.wrapT=xi,l.repeat.set(3,2);const c=new Nt({map:l,bumpMap:l,bumpScale:.068,metalness:.58,roughness:.34}),u=new Nt({map:on(512,256,b=>{b.fillStyle="#bac1cb",b.fillRect(0,0,512,256);for(let g=0;g<512;g+=32)for(let v=0;v<256;v+=32)b.fillStyle=e()<.5?"#152855":"#243970",b.fillRect(g+1,v+1,31,31),b.fillStyle="#779ade",b.fillRect(g+16,v,1,32)}),metalness:.35,roughness:.28,side:Kt}),h=on(384,240,b=>{b.fillStyle=i.china?"#d92222":"#a82432",b.fillRect(0,0,384,240);function g(v,y,w,E=0){b.beginPath();for(let C=0;C<10;C++){const _=C*ut/5+E,S=C%2?w*.39:w;b.lineTo(v+Math.sin(_)*S,y-Math.cos(_)*S)}b.fill()}if(i.china){b.fillStyle="#f6de48",g(64,60,36);for(const[v,y]of[[128,24],[154,48],[154,84],[128,108]])g(v,y,12,Math.atan2(64-v,y-60))}else{b.fillStyle="#ebe8df";for(let v=1;v<13;v+=2)b.fillRect(0,240*v/13,384,240/13);b.fillStyle="#193566",b.fillRect(0,0,159,130),b.fillStyle="#ebe8df";for(let v=0;v<9;v++)for(let y=0;y<6-v%2;y++)g(13+26*y+13*(v%2),7+14.4*v,5.6)}}),f=new Nt({side:Kt,map:h,roughness:.84,metalness:.04});function d(b,g,v,y){n(ct,.022,[b,g-.77,v],[b,g,v]),a(new yn(y,24,8,0,2*ut,0,1.25).scale(1,.43,1),jt,b,g,v,-2.36),s(ln,y*.75,y*.08,y*.75,b,g+.09*y,v+.09*y,.79);for(let w=0;w<3;w++){const E=w*2*ut/3;n(bt,.009,[b+y*.79*Math.cos(E),g+y*.6*Math.sin(E),v-y*.6*Math.sin(E)],[b,g+y*.64,v+y*.64])}s(c,.055,.05,.055,b,g+y*.64,v+y*.64)}const x=i.china,M=x?1.05:2.08,p=x?1.32:2.35;a(new Xt(M,M,x?1.04:1.72,8),c,0,p,0,0,ut/8);for(const b of[-1,1])for(const g of[-1,1]){const v=b*M*1.5,y=g*M*1.5;r(c,x?.24:.46,.1,v,.068,y),r(ln,x?.13:.31,.07,v,.15,y),a(new Xt(x?.105:.18,x?.24:.46,.09,22),c,v,.124,y);for(const w of[.165,.29,.63,.72]){const E=C=>[v*(1-.58*C),.18+C*(p+.1),y*(1-.58*C)];n(w>.5?bt:ct,x?.089:.118,E(w),E(w+.039))}for(const w of[-1,1])n(ct,.025,[v,.16,y],[v*.48+w*.16,p*.71,y*.48-w*.16]),n(bt,.019,[v*.75,.52*p,y*.75],[v*.39+w*.34,p*.86,y*.39-w*.34]);n(ct,.068,[v,.18,y],[v*.42,p+.28,y*.42]),n(c,.105,[v*.8,p*.32,y*.8],[v*.5,p,y*.5]);for(const w of[0,1])n(bt,.045,[v,.19,y],[w?0:v*.55,p*.68,w?y*.55:0]);t(bt,.13,p*.67,.13,b*.65*M,p,g*.65*M)}if(a(new Xt(.21*M,.43*M,p*.41,24),ln,0,p*.49,0),x){t(ct,1.92,.12,1.92,0,1.89,0);for(const b of[-1,1]){t(bt,1.56,.055,1.39,1.83*b,1.89,0,.25),t(u,1.49,.059,1.34,1.83*b,1.9,0,.25);for(const g of[-.55,.55])n(ct,.026,[.8*b,1.21,g],[2*b,1.83,g]);n(ct,.022,[.79*b,1.89,-.68],[.79*b,2.83,-.68]),t(ct,.28,.075,3.82,.44*b,.73,2.64,.395);for(let g=0;g<21;g++)t(ln,.31,.05,.035,.44*b,1.48-g*.068,1.02+g*.164,.395)}for(const b of[-1,1]){for(let g=0;g<4;g++)t(ct,.052,.055,1.41,b*(1.059+g*.513),1.912,0,.25),t(bt,.043,.09,.07,b*.44,1.43-g*.48,1.12+g*1.15,.395);t(jt,.39,.51,.14,b*.61,1.45,.818);for(let g=0;g<7;g++)t(ln,.304,.023,.057,b*.61,1.265+g*.057,.894);t(c,.21,.146,.264,b*.81,2.01,.624),r(bt,.058,.102,b*.81,2.01,.778,ut/2);for(const g of[0,1,2])n(jt,.011,[b*.79,2.74-g*.08,-.68],[b*(1.09-g*.06),2.74-g*.08,-.68])}for(let b=0;b<19;b++)t(ct,.029,.028,.25,-.86+b*.095,1.971,.816);t(jt,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),t(f,.53,.32,.01,0,1.64,.975)}else{a(new Xt(1.85,2.17,.26,8),bt,0,3.26,0,0,ut/8),t(ln,2.3,2.1,2.6,0,4.48,-.36);const b=on(512,512,P=>{P.fillStyle="#b8b9b2",P.fillRect(0,0,512,512);for(let I=0;I<512;I+=128)for(let O=0;O<512;O+=86){P.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",P.fillRect(O+1,I+1,84,126),P.strokeStyle="#676965",P.strokeRect(O+1,I+1,84,126);for(let k=0;k<8;k++)P.fillStyle="#565752",P.fillRect(O+4+k*11,I+4,2,2),P.fillRect(O+4+k*11,I+122,2,2)}}),g=new Nt({map:b,bumpMap:b,bumpScale:.014,metalness:.19,roughness:.51});a(new Xt(1.43,1.43,1.75,8),g,0,4.64,.74,ut/2,0,ut/8);for(const P of[-1,1]){t(bt,.99,1.53,1.75,1.37*P,4.46,-.69),s(P<0?c:ct,.53,.74,.69,1.54*P,4.8,.35),t(ln,.62,.9,.66,P*.93,5.48,-.48);for(const I of[-.95,.56])r(bt,.11,.37,P*1.91,4.27,I);n(ct,.021,[P*.72,5.43,0],[P*.72,6.98,0]),n(jt,.025,[P*.52,6.83,0],[P*.92,6.83,0]),n(ct,.037,[P*.27,3.38,2.11],[P*.27,.28,3.58])}for(let P=0;P<6;P++)t(bt,.033,1.57,.045,-1.36+P*.54,2.38,1.93),t(ct,.28,.114,.12,-.74+P*.296,5.56,1.42);for(const P of[-1,1]){for(let I=0;I<4;I++)t(ct,.024,.91,.04,P*(1.2+I*.11),4.41,.96);n(jt,.024,[P*.54,3.51,2.39],[P*.54,4.06,2.39]),n(jt,.024,[P*.54,4.06,2.39],[P*.54,4.28,1.61]),n(ct,.039,[P*.6,3.51,2.39],[P*.6,3.02,1.91])}t(bt,1.01,1.14,.14,0,4.05,1.675),t(jt,.93,1.06,.14,0,4.05,1.68),t(f,.56,.32,.025,0,4.17,1.77),t(ct,1.34,.12,1.06,0,3.46,2.01);for(let P=0;P<10;P++)t(ct,.53,.044,.095,0,.43+P*.305,3.5-P*.145);d(-.75,6.35,-.48,.57),d(-1.43,6.76,.41,.53),n(ct,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),n(bt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(bt,.71,.143,.17,.27,5.86,1.527);for(let P=0;P<6;P++)t(ct,.043,.14,.038,.012+.099*P,5.86,1.621);for(const P of[-1,1]){t(bt,1.09,.072,.41,P*.7,5.412,1.778,0,0,-P*.149),t(ct,1.113,.026,.408,P*.7,5.461,1.775,0,0,-P*.149),t(bt,.16,.78,.26,P*1.228,4.976,1.55,0,0,P*.21),t(c,.225,.62,.25,P*1.183,4.12,1.41);for(let I=0;I<7;I++)t(I%2===0?ln:bt,.031,.55,.33,P*(.46+.132*I),5.691,.787);n(ct,.021,[P*.18,5.56,1.652],[P*.14,4.68,1.659]),t(bt,.36,.22,.1,P*.69,4.303,1.68);for(let I=0;I<4;I++)t(ct,.31,.017,.028,P*.69,4.227+I*.05,1.74)}const v=new Nt({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const P of[-1,1]){const O=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([k,G])=>new Ee(P*k,G));a(new mu(new Gd(O)),v,0,0,1.686);for(let k=0;k<4;k++){const G=O[k],te=O[(k+1)%4];n(bt,.055,[G.x,G.y,1.68],[te.x,te.y,1.68]),n(ln,.016,[G.x,G.y,1.734],[te.x,te.y,1.734])}for(let k=0;k<4;k++)t(ln,.035,.31,.043,P*(.71+.095*k),4.24,1.646);n(jt,.024,[P*.46,4.59,1.78],[P*1.21,4.53,1.68]),t(ln,.13,.44,.06,P*.49,4.04,1.764);for(const k of[3.69,4.39])t(ct,.21,.09,.065,P*.45,k,1.8);n(bt,.045,[P*.44,3.34,2.42],[P*.44,.32,3.76]);for(const k of[-1.12,.86]){t(c,.43,.4,.52,P*1.91,4.55,k);for(const G of[-1,1])a(new Xt(.079,.145,.24,12),ln,P*2.15,4.55+G*.11,k,0,0,P*ut/2),r(bt,.14,.01,P*2.276,4.55+G*.11,k,0,0,ut/2),a(new Xt(.065,.133,.24,12),bt,P*1.89,4.55+.31*G,k,0,0,G>0?ut:0)}for(let k=0;k<3;k++)t(k===1?bt:c,.49,.51,.19,P*1.26,1.77+k*.55,1.62),t(ln,.54,.03,.22,P*1.26,1.54+k*.55,1.62)}for(let P=0;P<11;P++)t(ln,.7,.021,.018,0,3.535,1.65+.084*P);t(bt,.34,.107,.049,0,3.782,1.77),n(ct,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),a(new Xt(.55,.71,.31,24),bt,0,6.01,.74),r(ct,.56,.065,0,6.195,.74),r(bt,.41,.067,0,6.206,.74);for(let P=0;P<24;P++){const I=P*ut/12;r(jt,.021,.048,.497*Math.cos(I),6.24,.74+.497*Math.sin(I))}const y=[];for(let P=0;P<30;P++)y.push($(-3.76-.097*P,.016,5+.36*Math.sin(P*.41)));a(new Rr(new Pa(y),54,.014,5),bt,0,0,0),a(new Xt(.28,.56,.17,12),jt,-6.64,.11,4.78),r(c,.24,.34,-6.64,.36,4.78),r(ct,.26,.057,-6.64,.55,4.78);for(let P=0;P<3;P++){const I=P*ut*2/3;n(bt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(I),.015,4.78+.63*Math.cos(I)])}const w=new xn(1.52,.94,32,6),E=w.attributes.position;for(let P=0;P<E.count;P++)E.setZ(P,.067*Math.sin(14*E.getX(P)+E.getY(P)*3)+.04*Math.cos(E.getX(P)*8));a(w,f,5.49,1.91,3),r(ct,.022,2.48,4.72,1.24,3),t(ct,1.57,.025,.025,5.49,2.39,3),t(jt,.85,.08,.63,-3.8,.41,5,.7);for(let P=0;P<10;P++)for(let I=0;I<6;I++)t(11720427,.06,.04,.062,-4.16+.08*P,.61-.062*I,4.85+.074*I,.7);for(const P of[-1,1])n(ct,.026,[-3.8+P*.34,0,5.29],[-3.8+P*.34,.46,4.93]);const C=-5.2,_=7.8;for(let P=0;P<3;P++){const I=P*ut*2/3+.3;n(ct,.014,[C+.42*Math.cos(I),0,_+.42*Math.sin(I)],[C,1.18,_])}t(jt,.28,.22,.44,C,1.3,_,0,.45),r(bt,.065,.14,C+.11,1.3,_-.21,ut/2,0,-.45);const S=3.3,T=6.4;r(ct,.014,1.65,S,.82,T),t(ct,.36,.016,.016,S,1.62,T,0,.35);const R=new Nt({color:15594231,metalness:.38,roughness:.28,side:Kt});a(new xn(.32,1.22),R,S,.98,T,0,.35);const D=-6.8,N=-1.8;for(let P=0;P<3;P++){const I=P*ut*2/3;n(ct,.018,[D+.62*Math.cos(I),0,N+.62*Math.sin(I)],[D,1.42,N])}a(new yn(.86,20,8,0,2*ut,0,1.08).scale(1,.36,1),new Nt({color:13222578,metalness:.55,roughness:.42,wireframe:!0}),D,1.92,N,-2.25),n(c,.026,[D,1.42,N],[D,2.24,N+.34]),t(ct,.48,.22,.32,1.65,.11,4.85,0,-.22),t(bt,.46,.04,.3,1.65,.23,4.85,0,-.22)}if(i.id==="a12"){for(let v=0;v<3;v++){const y=v*ut*2/3,w=Math.cos(y),E=Math.sin(y);r(jt,.28,.09,8+w*1.9,.05,-7+E*1.9),n(jt,.05,[8+1.9*w,.1,-7+1.9*E],[8,1.48,-7]),n(jt,.038,[8+1.9*w,.1,-7+1.9*E],[8,.71,-7])}t(jt,1.05,.58,.92,8,1.04,-7),r(jt,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const b of[-1,1])r(bt,.26,.134,6.4+.48*b,.263,5,0,0,ut/2),r(ct,.17,.14,6.4+.48*b,.263,5,0,0,ut/2),n(ct,.022,[6.4+.41*b,.34,5],[6.4+.28*b,.89,6.28]);t(ct,.58,.04,.04,6.4,.89,6.28),t(jt,.94,.26,1.16,6.4,.52,5);for(let b=0;b<4;b++)r(ln,.07,.72,6.08+b*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(x||i.rover){const b=x?4:6.7,g=x?5.4:6.5,v=x?.58:.92,y=x?3:2;for(const w of[-1,1])for(let E=0;E<y;E++){const C=(E/(y-1)-.5)*(x?1.03:2.26),_=x?.165:.39;r(bt,_,.19,b+v*w,_,g+C,0,0,ut/2),r(x?c:ln,_*.65,.2,b+v*w,_,g+C,0,0,ut/2);for(let S=0;S<18;S++){const T=S*ut/9;t(ct,.205,.02,.024,b+v*w,_+_*Math.cos(T),g+C+_*Math.sin(T),T)}n(ct,.032,[b+v*w,_,g+C],[b,.48,g+C*.61])}if(t(c,v*1.58,.36,x?1.38:2.65,b,.5,g),x){for(const E of[-1,1])t(u,.71,.038,1.28,b+.86*E,.72,g,0,0,.12*E),t(bt,.71,.025,1.29,b+.86*E,.687,g,0,0,.12*E);t(jt,.85,.055,1.29,b,.71,g),t(f,.39,.23,.01,b,.5,g+.695),r(ct,.038,.72,b,1.03,g+.38),t(jt,.4,.16,.18,b,1.41,g+.38),t(bt,.47,.18,.123,b,1.416,g+.45);for(const E of[-1,1]){const C=b+.134*E;for(const[_,S,T]of[[.087,.53,ct],[.073,.55,bt],[.047,.564,2707820],[.029,.57,bt]])r(T,_,.02,C,1.414,g+S,ut/2);t(ln,.045,.39,1.42,b+.454*E,.51,g),t(jt,.146,.104,.092,b+.332*E,.606,g+.713),r(bt,.035,.056,b+.332*E,.606,g+.78,ut/2);for(const _ of[-.64,0,.64])t(ct,.697,.046,.019,b+.86*E,.723,g+_,0,0,.12*E);for(const _ of[.51,1.21])t(ct,.017,.052,1.303,b+_*E,.718+(_-.86)*.12,g);for(let _=0;_<3;_++){const S=b+v*E,T=(_-1)*.515;n(jt,.036,[S,.17,g+T],[b+.51*E,.42,g+T*.54]),n(ln,.022,[S,.184,g+T],[b+.51*E,.39,g+T*.54-.18]),r(ct,.062,.253,S,.165,g+T,0,0,ut/2);for(let R=0;R<8;R++){const D=R*ut/4;n(ln,.009,[S+E*.106,.165,g+T],[S+E*.106,.165+.136*Math.sin(D),g+T+.136*Math.cos(D)])}}}for(let E=0;E<9;E++)r(E%3?ct:bt,.048,.027,b,.784+E*.063,g+.38);const w=[$(b-.13,.75,g+.25),$(b-.059,.86,g+.42),$(b-.071,1.2,g+.42),$(b,1.376,g+.39)];a(new Rr(new Pa(w),14,.013,6),bt,0,0,0),r(jt,.155,.079,b,.77,g+.38),t(ln,.42,.095,.31,b+.18,.781,g-.27);for(let E=0;E<8;E++)t(bt,.022,.021,.265,b+.028+E*.044,.836,g-.27);r(ct,.011,.643,b+.326,1.053,g-.49),s(jt,.03,.03,.03,b+.326,1.37,g-.49),d(b-.2,1.12,g-.37,.24),n(ct,.024,[b-.22,.46,g+.68],[b-.34,.52,g+1.04]),n(c,.019,[b-.34,.52,g+1.04],[b-.26,.34,g+1.28]),r(bt,.052,.09,b-.26,.28,g+1.31,.4),r(ct,.04,.44,-.32,2.52,.36),t(jt,.24,.16,.2,-.32,2.78,.36),r(bt,.048,.06,-.32,2.78,.48,ut/2)}else{for(const w of[-1,1])t(jt,.55,.64,.1,b+w*.39,1,g-.34,-.21);d(b+.58,1.71,g+.9,.42),r(ln,.023,2,b-.62,1.37,g+.94)}}const m=o();for(const b of m.children)b.castShadow=b.receiveShadow=!0;return m}function vM(i){const e=mi();if(!i.china)for(let t=0;t<39;t++){const n=t/38,s=n<.47?n*10:4.7+(n-.47)*5,r=3.84+Math.sin(n*ut)*1.65+(t%2?.11:-.11)+Math.max(n-.48,0)*11,a=n<.47?-.33:-1.12;for(let o=0;o<9;o++)e.box(4802372,.023,.006,.119,s+(o-4)*.032*Math.cos(a),.006,r-(o-4)*.032*Math.sin(a),0,a)}if(i.rover||i.china){const t=i.china?4:6.7,n=i.china?5.4:6.5;if(i.china)for(let s=0;s<12;s++)for(const r of[-1,1])e.box(6841186,.17,.004,.026,(.46+s*.01)*r,.0045,4.4+s*.05);for(let s=0;s<104;s++){const r=s/104,a=r*ut,o=t*.5;for(const l of[-1,1]){const c=o+l*(i.china?.58:.92);e.box(s%3?6578783:5525582,.169,.004,.023,o-c*Math.cos(a),.0045,n-.4+c*Math.sin(a),0,a)}}}return e.end()}function xM(i,e,t){const n=Array.from({length:37},()=>{const p=t()*ut*2,m=2+t()**2*28,b=22+m+t()*114;return[b*Math.sin(p),b*Math.cos(p),m]});if(e.custom){n.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let p=0;p<22;p++){const m=t()*2*ut,b=1.9+5*t(),g=13+b+t()*47;n.push([Math.sin(m)*g,Math.cos(m)*g,b])}}function s(p,m){const b=Math.hypot(p,m);if(!e.custom&&b<14)return 0;let g=.28*Math.sin(p*.43+m*.16)*Math.sin(m*.25)+.082*Math.sin(p*1.18-m*1.31);g+=e.relief*.47*Math.sin(p*.082)*Math.cos(m*.046);for(const[C,_,S]of n){const T=((p-C)**2+(m-_)**2)/(S*S);T<2.25&&(g+=S*(.075*Math.exp(-12*(T-1)**2)-.24*(1-Gs(T,0,1))))}const v=Math.atan2(p,m),y=e.seed,w=1.7+.58*Math.sin(7*v+y)+.32*Math.cos(v*21)+.13*Math.cos(v*49+y)+.06*Math.cos(133*v);return(e.id==="ce3"?Gs(Math.hypot(p-Gt.x,m-Gt.z),Gt.clear,Gt.clear+8):1)*g*(e.custom?Gs(b,2,6):Gs(b,14,32))+e.relief*w*3.7*Gs(b,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const r=new xn(520,520,244,244).rotateX(-ut/2),a=r.attributes.position,o=[];for(let p=0;p<a.count;p++){const m=a.getX(p),b=a.getZ(p),g=s(m,b);a.setY(p,g),r.attributes.uv.setXY(p,m/8,b/8);const v=e.custom?0:Math.exp(-.087*(m*m+b*b)),y=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*m)*Math.cos(.25*b));o.push(y,y*.968,y*.95)}r.setAttribute("color",new ht(o,3)),r.computeVertexNormals();const l=on(1024,1024,(p,m,b)=>{const g=p.createImageData(m,b);for(let v=0;v<g.data.length;v+=4){const y=124+74*t()+34*t();g.data.set([y,y*.985,y*.97,255],v)}p.putImageData(g,0,0);for(let v=0;v<620;v++){const y=t()*m,w=t()*b,E=t()*84+8,C=p.createRadialGradient(y,w,0,y,w,E);C.addColorStop(0,t()<.52?"#2c2a2e28":"#ebe5db24"),C.addColorStop(1,"#88888800"),p.fillStyle=C,p.fillRect(y-E,w-E,2*E,2*E)}for(let v=0;v<190;v++){const y=t()*m,w=t()*b,E=3+t()**2.4*22,C=p.createRadialGradient(y-E*.22,w-E*.22,E*.35,y,w,E*1.25);C.addColorStop(0,"rgba(28,28,34,0.34)"),C.addColorStop(.68,"rgba(110,108,105,0.06)"),C.addColorStop(.86,"rgba(242,238,230,0.28)"),C.addColorStop(1,"rgba(140,140,140,0)"),p.fillStyle=C,p.beginPath(),p.arc(y,w,E*1.25,0,2*ut),p.fill()}for(let v=0;v<18e3;v++){const y=t()*m,w=t()*b,E=.45+t()**7.5*5.2;p.fillStyle="#20212662",p.beginPath(),p.ellipse(y+E*.62,w,E*1.28,E*.66,-.3,0,2*ut),p.fill(),p.fillStyle="#ece8e178",p.beginPath(),p.arc(y,w,E*.72,0,2*ut),p.fill()}});l.wrapT=l.wrapS=xi,l.anisotropy=8;const c=new Nt({vertexColors:!0,map:l,bumpMap:l,bumpScale:.052,roughness:.96});if(e.id==="a17"){const p=new St(new Ha(1.2,29),new Nt({map:l,color:11626561}));p.rotation.x=-ut/2,p.position.set(-5.6,.003,2.7),p.scale.y=.57,p.receiveShadow=!0,i.add(p)}const u=new St(r,c);u.receiveShadow=!0,i.add(u);const h=new Ar(1,2),f=h.attributes.position;for(let p=0;p<f.count;p++){const m=f.getX(p),b=f.getY(p),g=f.getZ(p),v=.86+.15*Math.sin(5*m+3*g)*Math.cos(7*b)+.084*Math.cos(11*g-3*b);f.setXYZ(p,m*v+.21*b,Math.min(.61,b*v),g*v)}h.computeVertexNormals();const d=new ti(h,new Nt({map:l,bumpMap:l,bumpScale:.085,roughness:.94}),2700),x=new Lt,M=new We;for(let p=0;p<d.count;p++){const m=t()*ut*2,b=1+t()**2*103;let g=Math.cos(m)*b,v=Math.sin(m)*b;const y=.018+t()**7*(b<11?.14:b<21?.42:1.56),w=e.id==="ce3"&&Math.hypot(g-Gt.x,v-Gt.z)<Gt.clear?Math.min(1,.05/y):1;x.position.set(g,s(g,v)-y*.18,v),x.scale.set(y*(1+t()*.88),y*.77,y).multiplyScalar(w),x.rotation.set(t(),t()*6,t()*.7),x.updateMatrix(),d.setMatrixAt(p,x.matrix),d.setColorAt(p,M.setScalar(.22+t()*.48))}return d.castShadow=d.receiveShadow=!0,i.add(d),s}function _M(i,e,t,n){let s=t.seed;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=new Ut;i.add(a);const o=xM(a,t,r);t.custom||a.add(bM(t,r),vM(t));const l=t.id==="ce3"?gM(o(Gt.x,Gt.z)):null;l&&a.add(l.group);const c=new Ia(16774890,3.62);c.position.set(-33,17,13),c.castShadow=!0;const u=c.shadow;u.mapSize.setScalar(n.shadow),Object.assign(u.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),l&&Object.assign(u.camera,{right:32,top:29,far:98}),u.camera.updateProjectionMatrix(),u.bias=-15e-5,u.normalBias=.023,u.autoUpdate=!1,u.needsUpdate=!0,e.shadowMap.enabled=!0;const h=new Ia(7910143,.44);h.position.set(22,28,-24),a.add(c,c.target,h,new Xd(10466526,12498860,.36));const f=new Ut;i.add(f);const d=[];for(let J=0;J<3e3;J++)d.push(...$().setFromSphericalCoords(2700,Math.acos(r()),r()*ut*2));const x=new It;x.setAttribute("position",new ht(d,3)),f.add(new Ca(x,new Er({color:8489121,size:1.1,sizeAttenuation:!1})));const M=Math.asin(Math.cos(t.lat*ut/180)*Math.cos(t.lon*ut/180));let p;if(M>0){const J=new gu().load("./maps/2k_earth_daymap.jpg");J.colorSpace=hn,p=new Ut;const q=new St(new yn(28,48,32),new Nt({map:J,emissiveMap:J,emissive:8165320,roughness:.72})),Z=new St(new yn(29.8,36,24),new Mt({color:5089535,transparent:!0,opacity:.26,side:$t,blending:Rs,depthWrite:!1}));p.add(q,Z),p.position.set(.35*Math.cos(M),Math.sin(M),-.94*Math.cos(M)).setLength(1580),q.rotation.set(.46,-.74,-.3),f.add(p)}const m=180,b=new Float32Array(m*3),g=new Float32Array(m*3),v=new Float32Array(m),y=new It;y.setAttribute("position",new vn(b,3).setUsage(Js));const w=on(64,64,J=>{const q=J.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"rgba(225,220,210,0.65)"),q.addColorStop(.5,"rgba(175,170,162,0.22)"),q.addColorStop(1,"rgba(140,136,130,0)"),J.fillStyle=q,J.fillRect(0,0,64,64)}),E=new Er({map:w,size:.42,transparent:!0,opacity:.55,depthWrite:!1,color:14341320}),C=new Ca(y,E);C.frustumCulled=!1,a.add(C);let _=0;function S(J,q,Z,he,me,Se){for(let tt=0;tt<he;tt++){const Ze=_++%m,z=Ze*3,st=r()*ut*2,De=.15+r()*me;b[z]=J+Math.cos(st)*De,b[z+1]=q+.05,b[z+2]=Z+Math.sin(st)*De;const Ue=.6+r()*1.8;g[z]=Math.cos(st)*Ue*me,g[z+1]=Se*(.45+r()*.75),g[z+2]=Math.sin(st)*Ue*me,v[Ze]=.65+r()*.55}}function T(J){let q=!1;for(let Z=0;Z<m;Z++){const he=Z*3;if(v[Z]>0){q=!0,v[Z]=Math.max(0,v[Z]-J),b[he]+=g[he]*J,b[he+1]+=g[he+1]*J,b[he+2]+=g[he+2]*J,g[he+1]-=1.62*J;const me=o(b[he],b[he+2])+.02;b[he+1]<me&&(b[he+1]=me,v[Z]=0)}else b[he+1]=-999}C.visible=q,q&&(y.attributes.position.needsUpdate=!0)}const R=$(),D=$(),N=t.custom?0:t.china?10.9:t.rover?17:14,P={site:t,group:a,sky:f,palace:l,location:t,altitude:0,speed:0,descent:0,stepped:!1,eye:R,reset:Y,update:ue,dispose:B};let I=0,O=0,k=0,G=0,te=!1,V=!1;P.earthrise=J=>{if(!p)return;const q=-.04+.32*Gs(J,0,9);p.position.set(-.24,Math.sin(q),-Math.cos(q)).setLength(1580),p.scale.setScalar(1.52)};function Y(){p&&(p.scale.setScalar(1),p.position.set(.35*Math.cos(M),Math.sin(M),-.94*Math.cos(M)).setLength(1580)),P.rise=null,P.descent=4,P.stepped=!1,I=O=k=G=0,te=V=!1,v.fill(0),R.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,N+14),ue(0,$(),1)}function ue(J,q,Z,he=!1){if(D.copy(R),P.stepped=!1,q.lengthSq()&&(P.descent=0),P.descent){const De=P.descent;P.descent=Math.max(0,P.descent-J);const Ue=Gs(P.descent,0,4);R.z=N+14*Ue,R.y=1.64+(t.custom?22:6.36)*Ue,J>0&&P.descent>0&&P.descent<2.6&&!t.custom&&S(0,o(0,0),0,Math.ceil(3+4*(1-P.descent/2.6)),2.4,.55),De>0&&P.descent===0&&S(R.x,o(R.x,R.z),R.z,18,1.5,.7)}else{if(P.guided&&q.lengthSq()===0){const ve=Gs(P.guided,4,10);R.z=N-(t.china?2.25:5.7)*ve,R.x=t.china?1.8+1.06*ve:1.74-1.96*ve,I=P.guided>4&&P.guided<10?Math.pow(Math.abs(Math.sin((P.guided-4)*1.55)),.75)*(he?.16:.36):Me.damp(I,0,7,J)}else{const ve=q.length(),Je=J*gr(Z*1.9,.06,18)/Math.max(1,ve),de=Math.hypot(q.x,q.z),Ye=o(R.x,R.z)+1.64;if(q.y>.22||R.y-I-k>Ye+.95)I=Me.damp(I,0,10,J),O=0,k=Me.damp(k,0,10,J),te=!1,V=!0,R.addScaledVector(q,Je);else{V&&(V=!1,te=!0,O=0,I=Math.max(0,R.y-Ye-k)),R.x+=q.x*Je,R.z+=q.z*Je,q.y<-.22&&(R.y+=q.y*Je),de>.04&&J>0&&(G+=J*1.9,I<=.001&&O<=0&&(O=he?gr(1.16+Math.log1p(Z)*.12,1.12,1.36):gr(1.56+Math.log1p(Z)*.2,1.5,1.98),te=!0)),(I>0||O>0)&&(O-=1.62*J,I+=O*J,I<=0&&(I=0,O=0,te&&(te=!1,k=he?-.03:-.09,P.stepped=!0,S(R.x,o(R.x,R.z),R.z,12,.52,.55)))),k=Me.damp(k,0,8,J);const Et=o(R.x,R.z)+1.64;R.y=Et+I+k}}const De=Math.hypot(R.x,R.z);De>108&&(R.x*=108/De,R.z*=108/De);const Ue=t.china?1.46:2.41;if(!t.custom&&R.y<(t.china?3.2:6.6)&&Math.hypot(R.x,R.z)<Ue){const ve=Math.atan2(R.z,R.x);R.x=Math.cos(ve)*Ue,R.z=Math.sin(ve)*Ue}l?.shown&&q.lengthSq()&&pM(R,o(R.x,R.z)),R.y=gr(R.y,o(R.x,R.z)+1.52,52)}J>0&&T(J),l?.update(P.descent?0:J)&&(u.needsUpdate=!0);const me=t.lat*ut/180,Se=Math.hypot(R.x,R.z-N)/1737e3,tt=Math.atan2(R.x,N-R.z),Ze=Math.asin(gr(Math.sin(me)*Math.cos(Se)+Math.cos(me)*Math.sin(Se)*Math.cos(tt),-1,1)),z=t.lon+Math.atan2(Math.sin(tt)*Math.sin(Se)*Math.cos(me),Math.cos(Se)-Math.sin(me)*Math.sin(Ze))*180/ut;P.location={lat:Ze*180/ut,lon:(z+540)%360-180},P.altitude=Math.max(1.64,R.y-o(R.x,R.z)),P.speed=J?D.distanceTo(R)/J/1e3:0;const st=!he&&I>0?Math.sin(G)*.045*Math.min(1,I*4):0;a.position.set(-(R.x+st),-R.y,-R.z),a.updateMatrixWorld(),u.updateMatrices(c)}function B(){l?.dispose();const J=new Set;for(const q of[a,f])q.removeFromParent(),q.traverse(Z=>{Z.geometry?.dispose(),Z.material&&J.add(Z.material)});for(const q of J)q.map?.dispose(),q.dispose();u.dispose(),e.shadowMap.enabled=!1}return Y(),P}function yM(){const i=[new F(-.97,.243,0),new F(.97,-.243,0),new F],e=[new F(.5062,.4324,.06),new F(.4422,.4324,-.06),new F(-.9484,-.8648,0)],t=new F;function n(h){for(let f=1;f<3;f++)for(let d=0;d<f;d++){t.subVectors(i[d],i[f]);const x=h/(t.lengthSq()*t.length());e[f].addScaledVector(t,x),e[d].addScaledVector(t,-x)}}function s(h){for(let f=0;f<3;f++)i[f].addScaledVector(e[f],h)}const r=1/128,a=r/(2-Math.cbrt(2)),o=r-2*a;let l=0,c=0;function u(h,f){for(l+=h;l>=r;)n(a/2),s(a),n((a+o)/2),s(o),n((a+o)/2),s(a),n(a/2),l-=r,++c%4===0&&f?.(i)}return{p:i,v:e,advance:u}}const Pn={rate:1,time:0};let Mh=1;const Wn={get value(){return Pn.rate||Mh},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(i){Pn.rate=Mh=10**(Math.max(0,Math.min(1,i))*4-2)},nudge(i){this.set(this.fraction+i/400)},pause(){Pn.rate=Pn.rate?0:Mh}},No=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],Jh=$(0,1,0),tg=[];function yu(i,e,t){for(const[n,s]of i.entries()){const r=le[s],a=le[e].p,o=r.p.clone().sub(a);r.orbit={center:a,offset:o,angle:0,omega:2*Math.PI/t[n]},tg.push(r)}}yu(No,"sun",[45,67,98,130,178,242,311,402]);yu(["station","moon"],"earth",[1/0,32]);yu(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);yu(["titan"],"saturn",[65]);const sf=["alpha","beta","proxima"].map(i=>le[i]),rf=le.tris.p.clone().add($(0,38e5,-125e5)),MM=le.tris.p.clone().sub(rf),SM=le.tri.p.clone().sub(le.tris.p),Yp=yM(),wM=new tn().setFromEuler(new Ln(.68,-.34,.22)),ng=()=>Pn.time*.008;for(const i of sf)i.trail={points:Array.from({length:128},()=>$()),next:0,count:0};function ig(i,e){i.copy(e).applyQuaternion(wM).multiplyScalar(445e4).add(rf)}function EM(i){for(let e=0;e<3;e++){const t=sf[e].trail;ig(t.points[t.next],i[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function sg(i){Yp.advance(i*2.6,EM);for(let e=0;e<3;e++)ig(sf[e].p,Yp.p[e])}sg(0);function TM(i){const e=Pn.time+=i*Pn.rate;for(const t of tg){const n=t.orbit;n.angle=e*n.omega,t.p.copy(n.offset).applyAxisAngle(Jh,n.angle).add(n.center)}le.tris.p.copy(MM).applyAxisAngle(Jh,ng()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(rf),le.tri.p.copy(le.tris.p).add(SM),sg(i*Pn.rate)}const Da=new tn().setFromEuler(new Ln(.4,-.51,.3,"ZYX")),Xc=$(0,0,1).applyQuaternion(Da),Yc={m31:new Ln(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new Ln(-Math.acos(.127),0,-.1,"ZYX")},Kc={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]};for(const i of ss)Kc[i.id]=[.5+i.lon/360,.5+i.lat/180];const Li={blueRing:["进入蓝色星环","m31",()=>$(.19,-.57,.114).applyEuler(Yc.m31).multiplyScalar(le.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>$(-.25,-.71,.066).applyEuler(Yc.opo0328a).multiplyScalar(le.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>$(0,0,le.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>$(0,0,le.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>$(0,0,le.earth.r*1.36)],aurora:["极地极光","earth",()=>$(0,0,le.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>Xc.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>$(0,7.5,3.6).multiplyScalar(kn)],earthMoon:["地月公转","earth",()=>$(0,89500,24e3)],rings:["穿入土星环","saturn",()=>$(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*le.saturn.r).applyAxisAngle($(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>$(-.21,.046,.085).multiplyScalar(le.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>$(0,0,le.tris.r*9.5).applyAxisAngle(Jh,ng())],pale:["回望暗淡蓝点","voyager",()=>$(0,0,.008)],rise:["月面地出","moon",()=>$(0,0,le.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>$(0,0,le.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>$(0,4.3,6.3).multiplyScalar(le.hole.r)],home:["返回舱外","station"]};for(const i of ss)Li[i.id]=[i.name,"moon",()=>$(0,0,le.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])Li[i]=["近看"+le[i].name,i,()=>$(0,0,le[i].r*1.055)];function Hl(i,e=t=>t.d){const t=(r,a,o)=>{const l=Math.max(0,Math.min(1,(r-a)/(o-a)));return 1-l*l*l*(l*(l*6-15)+10)};if(i===le.earth||i===le.moon){const r=i===le.earth,a=r?le.moon:le.earth;return 1-(r?.922:.72)*t(e(a),a.r*3.2,a.r*3.2+24e3)}if(i!==le.sun)return 1;let n=0,s=1;for(const r of No){const a=le[r],o=t(e(a),Math.max(76e3,a.r*6),Math.max(14e5,a.r*34));o>n&&(n=o,s=Math.min(1,.015*Math.sqrt(kn*e(i))/i.r))}return 1-(1-s)*n}Object.assign(um,{钟:"鐘",厘:"釐",旷:"曠",篮:"籃",宽:"寬",摄:"攝",亿:"億",题:"題",没:"沒",龙:"龍",氢:"氫"});const rg=`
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
`).map(i=>i.split("|")),AM=5;function RM(i){const e=rg[i];return e?vi.startsWith("zh")?ze(e[0]):e[Qc.indexOf(vi)-1]:""}const CM={sun:[1392700,28,"25 d","5,500"],mercury:[4879,.38,"59 d","−180 … 430","3.2 min"],venus:[12104,.91,"243 d","465","6 min"],earth:[12742,1,"23.9 h","15","8.3 min"],moon:[3475,.17,"27.3 d","−173 … 127","8.3 min"],mars:[6779,.38,"24.6 h","−65","12.7 min"],jupiter:[139820,2.53,"9.9 h","−110","43 min"],saturn:[116460,1.07,"10.7 h","−140","80 min"],uranus:[50724,.89,"17.2 h","−195","2.7 h"],neptune:[49244,1.14,"16.1 h","−200","4.2 h"],io:[3643,.18,"1.8 d","−130","43 min"],europa:[3122,.13,"3.6 d","−160","43 min"],ganymede:[5268,.15,"7.2 d","−160","43 min"],callisto:[4821,.13,"16.7 d","−140","43 min"],titan:[5150,.14,"15.9 d","−179","80 min"],ceres:[940,.03,"9.1 h","−105","23 min"],pluto:[2377,.06,"6.4 d","−230","5.5 h"]},PM=["直径","重力","自转周期","温度","阳光抵达"];function LM(i){const e=CM[i];return e?e.map((t,n)=>[ze(PM[n]),n===0?t.toLocaleString("en-US")+" km":n===1?t+" g":n===3?t+" °C":t]):[]}const ag=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings",10],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。","三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。","suns",16],["tris","三体星","向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。","高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。"],["tri","智子实验场","前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。","抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。","lab",15],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。",!1,10],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm",10],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Zt=ag.map(([i,,,e,t=!1,n=7],s)=>[i,hm(s,e),t,n+(rg[s]?AM:0)]),Ir=ag.map(([,i,e])=>[ze(i),vi.startsWith("zh")?ze(e):ze("下一站 · ")+ze(i)]);function og(i){return i>qt?Number((i/qt).toPrecision(3))+" 光年/s":i>Fo?Number((i/Fo).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":$n(i)+"/s"}const ro=$(),IM=new tn;function lg(i,e){return ro.copy(i).normalize().applyQuaternion(IM.copy(e).invert()),{angle:Math.atan2(ro.x,ro.y),behind:ro.z>0,aligned:ro.z<-.988}}function cg(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}const ug=-Math.atan2(.62,1.62);function DM(i){const e=on(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=_n;const t=e.image.getContext("2d"),n=new Ut;i.add(n);const s={transparent:!0,depthTest:!1,depthWrite:!1},r=new St(new xn(1.12,.254),new Mt({...s,map:e}));r.position.set(0,-.62,-1.62),r.rotation.x=ug,r.renderOrder=8090;const a=new St(new fu(.023,.07,4),new Mt({...s,color:16761451}));a.renderOrder=8091,n.add(r,a);let o="",l=0;return function(u,h,f,d,x,M,p,m,b,g=null){if(n.visible=h.active&&!h.menu&&(!!b||x>=0||!!m||h.source!=="controller"&&!!f.route),!n.visible)return;n.position.copy(h.head),n.quaternion.copy(h.orientation);const{angle:v,behind:y,aligned:w}=lg(f.route?.sight||d.delta,h.orientation),C=d.id==="voyager"&&x>=0&&Zt[x][2]===!0?Me.clamp(-d.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(r.position.set(0,-.62,-1.62).multiplyScalar(C/1.62),r.scale.setScalar((x>=0?1.22:1)*C/1.62),a.visible=!b&&!w&&x<0&&!m,a.rotation.z=-v,a.position.set(.53*Math.sin(v),.37*Math.cos(v),-1.35),u<l)return;l=u+(b?.progress!=null?.05:.16);const _=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,S=b?b.title:m?"星际漫游  ·  旅程已中断":x>=0?"星际漫游   "+String(x+1).padStart(2,"0")+" / "+Zt.length+"     "+Ir[x][0]+"   ·   "+(M?"已暂停":f.route?"前往途中":"到站观景"):d.name+(y?" · 身后":"")+"    "+_+"°   "+(M?"暂停":cg(f))+"  "+og(M?0:f.speed),T=b?.hint||m||(x>=0?M?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":p:f.route?"距目标 "+$n(d.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),R=ze(S),D=p===T?T:ze(T),N=b?.progress??g,P=Math.round(448*(N||0)),I=R+D+(N!=null?P:-1);if(I===o)return;o=I,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const O=t.measureText(D).width>944,k=O?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,k,1024,232-2*k,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(R,512,k+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",O){let G=Math.ceil(D.length/2);if(D.includes(" ")){let te=G,V=1/0;for(let Y=1;Y<D.length-1;Y++)D[Y]===" "&&Math.abs(Y-G)<V&&(V=Math.abs(Y-G),te=Y+1);G=te}else{for(let te=G-3;te<=G+3;te++)if("。！？，、 ".includes(D[te])){G=te+1;break}"。！？，、".includes(D[G])&&G++}t.fillText(D.slice(0,G).trimEnd(),512,127,952),t.fillText(D.slice(G).trimStart(),512,188,952)}else t.fillText(D,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,N!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-k,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-k,P,5)),e.needsUpdate=!0}}function UM(i){const e=2*Math.min(i,1-i);return e<=0?0:.5*Math.exp(2-2/e)}const ba=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),kM=Xc.clone().multiplyScalar(.00902),Sh=Da.clone().invert();function Kp(i,e,t,n,s){const r=e.x*e.x+e.y*e.y,a=i.x*e.x+i.y*e.y,o=i.x*i.x+i.y*i.y-t*t,l=a*a-r*o;if(l<0||r<1e-12&&o>0)return 1/0;let c=r<1e-12?-1/0:(-a-Math.sqrt(l))/r,u=r<1e-12?1/0:(-a+Math.sqrt(l))/r;if(Math.abs(e.z)<1e-9){if(i.z<n||i.z>s)return 1/0}else{const h=(n-i.z)/e.z,f=(s-i.z)/e.z;c=Math.max(c,Math.min(h,f)),u=Math.min(u,Math.max(h,f))}return c>=0&&c<=u?Math.max(0,c-5e-5):1/0}const FM=le.voyager.p.clone().sub(le.sun.p).setLength(17);class NM{stationLocal=$();anchor=le.station;offset=$(0,0,this.anchor.r*this.anchor.view);heading=$(0,0,-1);velocity=$();speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}stopMotion(){this.velocity.setScalar(0),this.speed=0}tick(e){le.voyager.p.addScaledVector(FM,e),this.route||TM(e),this.locate()}locate(){let e=1/0;for(const n of an){n.delta.subVectors(n.p,this.anchor.p).sub(this.offset),n.d=n.delta.length();let s=ba(n)?n.d-n.r:n.d;n.id==="milky"&&n.d<n.r*.75||s<e&&(e=s,this.nearest=n)}const t=this.stationLocal.copy(le.station.delta).negate().applyQuaternion(Sh);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==le.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===le.saturn){const n=le.saturn,s=Math.abs(n.delta.x*-.188+n.delta.y*.927+n.delta.z*.325)/n.r,r=Math.hypot(n.delta.x,n.delta.y,n.delta.z)/n.r;r>1.14&&r<2.39&&(this.stepSpeed*=.061+.939*Me.smoothstep(s,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const n=t?.custom?$(0,0,e.r*1.008):Li[t]?.[2]?.()??(t===!0?$(0,5e-5,.00169):$(0,0,e.r*e.view)),s=e.id==="moon"&&!t?e.orbit.angle:0;if(s&&n.applyAxisAngle($(0,1,0),s),t==="undock"||t==="cabin"&&e.d<.15){const _=t==="undock";_&&n.copy(Xc).multiplyScalar(.022);const S=this.stationLocal.clone(),T=S.distanceTo($(0,0,_?.022:.003));this.route={target:e,detail:t,end:n,from:S,dock:!0,yaw:Math.atan2(n.x,n.z),p:0,duration:Me.clamp(T*92+2.5,3,7),length:T};return}const r=e.d,a=_=>ba(_)||_===le.station&&e===_&&r>.026&&t!=="cabin",o=Math.max(r,n.length()),l=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(n),u=c.clone().multiplyScalar(.5),h=$(),f=(_,S)=>{const T=_.clone().normalize(),R=_.length();for(const D of an){if(!a(D))continue;const N=S?$().subVectors(D.p,e.p).sub(n):D.delta.clone(),P=D.r*(D.id==="haumea"?1.4:1.002);if(N.addScaledVector(T,-Me.clamp(N.dot(T),0,R)).length()<P*.999999)return!1}return!0},d=c.clone().normalize(),x=$().crossVectors(d,Math.abs(d.y)<.9?$(0,1,0):$(1,0,0)).normalize();for(let _=0;_<256&&(h.subVectors(u,c),!(f(u,!1)&&f(h,!0)));_++){const S=o*.035*1.77**Math.floor(_/32);u.copy(c).multiplyScalar(.5).addScaledVector(x.clone().applyAxisAngle(d,_*2.4),S)}h.subVectors(u,c);const M=u.length(),p=h.length(),m=u.normalize(),b=h.normalize().negate();let g=Math.min(M,p)*.91;for(const _ of an)if(a(_)){const S=_.delta.clone().addScaledVector(m,-M).length()-_.r*(_.id==="haumea"?1.4:1.002);g=Math.min(g,Math.max(0,S*.97))}const v=[0];for(let _=0;_<80;_++){const S=(_+.5)/80;v.push(v[_]+2*g/80*$().lerpVectors(m,b,S).length())}const y=M-g,w=p-g,E=y+v[80]+w,C=Math.log10(1+E/Math.min(l,n.length()));this.route={detail:t,yaw:s,target:e,end:n,origin:this.anchor,from:this.offset.clone(),u:m,v:b,arc:v,cut:g,first:y,last:w,length:E,duration:Me.clamp(3.1+C*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const n=UM(t.p),s=(t.p<.5?n:1-n)*t.length,r=(t.p>=.5?n:1-n)*t.length;if(t.dock){this.anchor=t.target;const o=Me.smoothstep(t.p,0,1),l=t.detail==="undock",c=Me.smoothstep(t.p,0,l?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,h=Me.lerp(t.from.z,l?.022:.003,o),f=u?Me.lerp(Me.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,Me.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),f).applyQuaternion(Da),this.heading.copy(Xc).multiplyScalar(l?1:-1)}else if(r<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-r),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(s,t.first)),this.heading.copy(t.u),s>t.first){const o=s-t.first;let l=0;for(;l<79&&t.arc[l+1]<o;)l++;const c=(l+(o-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const a=2*Math.min(t.p,1-t.p);if(this.speed=a>0?4*n*t.length/(t.duration*a*a):0,this.locate(),t.p===1)return this.route=null,this.stopMotion(),t.target}move(e,t,n){const s=e.lengthSq()>0;if(!s&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?4:1);let a,o;if(s){a=e.clone().normalize();const c=r*Math.min(1,e.length()),u=this.velocity.length(),h=t>0&&t<.06&&u>0?1-Math.exp(-t*12):1;this.velocity.lerp(a.clone().multiplyScalar(c),h),o=this.velocity.length(),a.copy(this.velocity).divideScalar(Math.max(1e-12,o))}else{const c=Math.exp(-t*16);if(this.velocity.multiplyScalar(c),o=this.velocity.length(),o<r*.015||o<1e-6){this.stopMotion();return}a=this.velocity.clone().divideScalar(o)}this.heading.copy(a);let l=Math.min(o*t,qt*2e7);for(const c of an){if(!ba(c))continue;const u=c.delta.dot(a);if(u<=0)continue;const h=c.r*(c.id==="hole"?1.18:c.id==="haumea"?1.4:1.002),f=c.delta.lengthSq()-u*u;f<h*h&&(l=Math.min(l,Math.max(0,u-Math.sqrt(h*h-f))))}if(!this.cabin&&this.anchor===le.station){const c=kM.clone().sub(this.offset),u=c.dot(a);if(u>0&&this.stationLocal.z>.00902&&c.addScaledVector(a,-Math.min(l,u)).length()<75e-5)return this.offset.addScaledVector(a,Math.min(l,Math.max(0,u-75e-5))),this.stopMotion(),this.locate(),"board";const h=a.clone().applyQuaternion(Sh);l=Math.min(l,Kp(this.stationLocal,h,.0022,-.0137,.0058),Kp(this.stationLocal,h,.00118,.0057,.00902))}if(this.offset.addScaledVector(a,l),this.cabin&&this.anchor===le.station){this.offset.applyQuaternion(Sh),this.offset.x=Me.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=Me.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const c=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),h=(this.offset.z>.0054?62e-5:75e-5+6e-4*Me.smoothstep(c,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);h<1&&(this.offset.x*=h,this.offset.y*=h),this.offset.applyQuaternion(Da)}this.speed=l/(t||1),l<1e-9&&!s&&this.stopMotion(),this.locate()}}const zM=Math.sqrt(27)/2;function OM(i=768,e=512){const t=new Uint16Array(i*e*4),n=l0.toHalfFloat,s=4*Math.PI/(e-1),r=s/4;for(let o=0;o<i;o++){const l=2*o/(i-1)-1,c=zM*Math.exp(4*l*Math.abs(l));let u=0,h=1,f=4*Math.PI,d=0,x=0;for(let M=0;M<e;M++){const p=M*s;if(t[(M*i+o)*4]=n(u),!(p>=f))for(let m=0;m<4;m++){const b=1.5*u*u/c-u,g=u+r*h/2,v=h+r*b/2,y=1.5*g*g/c-g,w=u+r*v/2,E=h+r*y/2,C=1.5*w*w/c-w,_=u+r*E,S=h+r*C,T=1.5*_*_/c-_,R=u;u+=r*(h+2*v+2*E+S)/6,h+=r*(b+2*y+2*C+T)/6;const D=Math.atan2(u*Math.sqrt(Math.max(0,1-u/c)),h);for(;x<e&&x*Math.PI/2/(e-1)<=D;){const N=(x*Math.PI/2/(e-1)-d)/Math.max(1e-10,D-d);t[(x*i+o)*4+1]=n(p+r*(m+N)),x++}if(d=D,u<0||u>c){u=u<0?0:c,f=p+r*(m+(u-R)/Math.max(1e-10,Math.abs(h*r))*Math.sign(h));break}}}for(let M=0;M<e;M++)t[(M*i+o)*4+2]=n(f)}const a=new Fr(t,i,e,qn,kr);return a.minFilter=a.magFilter=_n,a.needsUpdate=!0,a}const BM=`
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
  }`,HM=`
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
`,hg={transparent:!0,depthWrite:!1,blending:Rs},VM=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function GM(i,e){return new Rn({...hg,side:Kt,forceSinglePass:!0,uniforms:{time:i},vertexShader:VM+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function WM(i,e){const t=GM(e,`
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
    `),n=new It,s=[],r=[];for(const o of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=s.length/3;for(let u=0;u<=3;u++){const h=c+u;l&&u&&r.push(h-5,h-4,h-1,h-1,h-4,h),s.push(l*Math.PI/400,u/3,o)}}n.setAttribute("position",new ht(s,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(r);const a=new St(n,t);return a.frustumCulled=!1,i.add(a),a}function jM(i,e){const t=new Uint8Array(262144);let n=295;for(let o=0;o<t.length;o++)t[o]=(n=Math.imul(n,1664525)+1013904223)>>>24;const s=new Fr(t,256,256);s.wrapS=s.wrapT=xi,s.magFilter=s.minFilter=_n,s.needsUpdate=!0;const r=new Rn({...hg,uniforms:{time:e,noise:{value:s},samples:{value:9}},vertexShader:`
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
    }`}),a=new ti(new Ui(1,1,1),r,16);return a.frustumCulled=!1,i.add(a),a}function Zh(i){const e={value:1};return i.traverse(t=>{const n=t.material;!n||!n.depthTest||(n.onBeforeCompile=s=>{s.uniforms.kmPerUnit=e,s.fragmentShader=`uniform float kmPerUnit;
`+s.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const Ai=Me.smoothstep,wh=$(),Qi=$(),ao=new Lt,Jp=new We;function af(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Eh=new Map;function qM(i,e){const t=i*13+e;if(Eh.has(t))return Eh.get(t);const n=new Ar(1,i),s=n.attributes.position,r=$(),a=af(71+e),o=[];for(let u=0;u<12;u++)o.push([$().setFromSphericalCoords(1,Math.acos(2*a()-1),a()*6.283),.08+a()*.32]);const l=[];for(let u=0;u<s.count;u++){r.fromBufferAttribute(s,u);const{x:h,y:f,z:d}=r;let x=1+.097*Math.sin(4*h+3*d+e)*Math.cos(2*f-1)+.067*Math.sin(6*f-5*d);x+=.028*Math.sin(12*h+4*d)*Math.cos(7*f+e)+.014*Math.cos(24*d+13*h);for(const[p,m]of o){const b=r.distanceTo(p)/m;b<1.28&&(x+=m*(.07*(1-Ai(Math.abs(b-1),0,.29))-.24*(1-Ai(b,.26,1))))}const M=Math.max(.26,.76+(x-1)*1.82+.08*Math.sin(22*f+10*d));l.push(M,M,M),s.setXYZ(u,...r.multiplyScalar(x))}n.setAttribute("color",new ht(l,3)),n.deleteAttribute("normal");const c=g2(n,1e-4);return c.computeVertexNormals(),Eh.set(t,c),c}function dg(i,e,t,n){const s=[],r=new Nt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:n,bumpScale:t?.12:.18});for(const a of[3,10])for(let o=0;o<3;o++){const l=new ti(qM(a,o),r,a===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(Js),i.add(l),s.push(l)}return{clear(){for(const a of s)a.count=0},draw(a,o,l,c,u,h,f){const d=s[a%3+(u>h*.026?3:0)];if(d.count>=d.instanceMatrix.count)return;const x=a*.75487766%1;ao.position.set(o,l,c),ao.quaternion.copy(f),ao.scale.set(u*(.76+.36*x),u*(.55+.45*(a*.317%1)),u*.92),ao.updateMatrix(),d.setMatrixAt(d.count,ao.matrix),Jp.setHex(t?[13753314,9149356,16771788,12506079][a%4]:[11835261,9538438,7628385,13678237][a%4]),d.setColorAt(d.count++,Jp.multiplyScalar(.66+.38*x))},flush(){for(const a of s)(a.visible=a.count>0)&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}}}function fg(i){return new tn().setFromEuler(new Ln(i()*6,i()*6,i()*6))}function XM(i,e,t,n){const s=af(129),r=new Ut,a=[],o=[],l=[],c=dg(r,590,!0,n);for(let h=0;h<41e3;h++){const f=s()*6.283,d=1.18+s()*1.12;if(d>1.93&&d<2.01||Math.sin(d*122)>.83&&s()<.8)continue;const x=$(d*Math.cos(f),d*Math.sin(f),(s()+s()-1)*.055);a.push(...x),o.push(.94,.87,.75),h<19200&&l.push({p:x,size:.0014+.013*s()**6,q:fg(s)})}const u=t(r,a,o,2.7);return i.add(r),()=>{Qi.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(wh.set(0,0,1),-.2).applyAxisAngle(wh.set(1,0,0),1.24);const h=Math.hypot(Qi.x,Qi.y),f=Math.hypot(Qi.z,Math.max(0,1.18-h,h-2.3)),d=1-Ai(f,.035,.45);if(r.visible=d>0,i.material.uniforms.strength.value=1-d*.98,!!r.visible){u.material.opacity=.84*d,r.rotation.z=Pn.time*.006,Qi.applyAxisAngle(wh.set(0,0,1),-r.rotation.z),c.clear();for(let x=0;x<l.length;x++){const{p:M,size:p,q:m}=l[x],b=M.distanceToSquared(Qi);if(b>.48||b>p*p*42e3)continue;const g=Math.sqrt(b),v=d*(1-Ai(g,.36,.69))*Ai(g/p,1.05,2.6);v>.01&&c.draw(x,M.x,M.y,M.z,p*v,g,m)}c.flush()}}}const Qh=ef(2.1),pg=ef(3.28);function YM(i){const e=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,Qh-e,e-pg))}function KM(i,e,t){const n=af(837),s=[],r=[],a=new Ut;i.add(a);for(let d=0;d<16200;d++){const x=6.283*n(),M=(Qh+n()*(pg-Qh))/kn;s.push(Math.cos(x)*M,(n()+n()-1)*.103,Math.sin(x)*M),r.push(.83,.68,.53)}const o=e(a,s,r,2.85),l=Zh(a),c=[];function u(d,x){const M=new Ut,p=[],m=dg(M,240,!1,t);for(let g=0;g<520;g++){const v=$(n()*2-1,n()*2-1,n()*2-1);p.push({p:v,q:fg(n),r:.002+.039*n()**5})}i.add(M);const b=Math.min(1e3,1060/d);M.scale.setScalar(d*b),Zh(M).value=1/b,c[x]={group:M,field:m,seeds:p,radius:d}}const h=[18e5,9e4,4200,210,11],f=d=>d-2*Math.floor((d+1)*.5);return(d,x)=>{const M=le.sun,p=M.d/kn;if(a.visible=p<32,!a.visible){for(const g of c)g&&(g.group.visible=!1);return}const m=1260/Math.max(3,p);a.scale.setScalar(m),a.position.copy(M.delta).multiplyScalar(m/kn),l.value=kn/m;const b=YM(M.delta);o.material.opacity=(.14+.57*d+.66*(1-Ai(b,13e4,19e5)))*(1-Ai(p,17,32));for(let g=0;g<h.length;g++){const v=h[g],y=(1-Ai(b,1e5+v*.09,32e4+v*.47))*(1-Ai(x/v,.35,2.5))*(1-d);if(y<=0){c[g]&&(c[g].group.visible=!1);continue}c[g]||u(v,g);const{field:w,group:E,seeds:C}=c[g];E.visible=!0,Qi.copy(M.delta).divideScalar(v),w.clear();for(let _=0;_<C.length;_++){const{p:S,r:T,q:R}=C[_],D=f(Qi.x+S.x),N=f(Qi.y+S.y),P=f(Qi.z+S.z),I=D*D+N*N+P*P;if(I>1)continue;const O=Math.sqrt(I),k=(1-Ai(O,.63,1))*Ai(O/T,1.2,3.6),G=g===h.length-1?1:.48;k>.02&&w.draw(_,D,N,P,T*k*y*G,O,R)}w.flush()}}}function JM(i){const e=new Ld,t=new St(new yn(10,48,32),new Rn({side:$t,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        float sun=dot(d,normalize(vec3(-.55,.75,.5)));
        vec3 c=vec3(.012,.018,.034);
        c+=vec3(.12,.3,.62)*smoothstep(-.05,-.75,d.y);
        c+=vec3(.42,.66,.95)*exp(-pow((d.y+.12)*11.,2.))*.7;
        c+=vec3(1.,.93,.8)*(14.*smoothstep(.985,.995,sun)+.5*pow(max(0.,sun),24.));
        gl_FragColor=vec4(c,1.);
      }`}));e.add(t);const n=new Wc(i),s=n.fromScene(e,.02).texture;return n.dispose(),t.geometry.dispose(),t.material.dispose(),s}function Vl(i,e,t=.5){e&&i.traverse(n=>{n.material?.isMeshStandardMaterial&&(n.material.envMap=e,n.material.envMapIntensity=t)})}let mg=4;const ZM=new gu,Th=new Map,QM={"8k_earth_daymap.jpg":"earth_daymap","4k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},$h=new Map;function Zp(i){for(const e of i||[])$h.get(e)?.()}function ci(i){if(!Th.has(i)){const e=QM[i],t="./maps/"+i,n=e?new fn:ZM.load(t);if(e){let s=!1,r=!1;const a=c=>{n.image&&n.dispose(),n.image=c,n.needsUpdate=!0},o=()=>{if(s=!0,!r)return;$h.delete(n);const c=new Image;c.fetchPriority="low",c.onload=()=>a(c),c.src=t};$h.set(n,o);const l=new Image;l.fetchPriority="high",l.onload=()=>{a(l),r=!0,s&&o()},l.onerror=()=>{r=!0,o()},l.src="./maps/preview/"+e+".webp"}n.colorSpace=hn,n.wrapS=xi,n.anisotropy=mg,Th.set(i,n)}return Th.get(i)}const ts=i=>ci("2k_"+i+".jpg"),Ua=new yn(1,112,72),ka=new xn(2,2),An={transparent:!0,depthWrite:!1,blending:Rs},zo={value:0};function Ct(i,e,t){const n=new St(e,t);return i.add(n),n}const $M=`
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
}`;function rs(i,e,t={}){return new Rn({uniforms:{time:zo,...i},vertexShader:$M,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const gg=on(256,256,i=>{const e=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,n])=>e.addColorStop(t,"rgba(255,255,255,"+n+")")),i.fillStyle=e,i.fillRect(0,0,256,256)});function js(i,e,t,n=1){const s=new Dd(new uu({...An,map:gg,color:e,opacity:n}));return s.scale.setScalar(t),i.add(s),s}function Jo(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function as(i,e,t,n){const s=new It;s.setAttribute("position",new ht(e,3)),s.setAttribute("color",new ht(t,3));const r=new Ca(s,new Er({...An,vertexColors:!0,map:gg,size:n,sizeAttenuation:!1}));return i.add(r),r}function ed(i,e,t,n,s,r){const a=Math.round(n*r.haze)*3;return as(i,e.slice(0,a),t.slice(0,a).map(o=>o/r.haze),s)}function eS(i){i.background=new We(132368);const e=new Ut;i.add(e);const t=Ct(e,Ua,new Mt({map:ts("stars_milky_way"),side:$t,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const n=Jo(),s=[],r=[];for(let a=0;a<17500;a++){s.push(...$().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let o=.15+Math.pow(n(),6)*1.8;r.push(o*(.55+n()*.55),o*.85,o*(.65+n()*.8))}as(e,s,r,3.25),as(e,s.slice(0,651),r.slice(0,651),7);for(const[a,o,l,c,u,h,f]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const d=Ct(e,ka,rs({pic:{value:ci(a+".jpg")},opacity:{value:f}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,An));d.position.set(o,l,c).setLength(3e3),d.lookAt(0,0,0),d.scale.set(u*3e3,h*3e3,1),d.renderOrder=-4}return e.renderOrder=-100,e.traverse(a=>{a.material&&(a.material.transparent=!1,a.material.depthTest=!1,a.material.depthWrite=!1)}),e}const bg=`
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
`,tS={mars:[.4,.23,.13],venus:[.62,.5,.27],titan:[.85,.47,.12],uranus:[.16,.44,.5],neptune:[.1,.24,.68],pluto:[.05,.11,.22],saturn:[.27,.22,.13]},nS=["moon","mercury","callisto"],iS=["mars","ganymede","pluto","ceres","eris","makemake","haumea"],Qp=.132;function sS(i){const e=[];for(const a of No){const o=le[a].orbit,l=Math.hypot(o.offset.x,o.offset.z)/kn;for(let c=0;c<192;c++)for(const u of[c,c+1]){const h=u*Math.PI/96;e.push(l*Math.cos(h),o.offset.y/kn,l*Math.sin(h))}}const t=new It;t.setAttribute("position",new ht(e,3));const n=new Wo(t,new er({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const s=new ki(.991,1.01,128),r=new St(s,new Mt({side:Kt,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return r.rotation.x=-Math.PI/2,i.add(r),r}function rS(i,e,t){const{id:n}=e,s=n==="earth",r={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let a;n==="tris"?a=ts("mercury"):n==="jupiter"?a=ci("jupiter-opal.jpg"):s?a=ci(t.earth):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?a=ci(n+".webp"):a=ts({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const o=rs({polarNight:{value:!1},nearby:{value:0},moon:{value:nS.includes(n)},rocky:{value:iS.includes(n)},ice:{value:n==="uranus"||n==="neptune"},air:{value:$(...tS[n]||[0,0,0])},rings:{value:n==="saturn"?ci("2k_saturn_ring_alpha.png"):null},tris:{value:n==="tris"},io:{value:n==="io"},europa:{value:n==="europa"},sunA:{value:$(1,0,0)},sunB:{value:$(-1,0,0)},sunC:{value:$(0,1,0)},day:{value:a},night:{value:s?ts("earth_nightmap"):null},clouds:{value:s?ci(t.clouds):null},tint:{value:new We(r[n]||16777215)},earth:{value:s},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${bg}
    uniform bool moon,rocky,ice,tris,io,europa; uniform vec3 air; uniform sampler2D rings; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${HM}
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
    }`);o.transparent=!1,o.depthTest=!0,o.depthWrite=!0,o.blending=is,i.userData.maps=[a,o.uniforms.night.value,o.uniforms.clouds.value].filter(Boolean);const l=Ct(i,Ua,o);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),n==="haumea"&&l.scale.set(1.38,.65,.84),s&&(l.rotation.x=1.03,Ct(i,Ua,rs({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...An,side:$t})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(n)){const M=n==="saturn",p=M?1.18:1.72,m=M?2.3:1.86,b=new ki(p,m,240,1),g=b.attributes.position;for(let y=0;y<g.count;y++)b.attributes.uv.setXY(y,(Math.hypot(g.getX(y),g.getY(y))-p)/(m-p),.5);const v=Ct(i,b,rs({rings:{value:ci("2k_saturn_ring_alpha.png")},strength:{value:M?1:.42}},`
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
      }`,{transparent:!0,side:Kt,depthWrite:!1}));v.rotation.x=-1.24,M&&(c=XM(v,e,as,ts("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const u=n==="tris"?dS(i):null,h=s?WM(l,zo):null,f=n==="jupiter"?.022:s?.014:n==="moon"?.003:.011;let d=l.rotation.x,x=l.rotation.y;i.userData.tick=()=>{if(o.uniforms.nearby.value=1-Me.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=x+Pn.time*f,l.rotation.x=d,h&&(h.visible=e.d/e.r<7,o.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[M,p]=i.userData.focus;if(l.rotation.set(Math.atan(Math.tan((p-.5)*Math.PI)*l.scale.y),(.25-M)*Math.PI*2,0),i.userData.approachFrom){const{rotation:m,path:b}=i.userData.approachFrom;b.p>=.43?i.userData.approachFrom=null:l.quaternion.slerp(m,1-Me.smootherstep(b.p,0,.43))}!i.userData.approachFrom&&(n==="mars"||n==="jupiter"||!i.userData.holdFocus)&&(d=l.rotation.x,x=l.rotation.y-Pn.time*f,i.userData.holdFocus||(i.userData.focus=null))}n==="tris"&&(o.uniforms.sunA.value.subVectors(le.alpha.p,e.p),o.uniforms.sunB.value.subVectors(le.beta.p,e.p),o.uniforms.sunC.value.subVectors(le.proxima.p,e.p)),c?.(),u?.(zo.value)}}let Wi;function aS(){if(Wi)return Wi;const i=Jo(412),e=Float32Array.from({length:2048},()=>.09+.82*i()),t=new Uint8Array(256*256);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=5,a=5;for(let o=(n>>3)-1;o<=(n>>3)+1;o++)for(let l=(s>>3)-1;l<=(s>>3)+1;l++){const c=((o&31)*32+(l&31))*2,u=(l+e[c]-s/8)**2+(o+e[c+1]-n/8)**2;a=Math.min(a,Math.max(r,u)),r=Math.min(r,u)}t[n*256+s]=255*Math.min(1,(Math.sqrt(a)-Math.sqrt(r))*2.8)}return Wi=new Fr(t,256,256,Vo),Wi.generateMipmaps=!0,Wi.wrapS=Wi.wrapT=xi,Wi.minFilter=Ci,Wi.magFilter=_n,Wi.needsUpdate=!0,Wi}function oS(i,e,t){const n=e.id==="sun",s={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;js(i,s,6.8,1);const r=js(i,16768940,19,.59),a=n?ci("sun-detail.jpg"):ts("sun");n&&(a.anisotropy=1,a.wrapT=xa,i.userData.maps=[a]);const o=Array.from({length:11},()=>new Pt),l=Ct(i,Ua,rs({spots:{value:o},cells:{value:n?aS():null},closeUp:{value:0},pic:{value:a},tint:{value:new We(s)},solar:{value:n}},`
    uniform sampler2D pic;
    ${bg}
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
    }`));if(!n){const h=Ct(i,ka,rs({tint:{value:new We(s)}},`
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
      }`,An));i.userData.tick=f=>{l.rotation.y=f*.024;const d=i.position.length()/Math.max(1e-6,i.scale.x);r.visible=e.d>38*e.r,h.visible=d<48,h.visible&&(h.lookAt(0,0,0),h.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(d*d)))))};return}const c=Ct(i,ka,rs({pic:{value:ts("sun")}},`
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
    }`,An)),u=jM(i,zo);i.userData.tick=h=>{for(let x=0;x<o.length;x++){const M=h*(.041+.025*(.37*x%1))+x*.287,p=Math.floor(M),m=x*5+p;o[x].set(x?(.15+x*.141+p*.381)%1:.25+.003*Math.sin(m),x?.49+.131*Math.sin(m):.503+.001*Math.cos(m),m,M-p)}const f=i.position.length()/i.scale.x,d=f<19;r.visible=!d,l.material.uniforms.closeUp.value=1-Me.smoothstep(f,1.05,1.7),l.rotation.y=.14*Math.sin(Pn.time*.026)+Pn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(f*f)))),u.material.uniforms.samples.value=t.loops[f<1.65?0:1],u.visible=d,u.rotation.y=l.rotation.y}}function lS(i){const e={value:1},t=Ct(i,Ua,rs({paths:{value:OM()},noise:{value:ts("sun")},sky:{value:ts("stars_milky_way")},origin:{value:i.position},unit:e},BM,{transparent:!0,side:$t,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,i.userData.tick=()=>{e.value=i.scale.x;const n=Math.min(12.1*e.value,3200);t.scale.setScalar(n/e.value),t.position.copy(i.position).multiplyScalar((n/(12.1*e.value)-1)/e.value)}}function cS(i){const e=new Ut,t=$(),n={value:0},s=Jo(97241),r=new Lt;i.add(e);function a(){for(const[o,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:ci(o+".jpg")},eye:{value:t},fade:n,tilt:{value:o==="m31"}},u=new Rn({...An,side:$t,uniforms:c,vertexShader:`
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
        }`}),h=new ti(ka,u,128);h.frustumCulled=!1;for(let f=0;f<h.count;f++){const d=f<25?320:f<65?880:2400,x=(f<25?.055:f<65?.027:.014)*(.5+s()*.75);r.position.set(s()*d,s()*d,s()*d),r.rotation.z=s()*6.28,r.scale.set(x,x*l*(.38+.62*s()),d),r.updateMatrix(),h.setMatrixAt(f,r.matrix),h.setColorAt(f,new We().setHSL(s()<.52?.55+.16*s():.04+.08*s(),.51,.74))}e.add(h)}}return o=>{const l=le.sun,c=Math.log1p(l.d/2e9),u=Me.smoothstep(c,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||a(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),n.value=u*(.59+.14*o))}}function vg(i,e,t,n){const s=Math.min(1350,e.length/3),r=new k0().copy(ka);r.instanceCount=s;const a=(l,c,u)=>r.setAttribute(l,new Lo(new Float32Array(c),u));a("center",e.slice(0,s*3),3),a("tint",t.slice(0,s*3),3),a("radius",Array.from({length:s},()=>24e-5+.001*n()**6),1);const o=Ct(i,r,new Rn({...An,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return o.frustumCulled=!1,o}function uS(i,e,t,n,s){const r=e.id==="m31",a=new Ut;a.rotation.copy(Yc[e.id]),i.add(a);const o=Ct(a,new yn(1.38,36,22),new Rn({transparent:!0,depthWrite:!1,side:$t,defines:{STEPS:s.galaxySteps},uniforms:{survey:{value:t},blue:{value:r}},vertexShader:`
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
      }`,blending:cd,blendSrc:ud,blendDst:wo}));o.renderOrder=-2;const l=[],c=[],u=new We;for(let x=0;x<56e3;x++){const M=n()<(r?.13:.39),p=n()*Math.PI*2,m=n()+n()+n()-1.5,b=M?n()**1.6*(r?.29:.54):r?(n()<.63?.59:.85)+m*.118-.035*Math.sin(2*p+m+7.7):.24+n()*.73,g=(n()+n()+n()-1.5)*(M?.045+.69*b:r?.048:.027);l.push(Math.cos(p)*b,Math.sin(p)*b,g),u.setHex(M||!r?n()<.35?16764050:16774122:n()<.13?16169983:n()<.46?11919103:4750846),c.push(...u.multiplyScalar(.14+.85*n()**4))}const h=as(a,l,c,3.1),f=ed(a,l,c,11250,16,s),d=vg(a,l,c,n);i.userData.tick=()=>{const x=i.position.length()/i.scale.x,M=1-Me.smoothstep(x,.56,2.9),p=Me.smoothstep(1/x,.035,.36);h.material.opacity=(r?.43:.17)*p+.98*M,f.material.opacity=(r?.11:.028)*p+.125*M,f.material.size=15+36*M,d.visible=M>.01,d.material.uniforms.gain.value=M}}function hS(i,e,t){const n=Jo(369),s=[],r=[];if(e.id==="milky"){for(let x=0;x<54e3;x++){const M=n()**.84,p=x%4*Math.PI/2+(M-.52)*5.6+(n()+n()-1)*(.57+.22/M)+.085*Math.sin(48*M+x%4),m=(n()+n()-1)*(.046+.2*Math.exp(-12*M));s.push(M*Math.cos(p),M*Math.sin(p),m);const b=new We(M<.21?16768933:n()<.09?16742297:n()<.33?13626111:7970810);r.push(...b.multiplyScalar(.35+n()*.8))}as(i,s,r,3.3),ed(i,s,r,21e3,17,t).material.opacity=.085,js(i,16766626,.79,1.45),js(i,16772520,.24,1.3);const u=js(i,16757061,.092,2);u.position.x=.52;const h=Ct(i,new dn(.026,.0024,6,36),new Mt({color:16760131}));h.position.x=.52;const f=on(512,88,x=>{x.fillStyle="#ffdc88",x.font="bold 54px system-ui",x.textAlign="center",x.fillText(ze("太阳 · 猎户臂"),256,64,478)}),d=new Dd(new uu({map:f,transparent:!0,depthWrite:!1}));i.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const x=le.sun.d/qt,M=Math.max(i.userData.approach||0,Me.smoothstep(Math.log10(1+x),1.1,4.63));u.visible=h.visible=M>.34,d.visible=M>.52&&!i.userData.quiet;for(const p of i.children)p.isPoints&&(p.material.opacity=(p.material.size>5?.19:1.7)*M);for(const p of i.children)p.isSprite&&p!==d&&p!==u&&(p.visible=M>.12)};return}const a=ci(e.id+".jpg");if(Yc[e.id])return uS(i,e,a,n,t);const o=Ct(i,ka,rs({mixPhoto:{value:1},pic:{value:a}},`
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
    }`,{...An,side:Kt})),l={heic0506a:.694,heic0602a:.782}[e.id];o.scale.set(1.32,1.32*l,1);const c=()=>{const u=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});u.canvas.width=u.canvas.height=256,u.drawImage(a.image,0,0,256,256);const h=u.getImageData(0,0,256,256).data;for(let p=0;p<196e3;p++){const m=n(),b=n(),g=4*((m*256|0)+(b*256|0)*256),v=Math.hypot(m-.5,b-.5);v>.47||n()<Math.max(0,(v-.3)*5.9)||h[g+1]<n()*265+15||(s.push((m-.5)*2.64,(.5-b)*2.64*l,(n()+n()-1)*.14),r.push(h[g]/255,h[g+1]/255,h[g+2]/220))}const f=as(i,s,r,3.2),d=ed(i,s,r,18e3,20,t),x=as(i,s.slice(0,4200),r.slice(0,4200),7),M=vg(i,s,r,n);i.userData.tick=()=>{const p=1-Me.smoothstep(i.position.length()/i.scale.x,.82,2.21);o.material.uniforms.mixPhoto.value=1-p,o.visible=p<1,f.material.opacity=.68+p*1.7,d.material.opacity=.045+.23*p,d.material.size=18+65*p,x.material.opacity=p*1.65,M.visible=p>.01,M.material.uniforms.gain.value=p}};a.image?c():a.onUpdate=()=>{a.onUpdate=null,c()}}function dS(i){const e={value:0},t={value:0},n=Ct(i,Ua,rs({amount:e,exterior:t},`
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
    }`,{...An,side:Kt}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),s=>{const r=le.tri.obj?.userData.start;n.visible=r!=null&&s>r+.85,t.value=Me.smoothstep(le.tris.d/le.tris.r,1.1,1.7),n.visible&&(e.value=Math.min(1,(s-r-.85)/5.8))}}function fS(i){const e=Jo(417),t=new Ui(.18,1,.18),n=new ti(t,new Nt({color:1055272,metalness:.72,roughness:.32}),220),s=new Lt,r=[],a=[];for(let O=0;O<220;O++){const k=O/220*Math.PI*2+(e()-.5)*.08,G=2.35+e()**1.3*3.4,te=Math.cos(k)*G,V=Math.sin(k)*G,Y=Math.sin(k*5+1.2)*.5+.5,ue=.32+e()**2.1*(.85+Y*1.35),B=.45+e()*.9;if(s.position.set(te,ue*.5-.62,V),s.rotation.set(0,-k,0),s.scale.set(B,ue,B*.72),s.updateMatrix(),n.setMatrixAt(O,s.matrix),e()<.55){const J=ue-.62;r.push(te,J+.02,V),a.push(e()<.28?1:.45,e()<.28?.72:.88,e()<.28?.38:1)}}i.add(n),as(i,r,a,3.6),js(i,1917560,3.6,.24).position.set(0,-.15,-1.6);const l=new Nt({color:923684,metalness:.78,roughness:.22}),c=new Nt({color:2834002,metalness:.7,roughness:.28}),u=new Mt({color:7923967}),h=new Mt({color:16763512}),f=new Mt({...An,color:14218495,opacity:.32}),d=Ct(i,new Xt(1.62,1.88,.14,64),l);d.position.y=-.54;const x=Ct(i,new Xt(1.18,1.28,.06,64),c);x.position.y=-.45;for(const O of[-Math.PI*.5,Math.PI*.15,Math.PI*.85]){const k=Ct(i,new dn(1.38,.026,8,36,Math.PI*.36),c);k.rotation.set(0,-O,.18),k.position.set(Math.cos(O)*.72,-.46,Math.sin(O)*.72);const G=Ct(i,new dn(1.35,.006,6,36,Math.PI*.34),u);G.rotation.copy(k.rotation),G.position.copy(k.position)}const M=new Mt({color:5039359,transparent:!0,opacity:.86}),p=new Mt({...An,color:11043583,opacity:.55,side:Kt}),m=new Mt({...An,color:6088959,opacity:.62,side:Kt});for(const O of[-Math.PI*5/6,-Math.PI/2,-Math.PI/6,Math.PI/6,Math.PI*5/6]){const k=Math.cos(O)*1.76,G=Math.sin(O)*1.76;Ct(i,new Xt(.11,.135,.14,16),l).position.set(k,-.42,G),Ct(i,new Xt(.11,.11,.1,16),l).position.set(k,.12,G),Ct(i,new Xt(.082,.082,.46,16),M).position.set(k,-.14,G);for(let B=0;B<4;B++){const J=Ct(i,new dn(.094,.013,6,24),c);J.rotation.x=Math.PI/2,J.position.set(k,-.3+B*.11,G)}const ue=Ct(i,new Ui(.11,.04,.95),c);ue.position.set(Math.cos(O)*1.38,-.44,Math.sin(O)*1.38),ue.rotation.y=-O+Math.PI/2}for(let O=0;O<7;O++){const k=Ct(i,new dn(.28+.185*O,.0028,6,96),O%3===0?h:u);k.rotation.x=Math.PI/2,k.position.y=-.418}const b=[],g=[[-.92,.28,1.76,8189439],[-.48,-.68,1.86,11047679],[0,-.86,1.98,8189439],[.48,-.68,1.86,16763764],[.92,.28,1.76,9629951]];for(const[O,[k,G,te,V]]of g.entries()){const Y=T2(V,O);Y.position.set(k,-.46,G),Y.scale.setScalar(te),i.add(Y),b.push(Y)}const v=Ct(i,new Xt(.24,.38,.22,24),l);v.position.y=-.34;const y=Ct(i,new dn(.245,.012,8,48),h);y.rotation.x=Math.PI/2,y.position.y=-.23;const w=Ct(i,new Xt(.032,.11,3.2,32,1,!0),f);w.position.y=1.28;const E=Ct(i,new Xt(.012,.038,3.6,24,1,!0),new Mt({...An,color:15268863,opacity:.72}));E.position.y=1.48;const C=[];for(let O=0;O<5;O++){const k=.32+O*.19,G=Ct(i,new ki(k,k+.018,64),O%2?p:m);G.rotation.x=Math.PI/2,G.position.y=.12+O*.34,C.push(G)}const _=new Ut;i.add(_),_.position.set(0,.26,.22);const S=[];for(let O=0;O<4;O++){const k=Ct(_,new dn(.16+O*.036,.0032,6,72),O%2?u:h);k.rotation.set(O*1.12,.7+O*.62,0),Ct(k,new yn(.012,10,8),h).position.x=.16+O*.036,S.push(k)}const T=Ct(i,new Ar(.065,2),new Mt({color:15924223}));T.position.copy(_.position),js(T,10217727,.75,1.35);const R=Ct(T,new Ar(.112,1),new Mt({...An,color:16764794,wireframe:!0})),D=[],N=[];for(let O=0;O<72;O++){const k=O*2.4;for(let G=0;G<32;G++)for(const te of[G,G+1]){const V=te/32,Y=.012+V*V*(1.25+Math.sin(k*2)*.55);D.push(Y*Math.cos(k+V*1.6),V*5.2,Y*Math.sin(k+V*1.6)),N.push(.65+.35*V,.88,1)}}const P=new It;P.setAttribute("position",new ht(D,3)),P.setAttribute("color",new ht(N,3));const I=new Wo(P,new er({...An,vertexColors:!0}));i.add(I),I.position.set(0,.26,.22),i.userData.tick=O=>{const k=O-(i.userData.start??1/0),G=Me.smoothstep(k,0,2.2);b.forEach((V,Y)=>{const ue=Math.atan2(-V.position.x,-V.position.z);V.rotation.y=ue+.02*Math.sin(O*.38+Y),V.userData.animate(O,G)}),C.forEach((V,Y)=>{V.rotation.z=O*(Y%2?.45:-.38)+Y,V.position.y=.12+Y*.34+Math.sin(O*1.2+Y)*.035+G*.45,V.scale.setScalar(1+.12*Math.sin(O*1.6+Y)+G*.35)});const te=1+G*3.2;S.forEach((V,Y)=>{V.rotation.x+=.008*(Y+1)*te,V.rotation.y+=.01*(Y%2?1:-1)*te}),_.scale.setScalar(1+Math.sin(G*Math.PI)*.85-G*.82),T.rotation.y=O*.7,R.rotation.set(O*1.2,O*.8,0),T.position.y=.26+2.6*G*G,T.scale.setScalar(1-G*.975),w.material.opacity=.28+.48*Math.sin(G*Math.PI),E.material.opacity=.55+.4*Math.sin(O*3.2),I.visible=G>0,I.scale.setScalar(.02+.98*G),I.rotation.y=O*.55,I.material.opacity=(.18+.72*Math.sin(G*Math.PI))*G}}function pS(i){const e=["alpha","beta","proxima"].map((n,s)=>{const r=le[n].trail.points.length+1,a=new It,o=new We([16768141,16750675,16731447][s]),l=new vn(new Float32Array(3*r),3).setUsage(Js),c=[];for(let h=0;h<r;h++)c.push(...o.clone().multiplyScalar((1-h/r)**1.5));a.setAttribute("color",new ht(c,3)),a.setAttribute("position",l);const u=new Ba(a,new er({...An,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,i.add(u),{star:le[n],line:u,vertices:l}}),t=$();return()=>{const n=le.tris.d<2e6;for(const{star:s,line:r,vertices:a}of e){if(r.visible=n,!n)continue;const{points:o,next:l,count:c}=s.trail;for(let u=0;u<=c;u++)t.copy(s.delta),u&&t.sub(s.p).add(o[(l-u+o.length)%o.length]),t.setLength(1250+14*Math.log1p(t.length())),a.setXYZ(u,t.x,t.y,t.z);a.needsUpdate=!0,r.geometry.setDrawRange(0,c+1)}}}function mS(i,e,t,n=i){mg=t.anisotropy;const s=eS(i),r=cS(i),a=pS(i),o=new Ia(16773852,3.45);o.position.set(-4,6,4);const l=new Ia(8960767,2);l.position.set(3,-4,-1),i.add(new Xd(13492223,6257579,1.17),o,l,e);const c=S2(),u=$();n.add(c);const h=y2();Vl(h,t.environment,.3);const f=$(),d=new tn;let x=0;e.add(h),h.scale.setScalar(.39);const M=[-1,1].map(V=>{const Y=js(h,4574975,.5,1);return Y.position.set(V*.3,-.34,.26),Y}),p=new It,m=new Float32Array(1080);p.setAttribute("position",new vn(m,3).setUsage(Js));const b=new Wo(p,new er({...An,color:10079999,opacity:.4}));b.frustumCulled=!1,i.add(b);const g=$(0,0,-1),v=new Ut;i.add(v);const y=sS(v),w=y.clone();y.geometry=new ki(.954,1.046,128),i.add(w);let E=0,C=0,_=null;const S=$(),T=$(),R=KM(i,as,ts("moon"));function D(V){const Y=new Ut;if(V.id==="station"){const ue=_2(),B=E2();Vl(ue,t.environment),ue.quaternion.copy(Da),B.quaternion.setFromRotationMatrix(new mt().lookAt($(0,0,1).applyQuaternion(Da),$(),$(0,1,0))),Y.add(ue,B),Y.userData.tick=J=>{B.visible=V.d<.11,ue.userData.tick(J),B.visible&&B.userData.tick(J)}}else if(V.id==="voyager"){const ue=M2(ci("record.jpg"));Vl(ue,t.environment),Y.add(ue),Y.userData.tick=B=>ue.userData.tick?.(B),Y.userData.ping=B=>{ue.userData.pingAt=B}}else V.id==="tri"?(fS(Y),Vl(Y,t.environment,1.35)):V.id==="hole"?lS(Y):V.id==="horizon"?Y.name="Observable horizon":V.id==="belt"?Y.name="Main belt waypoint":V.section===4?hS(Y,V,t):V.kind==="恒星"?oS(Y,V,t):rS(Y,V,t);V.section<3&&(Y.userData.kmPerUnit=Zh(Y)),V.obj=Y,i.add(Y)}const N=new Map;let P=!1;function I(V,Y){let{d:ue,r:B,id:J}=V;const q=E>0&&(No.includes(J)||J==="moon"||J==="sun"),Z=_?.presentation&&_.target===le.tris&&(J==="alpha"||J==="beta"||J==="proxima"),he=Z||_?.target===V||!(E>.02&&!q&&V.section<3)&&!(J==="milky"&&le.sun.d<qt*12)&&(q||(B/ue>.0012||V.kind==="恒星"&&B/ue>14e-5)&&!(J==="milky"&&ue<B*.06));if(V.section===4&&J!=="hole"&&B/ue<.074&&_?.target!==V||!he){V.obj&&(V.obj.visible=!1);return}V.obj||D(V);const me=V.obj;if(me.visible=!0,B/ue>.06&&Zp(me.userData.maps),me.userData.maps)for(const Ze of me.userData.maps)N.set(Ze,Y);const Se=Math.min(1e3,(1250+14*Math.log1p(ue))/Math.max(ue,B));me.position.copy(V.delta).multiplyScalar(Se);const tt=V.section<3?Hl(V):1;if(me.scale.setScalar(Se*(J==="station"||J==="voyager"?.001:B*tt)),J==="moon"&&me.scale.multiplyScalar(1+.7*C),q){const Ze={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[J];me.scale.lerp(S.setScalar(Ze*v.scale.x),E),J==="moon"?(T.subVectors(V.p,le.earth.p),T.y=0,T.setLength(Qp*v.scale.x).addScaledVector(y.position,v.scale.x).add(v.position)):T.copy(V.delta).multiplyScalar(v.scale.x/kn),me.position.lerp(T,E)}if(Z){const Ze=Me.smoothstep(_.p,.14,1),z=T.subVectors(V.p,le.tris.p);z.sub(_.end);const st=1250+14*Math.log1p(z.length());me.position.copy(z).setLength(st),me.scale.setScalar(st*B*Ze/z.length()),me.visible=Ze>0}else if(_?.target===V&&_.presentation){const{direction:Ze,start:z,end:st}=_.presentation,De=Me.smoothstep(_.p,0,1),Ue=Me.lerp(z,st,De*(.26+.74*De)),ve=Math.min(ue,Math.max(B,B/Ue)),Je=Math.min(1e3*ve,1250+14*Math.log1p(ve));me.position.copy(Ze).multiplyScalar(Je),me.scale.setScalar(Je*Ue*(J==="station"||J==="voyager"?.001/B:1))}else if(_?.target===V&&_.disc){const Ze=_.disc,z=Me.smoothstep(_.p,0,1),st=Math.log(Ze.initial/ue)/Ze.logDistance,De=Number.isFinite(st)&&Math.abs(Ze.logDistance)>.2?Me.clamp(st,0,1):z;Ze.last=Math.max(Ze.last,.72*De+.28*z),me.scale.setScalar(me.position.length()*Ze.start*Math.exp(Ze.logAngle*Ze.last))}if(_?.target===V&&_.sight&&!_.presentation&&!E){const Ze=me.position.length();me.position.copy(_.sight).multiplyScalar(Ze)}Z&&!me.visible||(me.userData.kmPerUnit&&(me.userData.kmPerUnit.value=ue/Math.max(1e-9,me.position.length()),V.angularRadius=me.scale.x*(J==="station"?B*1e3:1)/me.position.length()),me.userData.approach=_?.target===V&&_.presentation?Me.smoothstep(_.p,.08,.46):0,me.userData.quiet=P,me.userData.tick?.(Y))}let O=0,k;function G(V,Y,ue){if(ue){if(ue.diagram=E,ue.moonBoost=C,!ue.dock&&Y!=="system"&&V.id!=="belt"&&V.id!=="horizon"&&V.d>ue.end.length()*5){const B=q=>$().subVectors(q.p,V.p).sub(ue.end).length(),J=V.r*Hl(V,B)/ue.end.length();ue.presentation={direction:ue.sight||ue.end.clone().normalize().negate(),start:Math.min(J,V.r/V.d),end:J}}if(V.section<3&&(No.includes(V.id)||V.id==="moon"||V.id==="sun")&&Y!=="system"){const B=Z=>$().subVectors(Z.p,V.p).sub(ue.end).length(),J=V.obj?.visible&&V.angularRadius||Hl(V)*V.r/V.d,q=Hl(V,B)*V.r/ue.end.length();ue.disc={initial:V.d,start:J,logAngle:Math.log(q/J),logDistance:Math.log(V.d/ue.end.length()),last:0}}}if(k&&(k.userData.focus=null),V.obj||D(V),k=V.obj,V.id==="moon"||V.id==="earth"){const B=ue&&(ue.landing||!Y&&!ue.guided);k.userData.approachFrom=B?{rotation:V.obj.children[0].quaternion.clone(),path:ue}:null}k.userData.holdFocus=ue?.guided||!!Y,k.userData.focus=Kc[Y]??{jupiter:Kc.storm,mars:[.284,.45]}[V.id]??(!Y&&!ue?.guided?{moon:[.5,.54],earth:[.89,.73]}[V.id]:null),Zp(V.obj.userData.maps)}function te(V,Y,ue,B,J){c.visible=!e.userData.hideBody&&!V.menu&&(V.active||!e.userData.suit),c.visible&&c.userData.pose(V.active?V.head:e.position,V.active?V.look:e.getWorldDirection(u),V.active?Y:null,ue,V.active?V.suitRotation:null,B,J)}return{draw:I,prepare:G,pose:te,update(V,Y,ue,B,J,q,Z,he=0,me=null){_=me,P=Y.active&&Y.source==="controller";const Se=me?f.set(0,0,-1).applyQuaternion(Y.active?Y.suitRotation:e.quaternion):Z;if(te(Y,ue,J,B,Se),b.visible=q>.012,b.visible){O=(O+B*(.14+q*1.46))%1,b.quaternion.setFromUnitVectors(g,me?.sight||Z),b.material.opacity=q*(Y.active?.37:.68);for(let de=0;de<180;de++){const Ye=de*2.4,pt=(de*.61803+O)%1,Et=1.4+de*.3781%1*4.5;for(let U=0;U<2;U++){const A=de*6+U*3;m[A]=Math.cos(Ye)*Et,m[A+1]=Math.sin(Ye)*Et,m[A+2]=pt*19-15+U*(.04+q*1.85)}}p.attributes.position.needsUpdate=!0}for(const[de,Ye]of N)V-Ye>t.keep&&(de.dispose(),N.delete(de));zo.value=V;const tt=le.sun.d/kn;a(),r(q),s.visible=!0;const Ze=le.sun.d>qt*9e4;if(s.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Me.smoothstep(le.sun.d/qt,1e3,38e3)),s.userData.far!==Ze){s.userData.far=Ze,s.children[0].visible=!Ze;for(const de of s.children.slice(1))de.isPoints?de.material.opacity=Ze?.32:1:de.visible=!Ze}let st=Me.smoothstep(Math.abs(le.sun.delta.y)/kn,.65,3.4)*(1-Me.smoothstep(tt,16,38));if(st>0)for(const de of an)(de.section===2||de.section===1)&&(st*=Me.smoothstep(de.d/de.r,12,85));const De=le.earth,Ue=le.moon.orbit.offset,ve=Me.smoothstep(De.d,52e3,82e3)*(1-Me.smoothstep(De.d,25e4,42e4))*Me.smoothstep(Math.abs(De.delta.y),34e3,76e3);if(_){const de=Me.smootherstep(_.p,0,1);E=_.diagram*(1-de)+(_.detail==="system"?de:0),C=_.moonBoost*(1-de)+(_.detail==="earthMoon"?de:0)}else E=B>0?Me.damp(E,st,4.5,B):st,C=B>0?Me.damp(C,ve,4.5,B):ve;if(w.visible=C>.01,w.visible){const de=(1250+14*Math.log1p(De.d))/De.d;w.position.copy(De.delta),w.position.y+=Ue.y,w.position.multiplyScalar(de),w.scale.setScalar(Math.hypot(Ue.x,Ue.z)*de)}R(E,he),v.visible=E>.01,v.visible&&(v.scale.setScalar(1260/Math.max(tt,3)),y.position.subVectors(le.earth.p,le.sun.p).divideScalar(kn),y.position.y+=le.moon.orbit.offset.y/kn,y.scale.setScalar(Qp),v.position.copy(le.sun.delta).multiplyScalar(v.scale.x/kn));const Je=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(V*1.4),-3.6),h.scale.setScalar(.39*Je*(_?.landing?1-Me.smoothstep(_.p,.28,.56):1)),h.visible=!Y.active&&e.userData.suit&&!e.userData.cabin&&!_?.landing?.transfer,h.visible){x=Me.damp(x,J,6,B),f.copy(Se).applyQuaternion(d.copy(e.quaternion).invert());const de=J*f.x;h.rotation.x=Me.damp(h.rotation.x,-.35-x*.46+J*f.y*.49,6,B),h.rotation.y=Me.damp(h.rotation.y,.6-.9*de,6,B),h.rotation.z=Me.damp(h.rotation.z,-.32-.38*de+.045*Math.sin(V*.97),6,B),M.forEach(Ye=>{Ye.scale.set(.38,.52+x*.82,1),Ye.material.opacity=.72+x*.95})}}}}const $p={earth:"preview/earth_daymap.webp",moon:"preview/moon.webp",jupiter:"preview/jupiter.webp",sun:"preview/sun.webp",mercury:"2k_mercury.jpg",venus:"2k_venus_atmosphere.jpg",mars:"2k_mars.jpg",saturn:"2k_saturn.jpg",uranus:"2k_uranus.jpg",neptune:"2k_neptune.jpg",io:"io.webp",europa:"europa.webp",ganymede:"ganymede.webp",callisto:"callisto.webp",titan:"titan.webp",ceres:"ceres.webp",pluto:"pluto.webp"},xs=192,Ah=new Map;function gS(i,e){const s=document.createElement("canvas");s.width=256,s.height=128;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0,256,128);const a=r.getImageData(0,0,256,128).data,o=document.createElement("canvas");o.width=o.height=xs;const l=o.getContext("2d"),c=l.createImageData(xs,xs),u=xs/2-1;for(let h=0;h<xs;h++)for(let f=0;f<xs;f++){const d=(f+.5-xs/2)/u,x=(xs/2-h-.5)/u,M=d*d+x*x;if(M>1.02)continue;const p=Math.sqrt(Math.max(0,1-M)),m=Math.floor((.5+Math.atan2(d,p)/(2*Math.PI))*256)%256,b=Math.min(127,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,x)))/Math.PI)*128)),g=e?.12+1.1*Math.max(0,-.55*d+.5*x+.67*p):.55+.5*p,v=(b*256+m)*4,y=(h*xs+f)*4;for(let w=0;w<3;w++)c.data[y+w]=a[v+w]*g;c.data[y+3]=255*Math.min(1,Math.max(0,(1.02-M)/.04))}return l.putImageData(c,0,0),o}function xg(i,e){if(!$p[i])return null;const t=Ah.get(i);if(t)return t.canvas?e?.(t.canvas):e&&t.waiting.push(e),t.canvas;const n={canvas:null,waiting:e?[e]:[]};Ah.set(i,n);const s=new Image;return s.onload=()=>{n.canvas=gS(s,i!=="sun");for(const r of n.waiting)r(n.canvas);n.waiting=[]},s.onerror=()=>Ah.delete(i),s.src="./maps/"+$p[i],null}const bS=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>i+"-"+t));function vS(){const i=new Ut,e=new yn(1,10,8),t=new Nt({roughness:.68}),n=[0,1].map(()=>{const d=new ti(e,t,32);return d.frustumCulled=!1,d.userData.wrist=new F,d.userData.toward=new F,d.instanceMatrix.setUsage(Js),i.add(d),d}),s=new We,r=new Lt,a=new F(0,1,0),o=new F,l=o.clone(),c=o.clone(),u=o.clone(),h=o.clone();function f(d,x,M,p,m){for(const g of n)g.visible=!1;for(const g of p||M){let E=function(C,_,S,T){r.scale.set(_,S,T),r.updateMatrix(),y.setMatrixAt(w,r.matrix),y.setColorAt(w++,s.setHex(C))};var b=E;const v=p?g.s:g;if(!p&&!v.hand)continue;const y=n[v.handedness==="left"?0:1];let w=0;if(v.hand){const C=T=>{const R=v.hand.get(T);return R&&d.getJointPose(R,x)?.transform.position},_=C("wrist"),S=C("middle-finger-phalanx-proximal");if(!_||!S)continue;u.copy(_),h.subVectors(S,u).normalize();for(const T of bS){o.copy(u);for(let R=0;R<T.length;R++){const D=C(T[R]);if(!D)break;l.copy(D);const N=R<2?.019:.0115;r.position.lerpVectors(o,l,.5),r.quaternion.setFromUnitVectors(a,c.subVectors(l,o).normalize()),E(R===T.length-1?6385798:14936559,N,o.distanceTo(l)*.5+.009,N),o.copy(l)}}}else{const C=v.gripSpace&&d.getPose(v.gripSpace,x)?.transform;if(!C)continue;r.position.copy(C.position),r.quaternion.copy(C.orientation),E(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(r.quaternion),u.copy(r.position).addScaledVector(h,-.066);const _=v.handedness==="left"?-1:1;for(let S=0;S<4;S++)r.position.set(.009*_,.045-S*.027,-.039+.004*S).applyQuaternion(r.quaternion).add(C.position),E(15134453,.041,.014,.025);r.position.set(-.036*_,.034,-.011).applyQuaternion(r.quaternion).add(C.position),E(13029853,.023,.032,.044)}m&&u.distanceToSquared(m)<.2**2||(r.quaternion.setFromUnitVectors(a,h),r.position.copy(u).addScaledVector(h,.019),E(15265268,.047,.048,.047),r.position.copy(u),E(6583948,.052,.021,.052),y.userData.wrist.copy(u),y.userData.toward.copy(h),y.count=w,y.visible=!0,y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0)}}return{group:i,draw:f}}const Gl=new F,ca=new F,Rh=new tn;function td(i,e,t,n=0){if(Rh.copy(i.quaternion).invert(),ca.subVectors(e,i.position).applyQuaternion(Rh),Gl.copy(t).applyQuaternion(Rh),Gl.z>=-.001||ca.z<=0)return 1/0;const s=-ca.z/Gl.z;return ca.addScaledVector(Gl,s),Math.abs(ca.x)<=i.scale.x/2+n&&Math.abs(ca.y)<=i.scale.y/2+n?s:1/0}function xS(i,e,t){const n=Object.entries(Kc).map(([v,[y,w]])=>{const E=(w-.5)*Math.PI,C=y*2*Math.PI,_=$(-Math.cos(C)*Math.cos(E),Math.sin(E),Math.sin(C)*Math.cos(E));return{key:v,body:Li[v][1],title:ze(Li[v][0]),normal:_}});n.push({key:"cabin",body:"station",title:ze(Li.cabin[0]),local:$(0,0,9.02)},{key:"record",body:"voyager",title:ze("近看唱片"),local:$(0,.05,1.119)},{key:"rings",body:"saturn",title:ze(Li.rings[0]),local:$(1.7,0,0)});const s=$(),r=$(),a=$(),o=$(),l=$(),c=$(0,1,0),u=$(),h=[],f=new Ut;i.add(f);const d=new xn(1,1),x={transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1},M=new Mt({...x,color:16766608}),p=new Ha(.14,16);function m(v){const y=on(512,122,_=>{_.fillStyle="#071625ef",_.strokeStyle="#ffd690",_.lineWidth=4,_.beginPath(),_.roundRect(3,3,506,116,38),_.fill(),_.stroke(),_.fillStyle="#fff4da",_.textBaseline="middle",_.font="600 54px system-ui",_.fillText(v.title,28,59,377),_.beginPath(),_.moveTo(430,79),_.lineTo(468,41),_.moveTo(436,41),_.lineTo(468,41),_.lineTo(468,73),_.stroke()}),w=new St(d,new Mt({...x,map:y}));w.name="site-"+v.key,w.scale.set(.49,.117,1);const E=new St(p,M);E.scale.set(.04,.04,1);const C=new Ba(new It().setFromPoints([$(),$()]),new er({...x,color:16767898,opacity:.78}));C.frustumCulled=!1,C.renderOrder=8001,E.renderOrder=8002,w.renderOrder=8003,f.add(C,E,w),Object.assign(v,{line:C,dot:E,name:w})}function b(v,y,w,E,C){if(!v.tag){const P=document.createElement("button");P.dataset.landmark=v.key;const I=document.createElement("span");I.textContent=v.title+"  ↗",P.append(I),P.onclick=()=>t(v.key),document.getElementById("markers").append(P),v.tag=P}const _=v.tag,S=innerWidth,T=innerHeight,R=E*Math.min(S*.15,158),D=Me.clamp(y+R,68,S-68),N=Me.clamp(Math.min(w-20,C.last-39),104,T-(S<690?288:188));N>C.last-35||(C.last=N,_.hidden=!1,_.style.transform="translate("+D+"px,"+N+"px) translate(-50%,-50%)",_.style.setProperty("--length",Math.hypot(y-D,w-N)+"px"),_.style.setProperty("--angle",Math.atan2(w-N,y-D)+"rad"))}function g(v,y){h.length=0;for(const _ of n)_.tag&&(_.tag.hidden=!0),_.name&&(_.name.visible=_.dot.visible=_.line.visible=!1);if(!v?.obj?.visible||v.d>7*v.r||v.d<v.r*1.38||!n.some(_=>_.body===v.id))return;const w=v.id==="saturn"?v.obj:v.obj.children[0];if(s.copy(v.obj.position).normalize(),y.active&&y.source==="controller"&&s.dot(y.rayDirection)<.76)return;r.crossVectors(s,c),r.lengthSq()<1e-6?r.set(1,0,0):r.normalize(),a.crossVectors(r,s),w.updateWorldMatrix(!0,!1),o.copy(y.active?y.head:e.position),w.worldToLocal(o),y.active||e.updateMatrixWorld();for(const _ of n)if(_.body===v.id){if(_.normal){if(o.dot(_.normal)<=1.01)continue}else if(_.key==="rings"){if(l.subVectors(_.local,o),u.copy(o).addScaledVector(l,Me.clamp(-o.dot(l)/l.lengthSq(),0,1)).lengthSq()<1)continue}else if(o.z<_.local.z||_.key==="record"&&v.d<.0025)continue;if(u.copy(_.normal||_.local).applyMatrix4(w.matrixWorld),y.active){if(u.sub(y.head).normalize(),u.dot(y.look)<.38||u.dot(s)<.15)continue;const S=2.5/u.dot(s);_.x=u.dot(r)*S,_.y=u.dot(a)*S,(!_.side||Math.abs(_.x)>.035)&&(_.side=_.x<0?-1:1)}else{if(l.subVectors(u,e.position),l.transformDirection(e.matrixWorldInverse).z>=0||(u.project(e),Math.abs(u.x)>.99||Math.abs(u.y)>.99||u.z>1))continue;_.x=(1+u.x)*innerWidth/2,_.y=(1-u.y)*innerHeight/2,(!_.side||Math.abs(u.x)>.03)&&(_.side=u.x<0?-1:1)}h.push(_)}h.sort((_,S)=>y.active?_.y-S.y:S.y-_.y);let E=1/0,C;for(const _ of[-1,1]){const S={last:1/0};let T=-1/0;for(const R of h){if(R.side!==_)continue;if(!y.active){b(R,R.x,R.y,_,S);continue}R.name||m(R);const{name:D,dot:N,line:P,x:I,y:O}=R;D.visible=N.visible=P.visible=!0,N.position.copy(y.head).addScaledVector(s,2.5).addScaledVector(r,I).addScaledVector(a,O),N.lookAt(y.head);const k=Math.max(T+.154,O+.053);T=k,D.position.copy(N.position).addScaledVector(r,_*.39).addScaledVector(a,k-O),D.lookAt(y.head);const G=P.geometry.attributes.position;if(G.setXYZ(0,...N.position),G.setXYZ(1,...D.position),G.needsUpdate=!0,D.material.color.setHex(16777215),!y.trackingLabel)continue;const te=Math.min(td(D,y.rayOrigin,y.rayDirection,.009),td(N,y.rayOrigin,y.rayDirection));te<E&&(E=te,C=R)}}return C&&(C.name.material.color.setHex(7798752),y.placeCursor(E)),C?.key}return g}function _S(i){const e=new i.Vector3,t=new i.Vector3,n=new i.Vector3,s=new i.Vector3,r=new i.Vector3;let a=null,o=null,l=-1/0,c=-1/0;function u(){a=o=null,l=c=-1/0}function h(f,d,x,M,p){let m=!1,b=!1,g=!1,v=!1;for(const w of M){if(!w.hand)continue;const E=te=>{const V=w.hand.get(te);return V&&d.getJointPose(V,x)?.transform.position},C=E("wrist"),_=E("index-finger-phalanx-proximal"),S=_||E("middle-finger-phalanx-proximal")||C,T=w.handedness==="left",R=(T?o:a)!=null;if(!S){T?v=!0:w.handedness==="right"&&(g=!0);continue}const D=Math.hypot(S.x-p.x,S.z-p.z),N=p.y-S.y,P=D>=.11&&N<=(D>.24?.6:.48)+(R?.06:0);if(T){b=P;continue}if(w.handedness!=="right")continue;const I=E("index-finger-phalanx-intermediate"),O=_||I,k=E("index-finger-tip")||E("index-finger-phalanx-distal");if(!k||!O){g=!0;continue}e.subVectors(k,O);const G=e.length();if(G>(_?.03:.015)&&G<.16){if(e.normalize(),_&&I){const te=r.subVectors(I,_).length(),V=s.subVectors(k,I).length();if(G/Math.max(1e-5,te+V)<(R?.8:.84))continue}else if(C&&s.subVectors(O,C).normalize().dot(e)<-.18&&Math.abs(e.y)<.55)continue;if(!P){const te=Math.max(D,C?Math.hypot(C.x-p.x,C.z-p.z):0);if(!(N<(R?-.05:-.1)&&e.y>.75)&&(N>.95||te<(R?.08:.11)||e.y>(R?-.35:-.48))||G<(_?.042:.022))continue}a==null||f-l>180||t.dot(e)<-.95?t.copy(e):t.lerp(e,1-Math.exp((l-f)/18)).normalize(),m=!0}}if(!m)return(!g||f-l>180)&&u(),null;if(l=f,a??=f,b?(o??=f,c=f):(!v||f-c>180)&&(o=null),f-a<160)return null;const y=i.MathUtils.smoothstep(Math.hypot(t.x,t.z),.18,.42);return n.set(t.x*y,t.y,t.z*y).normalize(),{direction:n,boost:b&&o!=null&&f-o>=180}}return{sample:h,reset:u,get pointing(){return a!=null}}}function _g(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function yS(){const i=new Map;let e=null;function t(){i.clear(),e=null}function n(s,r,a,o,l=null,c=null){const u=[];for(const d of i.keys())o.includes(d)||i.delete(d);for(const d of o){if(!_g(d))continue;const x=r.getPose(d.targetRaySpace,a)?.transform;if(!x){i.delete(d);continue}const M=d.gripSpace&&r.getPose(d.gripSpace,a)?.transform||x,{position:p,orientation:m}=M;let b=i.get(d);b||(b={p,q:m,last:-1/0},i.set(d,b));const g=Math.hypot(p.x-b.p.x,p.y-b.p.y,p.z-b.p.z),v=Math.abs(m.x*b.q.x+m.y*b.q.y+m.z*b.q.z+m.w*b.q.w),y=c&&p.y>c.y-.49&&Math.hypot(p.x-c.x,p.z-c.z)>.12,w=s-b.last<2800||d===e&&y,E=w?g>.008||v<.9998:g>.035||v<.996,C=d.gamepad?.buttons||[],_=d.gamepad?.axes||[],S=d===l||C.some(R=>R.pressed||R.value>.15),T=S||C.some(R=>R.touched)||_.some(R=>Math.abs(R)>.18);if((E||T)&&(b.last=s,b.p=p,b.q=m),w||E||T){const R=C[0]?.pressed||d===l?5:C[5]?.pressed?4:d===e?3:S?2:1;u.push({s:d,ray:x,buttons:C,axes:_,priority:R})}}let h=null;for(const d of u)(!h||d.priority>h.priority||d.priority===h.priority&&d.s===e)&&(h=d);const f=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:f}}return{sample:n,reset:t}}const MS=1e3,SS=.52,wS=.11,ES=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],TS=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function AS(i,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let n;try{n=ES.map(S=>{const T=e.hand.get(S);return T?i.getJointPose?.(T,t)?.transform.position:null})}catch{return null}if(!n.every(TS))return null;const[s,r,a,o,l,c]=n,u=a.x-o.x,h=a.y-o.y,f=a.z-o.z,d=r.x-s.x,x=r.y-s.y,M=r.z-s.z,p=Math.hypot(u,h,f),m=Math.hypot(d,x,M);if(p<.025||p>.16||m<.025||m>.19)return null;const b=h*M-f*x,g=f*d-u*M,v=u*x-h*d,y=Math.hypot(b,g,v);if(y<p*m*.42)return null;const w=e.handedness==="left"?-1:1,E={x:b/y*w,y:g/y*w,z:v/y*w},C=E.y,_=(S,T)=>{const R=S.x-T.x,D=S.y-T.y,N=S.z-T.z;return(R*d+D*x+N*M)/m>=m*.26};return{normal:E,normalY:C,openFingers:_(l,r)&&_(c,a),point:{x:(s.x+r.x)/2,y:(s.y+r.y)/2,z:(s.z+r.z)/2}}}function RS(){let i=null,e=null,t=0,n=null;const s=()=>{i=null,e=null,n=null,t=0};function r(a,o,l,c,u){let h=null,f=null,d=!1,x=!1;const M=u.position,p=u.matrix,m=-(p?.[8]??0),b=-(p?.[10]??1),g=Math.hypot(m,b);for(const y of c){const w=AS(o,y,l);if(!w)continue;d=!0;const{point:E,normal:C,normalY:_,openFingers:S}=w,T=E.x-M.x,R=E.z-M.z,D=E.y-M.y,N=Math.hypot(T,D,R)||1,P=(-T*C.x-D*C.y-R*C.z)/N,I=_>=SS||_>=.28&&P>=.55,O=g<.2||(T*m+R*b)/g>.06,k=S&&I&&D>=-.5&&D<=.35&&O&&Math.hypot(T,R)<1.15;if(y.handedness===n&&!k&&(n=null),!!k){if(y.handedness===n){x=!0;continue}(!h||y===i)&&(h=y,f=E)}}if(!h)return i=null,e=null,{tracked:d,held:x,progress:0,anchor:null,open:!1};(i!==h||!e||a<t||Math.hypot(f.x-e.x,f.y-e.y,f.z-e.z)>wS)&&(i=h,e=f,t=a);const v=Math.max(0,Math.min(1,(a-t)/MS));return v===1?(n=h.handedness,i=null,e=null,{tracked:d,progress:v,anchor:f,side:n,open:!0}):{tracked:d,progress:v,anchor:f,side:h.handedness,open:!1}}return{reset:s,sample:r}}function em(){let i=null,e=0,t=!1;return(n,s,r=!1)=>{(i!==n||s<e)&&(i=n,e=s,t=!1);const a=i==null?0:Math.min(1,(s-e)/1e3),o=i!=null&&!t&&(r||a===1);return o&&(t=!0),{progress:a,fire:o}}}function Jl(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function CS(i,e,t,n){const s=f=>{const d=e.hand.get(f);return d&&i.getJointPose(d,t)?.transform.position},r=s("thumb-tip"),a=s("index-finger-tip"),o=s("index-finger-metacarpal"),l=s("pinky-finger-metacarpal"),c=s("wrist"),u=s("middle-finger-phalanx-proximal"),h=c&&u?Jl(c,u):o&&l?Jl(o,l):0;return!!(r&&a&&h>.025&&Jl(r,a)/h<(n?.46:.28))}function PS(i,e,t,n){const s=p=>{const m=e.hand.get(p);return m&&i.getJointPose(m,t)?.transform.position},r=s("wrist"),a=s("middle-finger-phalanx-proximal"),o=s("index-finger-tip");if(!r||!a||!o)return!1;const l=Jl(r,a);if(l<.025)return!1;const c=(r.x+a.x)*.5,u=(r.y+a.y)*.5,h=(r.z+a.z)*.5,f=p=>Math.hypot(p.x-c,p.y-u,p.z-h);if(f(o)>=l*(n?.96:.76))return!1;const d=l*(n?1.05:.84);let x=0,M=0;for(const p of["middle-finger-tip","ring-finger-tip","pinky-finger-tip"]){const m=s(p);m&&(M++,f(m)<d&&x++)}return M>=2&&x>=Math.min(2,M)}const ji=i=>ze(i.split("|")[0]),qi=Math.PI*2,tm=i=>Math.abs(i)>.18?i:0;function LS(i,e,t,n,s){const[r,a,o]=s.colors,l=new i.Group,c=new i.PerspectiveCamera(60,1,.045,n.far);c.layers.mask=n.layers.mask,l.add(c),s.gloves&&l.add(s.gloves.group),l.renderOrder=1e4;const u=()=>new i.Vector3,h=u(),f=u(),d=u(),x=u(),M=u();let p;const m=new i.Quaternion,b=new i.Vector3(0,1,0),g=new i.Quaternion,v=u().set(1,0,0),y=s.aimLimit??0,w={position:h,orientation:new i.Quaternion},E={orientation:new i.Quaternion},C=u(),_=u(),S=u();function T(ae,oe,pe=1){if(ae.copy(oe.orientation),!y||!pe)return;_.set(0,0,-1).applyQuaternion(ae);const W=Math.hypot(_.x,_.z);if(W<1e-6)return;const xe=Math.atan2(_.y,W),ke=Math.min(Math.abs(xe),y,(Math.PI/2-Math.abs(xe))*.5);C.crossVectors(_,b).multiplyScalar(1/W),ae.premultiply(g.setFromAxisAngle(C,Math.sign(xe)*ke*pe))}let R=-1/0,D=!1,N=!1;const P=RS(),I=em(),O=em(),k=new Map,G=new Map,te=yS(),V=s.seal!==!1;let Y=null,ue=null;const B={head:u(),look:u(),suitRotation:new i.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new i.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:wt,draw:Ot,pulse(ae=.25,oe=30){B.source==="controller"&&ue?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(ae,oe)}};B.setFoveation=ae=>e.xr.setFoveation?.(ae),B.openMenu=()=>{p&&qe(p)};let J,q=!1,Z=0,he=!0,me=!1,Se=!1,tt=!1,Ze=!1,z=!1,st=-1,De=-1/0,Ue,ve,Je,de=null,Ye;const pt=document.createElement("button");pt.type="button",pt.className="pico-enter";const Et=ji("进入全空间|Enter VR");pt.textContent=Et,s.entryParent||(pt.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${a};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${o};background:${r};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),pt.title=ji("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),pt.setAttribute("aria-label",Et+" · "+pt.title),pt.onpointerdown=ae=>ae.stopPropagation(),pt.onclick=async ae=>{if(ae.stopPropagation(),q||J)return;q=!0,pt.textContent=ji("连接中…|Connecting…");let oe;try{if(oe=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),J=oe,J.supportedFrameRates?.includes(90)&&J.updateTargetFrameRate?.(90).then(()=>B.governor?.rate(J?.frameRate||90)).catch(()=>{}),Ue=e.xr.enabled,ve=e.autoClear,J.addEventListener("end",ye,{once:!0}),J.addEventListener("visibilitychange",Be),J.addEventListener("selectstart",Ie),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(s.quality?.scale??s.resolution??.72),await e.xr.setSession(J),B.setFoveation(s.quality?.foveation??.65),s.watch&&(B.governor??=s.watch(s.quality,{foveation:B.setFoveation,frameRate(pe){(J.frameRate||90)>pe&&J.supportedFrameRates?.includes(pe)&&J.updateTargetFrameRate?.(pe).then(()=>B.governor.rate(pe)).catch(()=>{})}}),B.governor.start(J.frameRate||72)),J!==oe)return;Je=e.xr.getReferenceSpace(),Je.addEventListener?.("reset",Be),he=!0,B.roomYaw=B.turn=B.pitch=0,Z=0,t.add(l),B.active=!0,pt.style.display="none",s.enter?.()}catch(pe){console.warn("PICO XR",pe),oe&&await oe.end().catch(()=>{}),pt.style.display="block",pt.textContent=ji("重试全空间|Retry VR")}finally{q=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(ae=>{ae&&(s.entryParent||document.body).append(pt)}).catch(()=>{});const U=_S(i),A=u(),K=u(),ne=u();let fe=null,ie=!1,je=!1;function we(ae,oe){if(!ae){fe=null;return}const pe=oe.getJointPose(ae.hand.get("middle-finger-phalanx-proximal")||ae.hand.get("wrist"),Je)?.transform.position;if(!pe){fe=null;return}if(K.subVectors(pe,h),ae!==fe){fe=ae,ie=!1,A.copy(K),ne.set(1,0,0).applyQuaternion(p.orientation).setY(0).normalize();return}K.sub(A);const W=K.dot(ne),xe=K.y,ke=Math.hypot(W,xe);if(!ie&&ke<=.012)return;const Jt=ie?1:1-.012/ke;A.add(K),ie=!0,B.turn-=i.MathUtils.clamp(W*3.2*Jt,-.085,.085),B.pitch=i.MathUtils.clamp(B.pitch+i.MathUtils.clamp(xe*2.6*Jt,-.07,.07),-1.48,1.48)}function Ge(){fe=null,je=!1,U.reset(),R=-1/0,D=!1,k.clear(),G.clear(),B.x=B.y=B.drive=B.steer=B.thrust=0,B.action=B.pressed=B.grip=!1,Se=!0,B.primaryHeld=me=z=Ze=!1,de=null,I(null,0),O(null,0),P.reset()}function Be(){te.reset(),Y=null,Ge(),he=!0,B.menu=!1,B.source="head",s.release?.()}function ye(){J.removeEventListener("visibilitychange",Be),J.removeEventListener("selectstart",Ie),Je?.removeEventListener?.("reset",Be),Je=J=null,B.active=!1,Be(),l.removeFromParent(),e.xr.enabled=Ue,e.autoClear=ve,pt.textContent=Et,pt.style.display="block",s.leave?.()}function Ie(ae){const oe=ae.inputSource;if(!(!B.active||!Je||J.visibilityState!=="visible")){if(_g(oe)){Y=oe;return}oe.hand||B.source==="controller"||(de=ae.frame.getPose(oe.targetRaySpace,Je)?.transform,Ze=!0)}}function nt(ae,oe,pe){const W=new i.Mesh(ae,new i.MeshBasicMaterial({color:oe,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return W.frustumCulled=!1,W.renderOrder=1e4+pe,l.add(W),W}function Ve(ae,oe,pe,W,xe){const ke=document.createElement("canvas");ke.width=ae,ke.height=oe;const Jt=nt(new i.PlaneGeometry(pe,W),16777215,xe),pn=new i.CanvasTexture(ke);return pn.colorSpace=i.SRGBColorSpace,pn.generateMipmaps=!1,pn.minFilter=i.LinearFilter,Jt.material.map=pn,{m:Jt,c:ke.getContext("2d"),map:pn}}function Re(ae,oe,pe,W,xe){ae.add(oe),oe.position.set(pe,W,xe)}const Qe=new i.Group,H=new i.Group;l.add(Qe,H),Qe.renderOrder=H.renderOrder=1e4;const _e=nt(new i.CylinderGeometry(.085,.097,.04,s.sides??8),r,1);_e.rotation.x=Math.PI/2,Re(Qe,_e,0,0,0);const Te=nt(new i.TorusGeometry(.083,.004,6,48),a,2);Re(Qe,Te,0,0,.024);const Ne=Ve(256,256,.145,.145,3);Re(Qe,Ne.m,0,0,.027);const ge=!!s.atlas,re=ge?912:640,Ce=ge?560:0,it=1152+Ce,Bt=it*1.08/1152,Rt=re*1.08/1152,Gn=Ve(it,re,Bt,Rt,1);Re(H,Gn.m,0,0,0);const nn=Ve(192,192,.058,.058,9),cs=new i.Line(new i.BufferGeometry().setFromPoints([u(),u()]),new i.LineBasicMaterial({color:a,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));cs.frustumCulled=!1,cs.renderOrder=10008,l.add(cs);const si=u(),Ps=u();B.placeCursor=ae=>{if(nn.m.visible=!0,nn.m.position.copy(si).addScaledVector(Ps,ae),nn.m.scale.setScalar(Math.max(.55,ae*.53)),cs.visible){const oe=cs.geometry.attributes.position;oe.setXYZ(0,...si),oe.setXYZ(1,...nn.m.position),oe.needsUpdate=!0}};const Hi=Ve(192,192,.14,.14,10),us=Ve(192,192,.068,.068,8);Qe.visible=H.visible=nn.m.visible=Hi.m.visible=us.m.visible=!1;function tr(ae,oe){const pe=ae.c;pe.translate(oe/2,oe/2),pe.scale(oe/100,oe/100),pe.lineJoin=pe.lineCap="round",pe.lineWidth=4,pe.strokeStyle=o,pe.shadowColor=a,pe.shadowBlur=14,pe.stroke(new Path2D(s.icon)),ae.map.needsUpdate=!0}tr(Ne,256),tr(us,192);function Wa(ae,oe){const pe=Math.round(oe*60);if(ae.last===pe)return;ae.last=pe;const W=ae.c;W.clearRect(0,0,192,192),W.beginPath(),W.arc(96,96,76,0,qi),W.strokeStyle=r,W.lineWidth=18,W.stroke(),W.strokeStyle=o,W.lineWidth=ae===nn?11:5,W.stroke(),W.beginPath(),W.arc(96,96,76,-Math.PI/2,qi*oe-Math.PI/2),W.strokeStyle=a,W.lineWidth=14,W.stroke(),ae===nn&&(W.beginPath(),W.arc(96,96,22,0,qi),W.fillStyle=o,W.fill(),W.strokeStyle=r,W.lineWidth=5,W.stroke()),ae.map.needsUpdate=!0}const Ls=ge?9:3,ri=[...s.actions,...Array(Ls-3).fill(["",()=>{}]),["回正|Recenter",()=>{B.roomYaw=B.turn=B.pitch=0,he=!0,et()}],["收起|Close",et],["退出全空间|Exit VR",()=>J?.end()]].map(([ae,oe],pe)=>({text:ji(ae),run:oe,x:Ce+36+pe%3*364,y:ge?[106,246,520,660][Math.floor(pe/3)]:pe<3?116:372,w:352,h:ge?122:136})),Qo=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:Ls+2,x:626,y:741,w:460,h:106}];let $o="",Is=!1,nr=!1,Ds=!1;const hs=Ce+212,L=728,j=Ce+176,Q=91;function ee(ae){const oe=s.page?.();if(oe)for(const[Xe,[ot,Ke]]of oe.actions.entries())ri[Xe].text=ot,ri[Xe].run=Ke;Is=!!oe?.chart,nr=oe?.slider!=null;const pe=String(oe?.chart?.image.naturalWidth)+!!oe?.portrait+ae+B.source+(oe?.object?.id??"")+(oe?.range??"")+(oe?.title??"")+(oe?.hint??"")+ri.map(Xe=>Xe.text).join();if($o===pe)return;$o=pe;const W=Gn.c;W.clearRect(0,0,it,re);function xe(Xe,ot,Ke,lt,kt,gt,Wt){W.beginPath(),W.roundRect(Xe,ot,Ke,lt,kt),W.fillStyle=gt,W.fill(),W.lineWidth=4,W.strokeStyle=Wt,W.stroke()}function ke(Xe,ot,Ke,lt,kt,gt){W.fillStyle=kt,W.font="600 "+lt+"px system-ui,sans-serif",W.textAlign="center",W.textBaseline="middle",W.fillText(ze(Xe),ot,Ke,gt)}if(xe(6,6,it-12,re-12,s.sides===4?12:58,r,a),oe?.choice){ke(oe.title,it/2,102,62,o,1310);const Xe=B.source==="controller";ke(Xe?"指向选项，按扳机确认":"用圆点对准选项，停留一秒或捏合确认",it/2,171,34,a,1320);for(const[ot,Ke]of Qo.entries()){const lt=Ke.x+Ke.w/2,kt=ae===Ke.id;if(xe(Ke.x,Ke.y,Ke.w,Ke.h,38,kt?"#123f50":"#0b2438",kt?o:"#2e7885"),ot===2){ke("退出全空间",lt,794,37,kt?o:a,400);continue}const gt=361,Wt=W.createRadialGradient(lt-29,gt-34,0,lt,gt,69);if(Wt.addColorStop(0,"#e4fffa"),Wt.addColorStop(.34,ot?"#7aa5ff":a),Wt.addColorStop(1,"#08152e"),W.fillStyle=Wt,W.beginPath(),W.arc(lt,gt,65,0,qi),W.fill(),W.strokeStyle=ot?"#93bdff":a,W.lineWidth=4,W.beginPath(),W.ellipse(lt,gt,135,38,-.31,0,qi),W.stroke(),ot)W.beginPath(),W.moveTo(lt-5,gt+13),W.lineTo(lt+37,gt-33),W.lineTo(lt+19,gt+28),W.lineTo(lt+10,gt+8),W.fillStyle=o,W.fill();else for(const wn of[.2,2.4,4.2])W.beginPath(),W.arc(lt+128*Math.cos(wn)+12*Math.sin(wn),gt-41*Math.cos(wn)+36*Math.sin(wn),10,0,qi),W.fillStyle=o,W.fill();ke(ri[ot].text,lt,504,59,o,606),ke(oe.choice[ot],lt,595,36,a,608)}Gn.map.needsUpdate=!0;return}if(ke(oe?.title||ji(s.title),Ce+576,61,46,o,1e3),ge){xe(28,28,525,re-56,34,"#102d40","#245062");const Xe=oe.object;ke(oe.article?"目标档案":"当前位置",290,87,32,a,438);const ot=oe.color,Ke=W.createRadialGradient(256,173,7,293,224,109);Ke.addColorStop(0,"#ffffff"),Ke.addColorStop(.33,ot),Ke.addColorStop(1,"#061522"),oe.portrait?W.drawImage(oe.portrait,200,129,180,180):(W.fillStyle=Ke,W.beginPath(),W.arc(290,219,90,0,qi),W.fill()),W.strokeStyle=a,W.lineWidth=3,W.beginPath(),W.ellipse(290,219,163,47,-.34,0,qi),W.stroke(),ke(Xe.name,290,366,55,o,468),ke(Xe.kind+"   ·   "+oe.range,290,429,32,a,466),W.textAlign="left",W.textBaseline="middle",W.fillStyle=o,W.font="34px system-ui,sans-serif";let lt="",kt=508;const gt=ze(Xe.info),Wt=gt.includes(" ")?gt.match(/\S+\s*/g)||[gt]:Array.from(gt);for(const wn of Wt)lt&&W.measureText(lt+wn).width>446&&(W.fillText(lt.trimEnd(),70,kt),lt="",kt+=49),lt+=wn;lt&&W.fillText(lt.trimEnd(),70,kt),ke(B.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,a,452)}if(oe?.chart){const{image:Xe,sites:ot,point:Ke}=oe.chart;Xe.naturalWidth&&W.drawImage(Xe,j,Q,800,400);for(const lt of[...ot,Ke])W.beginPath(),W.arc(j+400+lt.lon*800/360,Q+200-lt.lat*400/180,lt===Ke?15:6,0,qi),W.fillStyle=a,W.strokeStyle="#ffcc68",W.lineWidth=5,lt===Ke?W.stroke():W.fill()}if(nr){for(const[ot,Ke]of[[0,Ce+36],[2,Ce+980]])xe(Ke,106,136,122,28,ot===ae?a:r,a),ke(ri[ot].text,Ke+68,167,55,ot===ae?r:o,110);xe(hs,146,L,9,5,"#244d61","#244d61");const Xe=oe.slider*L;W.fillStyle=a,W.fillRect(hs,146,Xe,9),W.beginPath(),W.arc(hs+Xe,150,ae===1?21:16,0,qi),W.fill();for(const[ot,Ke]of["0.01×","0.1×","1×","10×","100×"].entries())ke(Ke,hs+ot*L/4,205,27,o,105)}for(const[Xe,ot]of ri.entries()){if(nr&&Xe<3||Is&&Xe<6||!ot.text)continue;xe(ot.x,ot.y,ot.w,ot.h,s.sides===4?8:36,Xe===ae?a:r,Xe===ae?o:a);const Ke=ot.text.split(`
`);ke(Ke[0],ot.x+ot.w/2,ot.y+ot.h/2-(Ke[1]?21:0),41,Xe===ae?r:o,320),Ke[1]&&ke(Ke[1],ot.x+ot.w/2,ot.y+ot.h/2+25,28,Xe===ae?r:a,329)}const Jt={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[B.source];Is||ke(ji(Jt)+"  ·  "+ji(B.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),Ce+543,re/2,33,a,300),Is||ke(ji("移出 1 秒收起|Aim away 1 s to hide"),Ce+901,re/2,29,a,358);const pn=ze(oe?.hint)||ji(B.source==="controller"&&s.controllerHint||s.hint);if(oe?.article)ke("选择「飞往目标」启航   ·   从星图选择其他目的地",Ce+576,re-72,31,a,1030);else if(pn.length<=34)ke(pn,Ce+576,re-72,31,o,1050);else{const Xe=Math.ceil(pn.length/2);ke(pn.slice(0,Xe),Ce+576,re-92,29,o,1050),ke(pn.slice(Xe),Ce+576,re-52,29,o,1050)}Gn.map.needsUpdate=!0}const X=new i.Quaternion,be=u(),Pe=u();function Oe(ae,oe){if(X.copy(ae.quaternion).invert(),be.copy(oe.position).sub(ae.position).applyQuaternion(X),Pe.set(0,0,-1).applyQuaternion(oe.orientation).applyQuaternion(X),Pe.z>=-.001||be.z<=0)return-2;if(d.copy(be).addScaledVector(Pe,-be.z/Pe.z),ae===Qe)return d.lengthSq()<(je?.136:.108)**2?6:-2;const pe=(d.x/Bt+.5)*it,W=(.5-d.y/Rt)*re;if(pe<0||W<0||pe>it||W>re)return-2;if(N){if(d.distanceToSquared(S)<.052**2)return-1;N=!1}return s.choosing?.()?Qo.find(xe=>pe>=xe.x&&pe<=xe.x+xe.w&&W>=xe.y&&W<=xe.y+xe.h)?.id??-1:nr&&(Ds||W>=106&&W<=228)?(B.fraction=Math.max(0,Math.min(1,(pe-hs)/L)),Ds||pe>=hs-32&&pe<=hs+L+32?1:pe>=Ce+36&&pe<=Ce+172?0:pe>=Ce+980&&pe<=Ce+1116?2:-1):Is&&W<512?(B.mapX=(pe-j)/800,B.mapY=(W-Q)/400,B.mapX>=0&&B.mapX<=1&&B.mapY>=0&&B.mapY<=1?0:-1):ri.findIndex(xe=>xe.text&&pe>=xe.x&&pe<=xe.x+xe.w&&W>=xe.y&&W<=xe.y+xe.h)}function Fe(ae,oe,pe,W,xe){ae.quaternion.copy(oe.orientation),ae.position.set(pe,W,xe).applyQuaternion(ae.quaternion).add(h)}function et(){B.menu=!1,Ds=!1,Se=!0,I(null,0),O(null,0),st=-1}function rt(ae,oe){N=!oe,T(E.orientation,ae,oe?0:.5),Fe(H,E,0,0,-1.25),N&&(T(E.orientation,ae),X.copy(H.quaternion).invert(),S.set(0,0,-1).applyQuaternion(E.orientation).applyQuaternion(X),S.multiplyScalar(-1.25/S.z))}function qe(ae,oe=B.source==="controller"){et(),B.menu=!0,s.menuOpen?.(),rt(ae,oe),s.release?.()}function wt(ae,oe=e.xr.getFrame()){if(!B.active||!oe||!Je)return!1;const pe=oe.getViewerPose(Je)?.transform;if(!pe||J.visibilityState!=="visible")return Be(),!1;h.copy(pe.position),B.roomLook.set(0,0,-1).applyQuaternion(pe.orientation),p=pe,B.dt=Z?Math.min(.05,Math.max(0,(ae-Z)/1e3)):0,(ae-Z>550||Z>ae)&&(Ge(),s.release?.()),Z=ae,he&&(x.copy(h),Fe(Qe,pe,.87,-.56,-1.26),Qe.quaternion.setFromUnitVectors(f.set(0,0,1),d.subVectors(h,Qe.position).normalize()),he=!1);const W=Array.from(J.inputSources),{pointer:xe,active:ke,changed:Jt}=te.sample(ae,oe,Je,W,Y,h);ue=xe,s.gloves?.draw(oe,Je,W,xe?ke:null,h);const pn=!!xe&&Y===xe.s;Y=null,Jt&&(Ge(),Se=!xe,s.release?.());let Xe={},ot,Ke,lt=!1,kt=!1,gt=!1,Wt=!1,wn=!1,Xn=!1,Cu=!1,Pu=!1,Lu=0,Iu=0,bf=0,vf=0;const el=s.choosing?.();el&&!B.menu?(qe(pe,!!xe),ee(-1)):Jt&&B.menu&&rt(pe,!!xe);const Du=B.menu?H:Qe;if(xe){wn=!!xe.buttons[0]?.pressed||pn,Xn=!!xe.buttons[5]?.pressed;for(const{s:sn,buttons:Gi,axes:Mi}of ke)if(Pu||=!!Gi[3]?.pressed,Wt||=!!Gi[4]?.pressed,Cu||=!!Gi[1]?.pressed,Mi.length>=2){const Gr=tm(Mi[Mi.length-2]),al=-tm(Mi[Mi.length-1]);sn.handedness==="right"?(bf=Gr,vf=al):(Lu=Gr,Iu=al)}}else for(const sn of W)if(sn.hand){const Gi=CS(oe,sn,Je,k.get(sn));k.set(sn,Gi);const Mi=PS(oe,sn,Je,G.get(sn));G.set(sn,Mi),sn.handedness==="left"?gt||=Gi:(Gi&&(lt=!0),Mi&&(kt=!0,Ke=sn))}else sn.targetRayMode==="gaze"&&(ot=oe.getPose(sn.targetRaySpace,Je)?.transform);const Vg=s.practising?.(),tl=!xe&&ae<R;gt||lt||kt||Vg||tl?P.reset():xe||(Xe=P.sample(ae,oe,Je,W,pe));const xf=!!Xe.anchor&&Xe.side==="right",_f=!xe&&!B.menu&&!lt&&!kt&&!gt&&!de&&!s.guided?.()&&!xf&&!Xe.held;_f||U.reset();const Vi=_f&&U.sample(ae,oe,Je,W,h);(Vi||U.pointing&&!xf)&&(P.reset(),Xe={});const Hr=gt||lt||Xn||wn||Ze,Gg=Hr&&!me,Wg=(gt||Xn)&&!B.primaryHeld;B.primaryHeld=gt||Xn,me=Hr,!Hr&&!Cu&&!Lu&&!Iu&&(Se=!1);const nl=Wt&&!z;z=Wt;const il=ot||pe;w.position=il.position,T(w.orientation,il);const sl=!!de;let Vr=xe?.ray||(ot?w:de||w);B.source=xe?"controller":ot?"gaze":sl?"select":"head",Hr||(Ds=!1);const yf=V&&!B.menu&&!xe&&!sl&&Oe(Qe,il)>=0;yf&&(Vr=il);const ja=V&&(yf||!B.menu&&!xe&&Oe(Qe,Vr)>=0);je=ja,!B.menu&&!ja&&!de&&!xe&&(D=!1);const jg=ja&&!D&&!tl&&!U.pointing&&!Xe.anchor&&!Hr,ds=B.menu?Oe(H,Vr):jg?6:-2,Uu=ds!==-2,Mf=(Gg||Ze)&&(!Se||Jt&&!!xe);de=null,Ze=!1;const ku=I(!xe&&ds>=0?B.source+ds:null,ae,Mf);el&&(nl||Xe.open)?qe(pe,!!xe):nl&&!el?B.menu?et():qe(pe):B.menu?!el&&O(Uu?null:"away",ae).fire?et():Ds&&ds===1?ri[1].run():ds>=0&&(xe?Mf:ku.fire)&&(Ds=nr&&ds===1&&Hr,s.feedback?.(),xe?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,28),De=ae,ri[ds].run(),ds<Ls&&s.dismiss?.()&&et(),Se=!0):Xe.open?qe(pe):ku.fire&&(D=!0,qe(ot||pe));const rl=Du===(B.menu?H:Qe)&&Uu;if(st=rl?ds:-1,Qe.visible=V&&!B.menu&&!xe,H.visible=B.menu,Te.scale.setScalar(1+.05*Math.sin(ae*.003)),Ne.m.position.z=.031+.006*Math.sin(ae*.003),B.menu&&(ee(st),Fe(us.m,pe,0,0,-1.16),us.m.rotateZ(.14*Math.sin(ae*.004)),us.m.scale.setScalar(1+.1*Math.sin(ae*.005)+(ae-De<230?.2:0))),us.m.visible=B.menu&&!!xe&&!Is,B.trackingLabel=!B.menu&&!ja&&!Xe.anchor&&!nl&&!lt&&!kt,cs.visible=!!xe,si.copy(Vr.position),Ps.set(0,0,-1).applyQuaternion(Vr.orientation),nn.m.visible=rl||B.menu||!!xe,nn.m.quaternion.copy(pe.orientation),nn.m.visible){const sn=rl?d.applyQuaternion(Du.quaternion).add(Du.position).distanceTo(Vr.position):B.menu?1.24:3;B.placeCursor(sn)}Wa(nn,rl?ku.progress:0),Hi.m.visible=!B.menu&&!!Xe.anchor,Hi.m.visible&&(Hi.m.position.copy(Xe.anchor),Hi.m.position.y+=.055,Hi.m.quaternion.copy(pe.orientation),Wa(Hi,Xe.progress));const yi=!B.menu&&!Se&&!Uu&&!Xe.anchor&&!Xe.held&&!nl;we(yi&&!gt?Ke:null,oe),B.quick=yi&&Pu&&!tt,tt=Pu;const Sf=sn=>Math.sign(sn)*Math.pow(Math.max(0,(Math.abs(sn)-.18)/.82),1.45);if(yi&&xe){const sn=Math.min(B.dt,.03333333333333333);B.turn-=Sf(bf)*sn*.79,B.pitch=i.MathUtils.clamp(B.pitch+Sf(vf)*sn*.62,-1.48,1.48)}else if(yi&&Vi&&!kt&&Math.hypot(Vi.direction.x,Vi.direction.z)>.35){const Gi=Math.atan2(-B.roomLook.x,-B.roomLook.z),Mi=Math.atan2(-Vi.direction.x,-Vi.direction.z),Gr=Math.atan2(Math.sin(Mi-Gi),Math.cos(Mi-Gi));if(Math.abs(Gr)>.3){const al=Math.sign(Gr)*(Math.abs(Gr)-.3),Xg=Math.min(B.dt,1/30);B.turn+=i.MathUtils.clamp(al*.85,-.58,.58)*Xg}}n.getWorldDirection(M);const qg=Math.atan2(-M.x,-M.z)+B.turn;m.setFromAxisAngle(b,qg).multiply(g.setFromAxisAngle(v,B.pitch)),B.suitRotation.copy(m),m.multiply(g.setFromAxisAngle(b,-B.roomYaw)),l.quaternion.copy(m),l.position.copy(n.position).sub(d.copy(x).applyQuaternion(m)),B.orientation.copy(pe.orientation).premultiply(m),B.head.copy(h).applyQuaternion(m).add(l.position),B.look.set(0,0,-1).applyQuaternion(B.orientation),B.rayOrigin.copy(si).applyQuaternion(m).add(l.position),B.rayDirection.copy(Ps).applyQuaternion(m),f.copy(Ps),B.aim=Math.atan2(f.x,-f.z)-B.turn,B.aim=Math.atan2(Math.sin(B.aim),Math.cos(B.aim)),B.elevation=f.y,B.action=yi&&!tl&&(gt||Xn||sl),B.pressed=!lt&&!kt&&!wn&&yi&&!ja&&!tl&&(Wg||sl),Xe.held&&U.reset(),yi&&Vi&&(R=ae+320,B.rayDirection.copy(Vi.direction).applyQuaternion(m)),B.grip=yi&&(Cu||!!Vi?.boost),B.stickFlight=yi&&!!xe&&!wn,B.steer=yi&&!wn?Lu:0,B.thrust=yi?wn||Vi?1:Iu:0;const wf=Math.cos(B.aim),Ef=Math.sin(B.aim);return B.x=B.steer*wf+B.thrust*Ef,B.y=B.thrust*wf-B.steer*Ef,B.drive=B.steer||(B.thrust?Math.sign(B.aim)*Math.min(1,Math.max(0,Math.abs(B.aim)-.09)*1.6):0),Ye=e.getRenderTarget(),e.xr.enabled=!1,s.input?.(B),!0}function Ot(){if(!B.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==Ye&&e.setRenderTarget(Ye),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const ae=e.xr,oe=ae.cameraAutoUpdate;ae.updateCamera(c);for(const pe of ae.getCamera().cameras){const{near:W,far:xe,projectionMatrix:ke}=pe;ke.elements[10]=W/(xe-W),ke.elements[14]=W*xe/(xe-W),pe.projectionMatrixInverse.copy(ke).invert()}ae.cameraAutoUpdate=!1;try{e.render(t,c)}finally{ae.cameraAutoUpdate=oe}}return B}const Dr={smooth:{label:"流畅",scale:.81,foveation:.8,msaa:!1,earth:"2k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:4,anisotropy:2,loops:[4,8],galaxySteps:6,haze:.6,shadow:1024,reflections:!1},balanced:{label:"均衡",scale:.9,foveation:.6,msaa:!0,earth:"4k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:8,anisotropy:4,loops:[5,9],galaxySteps:8,haze:1,shadow:1024,reflections:!0},high:{label:"精细",scale:1,foveation:.4,msaa:!0,earth:"8k_earth_daymap.jpg",clouds:"clouds.webp",keep:12,anisotropy:8,loops:[7,12],galaxySteps:14,haze:1,shadow:2048,reflections:!0}},yo=["auto",...Object.keys(Dr)],yg="starflight.quality";function IS(i,e){const t=+(/Adreno\D*(\d{3})/i.exec(i||"")?.[1]||0);return t>=800?e?"high":"balanced":t>=700?"balanced":"smooth"}function DS({userAgent:i="",mobile:e=!1,gpu:t=()=>""}){return!e||/PICO\s*Space\s*Pro/i.test(i)?"high":/PICO\s*4\s*Ultra|Quest\s*3/i.test(i)?"balanced":/PICO\s*(4|Neo|G3)|Quest\s*(2|Pro)/i.test(i)?"smooth":IS(t(),/PICO|Quest|\bVR\b|XR|X11; Linux/i.test(i))}function US(){try{const i=document.createElement("canvas").getContext("webgl2"),e=i.getExtension("WEBGL_debug_renderer_info"),t=i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER);return i.getExtension("WEBGL_lose_context")?.loseContext(),String(t)}catch{return""}}function kS(){let i;try{i=localStorage.getItem(yg)}catch{}return[new URLSearchParams(globalThis.location?.search).get("quality"),i].find(t=>yo.includes(t))||"auto"}function Mg(i){try{localStorage.setItem(yg,i)}catch{}}function FS(i){const e=kS(),t=DS({userAgent:navigator.userAgent,mobile:i,gpu:US}),n=e==="auto"?t:e;return{...Dr[n],mode:e,auto:t,tier:n,mobile:i,loops:Dr[n].loops.slice()}}function NS(i,e){let t=0,n=0,s=0,r=0,a=0,o=0;const l=[()=>e.foveation(Math.max(i.foveation,.8)),()=>{i.loops=[3,5],e.foveation(1)},()=>e.frameRate(72)];return{get level(){return a},start(c){t=1e3/(c||90),n=s=r=a=0,o=180,i.loops=Dr[i.tier].loops.slice()},rate(c){c&&(t=1e3/c)},sample(c,u=!1){if(!(a>=l.length||!t)){if(u||c>250){o=90,n=s=0;return}if(o>0){o--;return}n++,c>t*1.4&&s++,!(n<120)&&(r=s>n*.2?r+1:0,n=s=0,!(r<2)&&(l[a++](),r=0,o=120))}}}}const se=i=>document.getElementById(i);document.documentElement.lang=vi;document.title=ze(document.title);eu(se("hud"));eu(se("panel"));eu(se("startup"));if(!vi.startsWith("zh")){for(const i of an){const e=Zt.findIndex(([t])=>t===i.id);i.info=Tf[i.id]||Zt[e][1]}for(const i of ss)i.info=Tf[i.id]||Zt.find(e=>e[2]===i.id)[1]}const Ae=new NM,Sg=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),jn=FS(Sg),gi=new X0({logarithmicDepthBuffer:!0,antialias:jn.msaa,powerPreference:"high-performance",alpha:!1});document.body.prepend(gi.domElement);jn.reflections&&(jn.environment=JM(gi));const Fa=gi.domElement,Nn=new Ld,vt=new Un(60,1,.036,6e3);vt.rotation.order="YXZ";vt.userData.suit=!0;let Zl=Math.min(devicePixelRatio,Sg?1:1.6);function Mu(){gi.xr.isPresenting||(gi.setPixelRatio(Zl),gi.setSize(innerWidth,innerHeight),vt.aspect=innerWidth/innerHeight,vt.fov=vt.aspect<1?82:60,vt.updateProjectionMatrix())}Mu();window.addEventListener("resize",Mu);const Qs=new Ut;Nn.add(Qs);const Ql=mS(Qs,vt,jn,Nn);Nn.background=Qs.background;let He=null,Qt=null,nd=-1;const zS=DM(Nn);let qs=!0,Ws=null,Su=!1,ns,Jc=!1,ft=le.station,Cn=0;const OS={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},wu=i=>OS[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],Zi=new Set;function Na(){Zi.clear(),Ws=null,Su=!1}window.addEventListener("blur",Na);document.addEventListener("visibilitychange",Na);function yr(i){const e=se("power");e.value=String(i),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Ae.throttle=10**e.value,Ae.locate(),se("factor").textContent="×"+Number(Ae.throttle.toPrecision(2))}se("less").onclick=()=>yr(Number(se("power").value)-.5);se("more").onclick=()=>yr(Number(se("power").value)+.5);se("power").oninput=i=>yr(i.target.value);Fa.onwheel=i=>yr(Number(se("power").value)-Math.sign(i.deltaY)*.18);Fa.onpointerdown=i=>{if(!se("panel").hidden){Fi();return}Ws=[i.clientX,i.clientY],Fa.setPointerCapture(i.pointerId)};Fa.onpointermove=i=>{Ws&&(ws=null,vt.rotation.y-=(i.clientX-Ws[0])*.004,vt.rotation.x=Me.clamp(vt.rotation.x-(i.clientY-Ws[1])*.004,-1.57079,1.57079),Ws=[i.clientX,i.clientY])};Fa.onlostpointercapture=()=>Ws=null;se("fly").onpointerdown=i=>{Su=!0,i.currentTarget.setPointerCapture(i.pointerId)};se("fly").onlostpointercapture=()=>Su=!1;window.onkeydown=i=>{if(i.code==="Escape"){Fi(),bi();return}i.target.id==="orbitRate"||i.repeat||(i.code==="KeyR"&&se("panel").hidden&&Lg(),i.code==="KeyM"&&(se("panel").hidden?Zo():Fi()),i.code==="KeyH"&&(se("hud").hidden=!se("hud").hidden),i.code==="KeyF"&&(Jc=!Jc,Fg()),i.code==="KeyV"&&Eg(),i.code==="KeyP"&&Cg(),i.code==="Space"&&(bi(),i.preventDefault()),i.code==="Home"&&ni(le.station),se("panel").hidden&&Zi.add(i.code))};window.onkeyup=i=>Zi.delete(i.code);const of=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",lf={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',photo:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function Br(i,e,t,n=!1){const s=document.createElement("button");s.id=i,s.title=ze(e),s.setAttribute("aria-label",ze(e)),s.innerHTML=of(lf[i]),s.onclick=t,s.classList.toggle("active",n),se("tools").append(s)}const wg=i=>ze("画质")+" · "+(i==="auto"?ze("自动")+" ("+ze(Dr[jn.auto].label)+")":ze(Dr[i].label));function BS(){const i=jn.mode=yo[(yo.indexOf(jn.mode)+1)%yo.length];Mg(i);const e=jn.tier=i==="auto"?jn.auto:i,{scale:t,foveation:n,loops:s}=Dr[e];Object.assign(jn,{scale:t,foveation:n,loops:s.slice()}),ce.setFoveation(n)}function Eg(){vt.userData.suit=!vt.userData.suit,se("suit").classList.toggle("active",vt.userData.suit)}function Tg(){qs=!qs,se("labels").classList.toggle("active",qs)}Br("labels","天体标注",Tg,!0);Br("suit","切换第一 / 第三人称 (V)",Eg,!0);Br("photo","拍照 (P)",Cg);Br("sound","背景音乐与音效",Ag,!0);Br("settings","飞行设置",()=>{Cs(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const i=document.createElement("select");i.id="languages",i.setAttribute("aria-label","Language");for(const[s,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())i.add(new Option(r,Qc[s]));i.value=vi,i.onchange=()=>{try{localStorage.setItem("picopako.language",i.value)}catch{}const s=new URL(location.href);s.searchParams.set("lang",i.value),location.replace(s)},se("content").prepend(i);const e=document.createElement("select");e.id="quality",e.setAttribute("aria-label",ze("画质"));for(const s of yo)e.add(new Option(wg(s),s));e.value=jn.mode,e.onchange=()=>{Mg(e.value);const s=new URL(location.href);s.searchParams.delete("quality"),location.replace(s)},i.after(e);const t=se("orbitRate");function n(){t.value=Wn.fraction,t.style.setProperty("--level",t.value*100+"%"),se("rateValue").value=(Pn.rate?"":ze("暂停")+" · ")+Wn.label,t.setAttribute("aria-valuetext",se("rateValue").value),se("freeze").textContent=ze(Pn.rate?"暂停运转":"继续运转")}t.oninput=()=>{Wn.set(+t.value),n()},se("freeze").onclick=()=>{Wn.pause(),n()},se("normalRate").onclick=()=>{Wn.set(.5),n()},se("slower").onclick=()=>{Wn.nudge(-1),n()},se("faster").onclick=()=>{Wn.nudge(1),n()},n(),se("body").onclick=()=>{vt.userData.hideBody=!vt.userData.hideBody,Fi()}});Br("help","操作指南",qS);Br("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Xs("当前浏览器不支持全屏")));se("atlas").innerHTML=of(lf.map)+ze("星图导航");se("atlas").onclick=Zo;se("here").onclick=()=>He?Cs("<small>"+He.site.coords+"</small><h2>"+He.site.name+"</h2><p>"+He.site.info+"</p>"+cf(Bo(ft))):hf(ft);se("stop").onclick=bi;se("close").onclick=Fi;let Fn,xr=!0;function Eu(){!xr||!window.AudioContext||(Fn||(Fn=C2()),Fn.enable(!0))}function Ag(){xr=!xr,xr?Eu():Fn?.enable(!1),se("sound").classList.toggle("active",xr)}window.addEventListener("pointerdown",i=>{i.target.closest("#sound")||Eu()},{capture:!0,once:!0});window.addEventListener("keydown",Eu,{once:!0});document.addEventListener("visibilitychange",()=>Fn?.enable(!document.hidden&&xr));document.addEventListener("click",i=>{i.target.closest("button")&&Fn?.cue("click")});function Cs(i){Na(),se("panel").hidden=!1,se("content").innerHTML=i,eu(se("content")),se("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>Ur(e.dataset.stop)}function Fi(){se("panel").hidden=!0}function Ur(i){if(i==="record")return ni(le.voyager,!0);if(i==="landing")return VS();if(i==="rise"&&He?.site.id==="ce3"){Fi(),bi(),ff();return}if(i==="reset"){Fi(),He.reset(),vt.rotation.set(0,0,0),ce.roomYaw=ce.turn=ce.pitch=0;return}const[,e,t]=Li[i];ni(le[e],t?i:!1)}function cf(i){return'<div class="quick">'+i.map(e=>'<button data-stop="'+e+'">'+Li[e][0]+"</button>").join("")+"</div>"}let $i=_u(14,36);const Ch=new Image;function HS(){return Ch.src||(Ch.src="./maps/2k_moon.jpg"),{image:Ch,point:$i,sites:ss}}function Rg(){$i=_u(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function VS(){Cs('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+ss.map((t,n)=>'<button data-pin="'+n+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(He?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+ss.map((t,n)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(He?nf(He.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=Zo;const i=document.querySelector(".lunarMap");function e(){i.style.setProperty("--u",50+$i.lon/3.6+"%"),i.style.setProperty("--v",50-$i.lat/1.8+"%"),se("coordinates").textContent=ze("选址　"+$i.coords)}e(),i.onclick=t=>{if(t.target!==i)return;const n=i.getBoundingClientRect();$i=_u(90-180*(t.clientY-n.top)/n.height,360*(t.clientX-n.left)/n.width-180),e()},se("randomPoint").onclick=()=>{Rg(),e()},se("choosePoint").onclick=()=>Mo($i),ss.forEach((t,n)=>{document.querySelector('[data-pin="'+n+'"]').onclick=()=>Mo(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Mo(t)})}function Mo(i){ni(le.moon,i.custom?i:i.id)}let ui=null,Ph=!1;const Zn=new St(new yn(460,32,20),new Mt({color:66317,transparent:!0,side:$t,depthWrite:!1}));Zn.renderOrder=92;function GS(i,e,t){const n=new Ut;Nn.add(n,Zn);const s=i?_M(n,gi,i,jn):R2(n,e),r=e==="pale"?140:680,a=Qs.children.filter(x=>x.isLight).map(x=>[x,x.intensity]);function o(x){const M=new Map;return x.traverse(p=>{p.isGroup&&(p.renderOrder=100),p.material&&!M.has(p.material)&&(M.set(p.material,{transparent:p.material.transparent,opacity:p.material.opacity}),p.material.transparent=!0)}),M}const l=i&&o(n);if(!i)for(const x of n.children)x.renderOrder=100;let c,u;t&&(c=new Ut,c.add(t.group,t.sky),Nn.add(c),u=o(c));function h(){t&&(t.dispose(),c.removeFromParent(),t=u=c=null,gi.shadowMap.enabled=!0)}function f(x){if(i){const p=t?1-Me.smootherstep(x,.13,.35):0;if(t){const w=Me.smoothstep(x,0,.41);c.position.set(0,-44*w,-82*w);for(const[E,C]of u)E.opacity=C.opacity*p;p||h()}const m=Me.smootherstep(x,.47,.74);n.visible=m>0;const b=1-Me.smoothstep(x,.42,1),g=-44*b**2,v=-110*b**2,y=Ae.route;if(y?.landing){const w=y.duration*(x-y.landing.last);if(w>0){const E=Math.hypot(g-n.position.y,v-n.position.z)/w/1e3;Ae.speed=Me.lerp(Ae.speed,E,m)}y.landing.last=x,y.landing.altitude=s.altitude-g}n.position.set(0,g,v);for(const[w,E]of a)w.intensity=E*(1-m-p);for(const[w,E]of l)w.opacity=E.opacity*m;Zn.material.opacity=p+Me.smoothstep(x,.53,.74),Zn.visible=m+p>0,Zn.scale.setScalar(11),Zn.material.depthFunc=Eo,Zn.material.depthWrite=!0;return}const M=Me.smoothstep(x,.37,1);n.visible=M>0,n.position.z=-r*(1-M)**2,Zn.material.opacity=Me.smoothstep(x,.43,.82),s.update(0),e==="pale"&&(se("aim").hidden=!0)}function d(x){if(h(),i){Zn.visible=!0,Zn.scale.setScalar(1),Zn.material.depthFunc=Ys,Zn.material.depthWrite=!1;for(const[M,p]of l)M.transparent=p.transparent,M.opacity=p.opacity;n.traverse(M=>{M.isGroup&&(M.renderOrder=0)})}for(const[M,p]of a)M.intensity=p;return x?s.dispose():Nn.add(...n.children.slice()),Nn.remove(n,Zn),ui=null,se("aim").hidden=!1,s}return f(0),{approach:f,finish:d,site:i}}function uf(i=!1){ui?.finish(!0),!(!He&&!Qt)&&(Qt?.dispose(),Qt=null,nd=-1,se("aim").hidden=!1,i||He?.dispose(),He=null,Qs.visible=!0,Nn.background=Qs.background,Oa="")}const va=new Set;try{for(const i of JSON.parse(localStorage.getItem("starflight.visited"))||[])le[i]&&va.add(i)}catch{}function WS(i){if(!va.has(i.id)){va.add(i.id);try{localStorage.setItem("starflight.visited",JSON.stringify([...va]))}catch{}}}function Cg(){ce.active||(gi.render(Nn,vt),Fa.toBlob(i=>{if(!i)return Xs("照片保存失败");const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="starflight-"+(He?.site.id||ft.id)+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4),Xs("照片已保存")},"image/png"))}function Zo(){let i='<small>STAR ATLAS</small><h2>星图导航</h2><p id="explored">'+ze("已到访")+" "+va.size+" / "+an.length+'</p><input id="search" type="search" autocomplete="off" aria-label="'+ze("搜索地点")+'" placeholder="'+ze("搜索地点")+'"><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+cf(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,n]of jc.entries()){i+="<h3>"+n+"</h3>";for(const s of an.filter(r=>r.section===t))i+='<button class="row" data-id="'+s.id+'"><i class="orb" style="--dot:'+wu(s)+'"></i>'+s.name+(va.has(s.id)?'<em class="seen" title="'+ze("已到访")+'">✓</em>':"")+"<span>"+$n(s.d)+"</span> ›</button>"}Cs(i),se("guidebook").onclick=Pg;const e=[...document.querySelectorAll(".row")];se("search").oninput=t=>{const n=t.target.value.trim().toLowerCase();for(const s of e){const r=le[s.dataset.id];s.hidden=!!n&&![r.name,ze(r.name),ze(r.kind),r.id].some(a=>a.toLowerCase().includes(n))}for(const s of se("content").querySelectorAll(".quick,#guidebook"))s.hidden=!!n;for(const s of se("content").querySelectorAll("h3")){let r=s.nextElementSibling;for(;r?.classList.contains("row")&&r.hidden;)r=r.nextElementSibling;s.hidden=!r?.classList.contains("row")}},se("search").onkeydown=t=>{t.key==="Enter"&&e.find(n=>!n.hidden)?.click(),t.key!=="Escape"&&t.stopPropagation()};for(const t of document.querySelectorAll(".row"))t.onclick=()=>hf(le[t.dataset.id])}function jS(i){const e=LM(i.id);return e.length?'<dl class="facts">'+e.map(([t,n])=>"<div><dt>"+t+"</dt><dd>"+n+"</dd></div>").join("")+"</dl>":""}function hf(i){Cs('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+jS(i)+cf(Bo(i))+"<h3>距目标中心</h3>"+$n(i.d)+(ba(i)?"<h3>参考半径</h3>"+$n(i.r):"")+'<button id="go" class="primary">'+of(lf.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>');const e=document.createElement("div");e.id="portrait",document.querySelector(".back").after(e),xg(i.id,t=>e.replaceChildren(t)),document.querySelector(".back").onclick=Zo,se("go").onclick=()=>ni(i),se("look").onclick=()=>{bi(),uf(),Fi(),ns=i,vt.lookAt(i.delta),qs=!0,se("labels").classList.add("active")}}function qS(){if(!vi.startsWith("zh")){Cs('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 P · 拍照　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),se("home").onclick=()=>ni(le.station);return}Cs(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率，P 保存当前画面。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手握拳拖动转向，左手捏合选取标注，金色箭头可直接飞往。悬停后在胸前翻掌朝上一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),se("home").onclick=()=>ni(le.station)}let nm;function Xs(i){se("message").textContent=ze(i),se("message").hidden=!1,clearTimeout(nm),nm=setTimeout(()=>se("message").hidden=!0,4e3)}let at=-1,id=-1,ei=!1,hi=0,bn=0,ur=0,Ni=!1,Oo=0;const Wl=Math.ceil(Zt.length/5);try{const i=localStorage.getItem("starflight.route8");bn=Number(i)||0,Ni=i!=null&&!!Zt[bn]}catch{}(!Number.isInteger(bn)||!Zt[bn])&&(bn=0);function XS(i){bn=i;try{localStorage.setItem("starflight.route8",String(i))}catch{}}function Ii(i){Fi(),at=i-1,Tu()}function Pg(){Cs("<small>STARFLIGHT   /   "+Zt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(bn+1)+" 站 · "+Ir[bn][0]+"</button>"+Ir.map(([i],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+i+"<span>›</span></button>").join("")),se("resumeTour").onclick=()=>Ii(bn);for(const i of document.querySelectorAll("[data-leg]"))i.onclick=()=>Ii(+i.dataset.leg)}function df(){se("tour").textContent=ze(Ni?"继续漫游 · "+(bn+1):"自动漫游")}function im(){return Ni&&!gn.lengthSq()&&ce.source==="controller"&&Cn<Oo&&!Ae.route}function Lg(){if(at>=0){za();return}if(Ni){Ii(bn);return}ft===le.station&&!Ae.cabin&&!Ae.route&&Ur("cabin")}df();function Ig(i=!1){Oo=0,ws=null,at>=0&&(Ni=!0,He&&(He.guided=0,He.rise=null),i&&(Au=Cn+9)),df(),at=-1,ei=!1,hi=0,se("journey").hidden=!0,se("tour").hidden=!1}function za(){ei=!ei,se("pause").textContent=ze(ei?"继续":"暂停")}let ws=null;const YS=()=>vt.rotation.y+(ce.active?ce.turn:0);function Dg(i,e){ws={aim:i,duration:e,t:0,last:0,delta:null,expect:null}}function KS(i){const e=ws,t=YS();if(!e||e.palace&&!He.palace?.ready)return;if(e.delta==null){if(e.delta=da(e.aim()-t),Math.abs(e.delta)<.01){ws=null;return}}else if(Math.abs(da(t-e.expect))>.004){ws=null;return}e.t=Math.min(e.duration,e.t+i);const n=Me.smootherstep(e.t,0,e.duration),s=(n-e.last)*e.delta;e.last=n,ce.active?ce.turn+=s:vt.rotation.y+=s,e.expect=t+s,e.t>=e.duration&&(ws=null)}function JS(){Dg(()=>$l({x:Gt.x-He.eye.x,z:Gt.z-He.eye.z}),2.6),ws.palace=!0}function ff(){He.guided=0,He.rise=0,He.earthrise(0),Dg(()=>0,1.8)}function Tu(){if(at+1===Zt.length){bi(!0),Ni=!1,bn=0,Oo=0,df(),Qt?.mode==="horizon"&&(mf=Cn+5);try{localStorage.removeItem("starflight.route8")}catch{}return}ei&&za();const[i,e,t]=Zt[++at];XS(at),Ni=!1,Oo=0;const n=le[i];se("journey").hidden=!1,se("tour").hidden=!0,se("stage").textContent=at+1+" / "+Zt.length+"　"+Ir[at][0],se("caption").textContent=Ir[at][1],se("skip").textContent=ze(at===Zt.length-1?"完成":"下一站"),se("pause").textContent=ze("暂停"),hi=0,id=-1,t==="rise"&&He?.site.id==="ce3"&&!Ae.route?(se("caption").textContent=e,ff(),hi=Zt[at][3],se("special").replaceChildren(),Oa=""):at===0&&ft===n&&n.d<.08&&!Ae.route&&!Ae.cabin?(se("special").replaceChildren(),Oa="",ns=n,hi=Zt[0][3],se("caption").textContent=e):ni(n,t,!0)}se("tour").onclick=()=>Ii(Ni?bn:0);se("prev").onclick=()=>Ii(Math.max(0,at-1));se("legs").onclick=Pg;se("pause").onclick=za;se("leaveTour").onclick=()=>bi(!0);se("skip").onclick=Tu;function bi(i=!1){ui?.finish(!0),Ig(i),Ae.route=null,Ae.stopMotion(),se("path").hidden=!0}const da=i=>Math.atan2(Math.sin(i),Math.cos(i)),$l=i=>Math.atan2(-i.x,-i.z),Lh=i=>Math.atan2(i.y,Math.hypot(i.x,i.z));function ZS(i){const e=i.end.clone().normalize().negate(),t=i.dock||!i.target.d?e:i.target.delta,n=ce.active?ce.roomYaw:0,s=ce.active?da($l(ce.roomLook)-n):0,r=ce.active?Lh(ce.roomLook):0,a=vt.rotation.y+(ce.active?ce.turn:0),o=ce.active?ce.pitch:vt.rotation.x,l=$l(t),c=Lh(t),u=$l(e),h=Lh(e),f=da(u-a-s),d=h-r-o,x=da(l-a-s-f*.5);i.turn={yaw:a,pitch:o,room:n,recenter:s,tilt:r,dy:f,dp:d,start:l,lift:c,bend:x,sweep:da(u-l),rise:h-c},i.dock||(i.sight=t.clone().normalize()),i.duration=Math.max(i.duration,3.3+Math.abs(f)*1.37),ce.active&&(vt.rotation.y=a,ce.turn=0)}function QS(i){const e=i.turn,t=Me.smootherstep(i.p,0,.46),n=e.start+e.sweep*t,s=e.lift+e.rise*t;i.sight?.set(-Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s));const r=.38*t*(1-t),a=e.yaw+(e.dy+e.recenter)*t+r*e.bend;let o=e.pitch+(e.dp+(i.target===le.tris?.123:0))*t+r*(e.lift-e.pitch-e.tilt);if(i.landing){const l=Me.smoothstep(i.p,.34,.64),c=Me.smoothstep(i.p,.64,1);o+=l*Me.lerp(-.26,i.landing.pitch,c)}vt.rotation.set(ce.active?0:o,a,0),ce.active&&(ce.roomYaw=e.room+e.recenter*t,ce.pitch+=o-(e.lastPitch??e.pitch),e.lastPitch=o)}function ni(i,e=!1,t=!1){t||Ig(),i===le.voyager&&Q0();const n=e?.custom?e:ss.find(u=>u.id===(e==="rise"?"ce3":e)),s=n&&He;uf(!!s),Fi(),Na(),ns=i,Fn?.cue("launch");const r=Ae.cabin&&e!=="cabin",a=e==="cabin"&&(i.d>=.15||Ae.stationLocal.z<.00902&&!Ae.cabin),o=r||a?[i,e,t]:null;o&&(i=le.station,e=r?"undock":!1),Ae.goto(i,e),od=Cn+1.5;const l=Ae.route;l.next=o,l.guided=t,Ae.stopMotion(),ZS(l);const c=o?null:n;(c||e==="pale"||i===le.horizon)&&(ui=GS(c,e==="pale"?"pale":"horizon",s),l.duration=Math.max(c?8.4:5.8,l.duration),c&&(l.landing={pitch:e==="rise"?.08:c.custom?-.31:c.china?-.063:.045,start:s?.9:Math.min(.99,i.r/i.d),last:0,transfer:s?nf(s.location,c).km:0})),Ql.prepare(i,e,Ae.route),c&&(i.obj.userData.focus=[.5+c.lon/360,.5+c.lat/180]),se("path").hidden=t,se("target").textContent=ze("飞往 "+(c?.name||i.name)),se("special").replaceChildren(),Oa=""}function sd(i){if(i.id==="tri"){const e=i.obj.userData;e.start=e.start==null?Cn:null,e.start!=null&&(Fn?.cue("unfold"),ce.pulse(.35,140)),Xs(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(ce.active){ni(i,!0);return}Cs('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),se("zoom").onclick=()=>ni(i,!0),se("ping").onclick=()=>kg(se("answer"))}}let Ug="";function kg(i){const e=n=>{Ug=n,i?i.textContent=ze(n):Xs(n)};e("上行信号已发送 · 等待模拟回波…");const t=$n(le.voyager.d);le.voyager.obj?.userData.ping?.(Cn),ce.pulse(.22,35),Fn?.cue("ping"),setTimeout(()=>{e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),ce.pulse(.18,28)},1450)}let rd="",Oa="";function Fg(){const i=ft,e=He?.site;if(Ae.route?.landing&&Ae.route.p>=.65?(se("region").textContent=ze(le.moon.name),se("place").textContent=ze(ui.site.name),se("meta").textContent=ze("高度 "+Ae.route.landing.altitude.toFixed(1)+" m")):e?(se("region").textContent=ze(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),se("place").textContent=ze(e.name),se("meta").textContent=ze(e.coords+" · 高度 "+He.altitude.toFixed(1)+" m"+(Jc?" · "+rd:""))):(se("region").textContent=ze(jc[i.section]+"  /  "+i.kind),se("place").textContent=ze(Ae.cabin?"天和核心舱":i.name),se("meta").textContent=ze((i.id==="station"?"轨道高度 "+$n(le.earth.d-le.earth.r):ba(i)?"距表面 "+$n(Math.max(0,i.d-i.r)):"距中心 "+$n(i.d))+(Jc?" · "+rd:""))),!Ae.route){const n=at<0&&!Ae.speed?e?.id||(Ae.cabin?"home":i.id):"";if(Oa!==n){if(Oa=n,se("special").replaceChildren(),n)for(const s of Bo(i)){const r=document.createElement("button");r.textContent=ze(e&&s==="landing"?"月面路标":Li[s][0]),r.onclick=()=>Ur(s),se("special").append(r)}if(n==="voyager"||n==="tri"){const s=document.createElement("button");if(s.textContent=ze(n==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),s.onclick=()=>sd(i),se("special").append(s),n==="tri"){const r=document.createElement("button");r.textContent=ze("从轨道看"),r.onclick=()=>Ur("outside"),se("special").append(r)}}}}}let un="main",pf=0,ad=!1,Ji=null,Ih=0,hr=0;const Xi=i=>()=>{un=i},sm=i=>()=>{pf=an.indexOf(i),un="info"},cn=i=>()=>{ad=!0,i()},Tn=i=>i==="landing"?["月面着陆",Xi("landing")]:[Li[i][0],cn(()=>Ur(i))],Bo=i=>({station:[Ae.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:He?["landing","reset","orbit",...He.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[i.id]||[];let So=!1,rn=-1,Ms=0,mf=0,Au=0;function rm(i){So=!1,i?at<0?Ii(0):ei&&za():(bi(),rn=0,Ms=0)}const Ng=.24;function $S(i){if(rn<0||rn>=2||ce.menu)return;Ms=ce.thrust>0&&(ce.source!=="controller"||!ce.stickFlight)&&(!rn||ce.grip)?Ms+i:Math.max(0,Ms-i),Ms>=Ng&&(rn++,Ms=0,Fn?.cue("arrive"))}const gf="这里可以循环飞行。要离开，请从星图选择目的地。";function zg(){if(rn<0)return Qt?.mode==="horizon"&&Cn<mf?{title:ft.name,hint:gf}:at<0&&Cn<Au&&!ce.menu?{title:"自由飞行",hint:ce.source==="controller"?"左摇杆或按住扳机飞行，右摇杆转向，按 A / X 打开控制面。":"伸直右手食指指向飞行，右手握拳拖动转向，胸前翻掌一秒打开控制面。"}:null;const e=ce.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(rn+1)+" / 3",hint:e[rn],progress:rn<2?Ms/Ng:null}}function ew(){const i=an[pf],e=d=>Array.from({length:9},(x,M)=>d[M]||["",()=>{}]),t=["主菜单",Xi("main")],n=["星图导航",Xi("groups")],s=["操作帮助",Xi("help")],r=["飞行设置",Xi("settings")],a=He?Tn("orbit"):["本站介绍",sm(ft)],o=ft.id==="tri"?[["展开 / 收回",cn(()=>sd(ft))],Tn("outside")]:ft.id==="voyager"?[["近看唱片",cn(()=>sd(ft))],["模拟通信",()=>kg()],Tn("pale")]:Bo(ft).map(Tn),l=ce.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达":"右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航",u=(d,x,M,p=!1)=>{const m=p?i:He?.site||ft;return{title:d,hint:x,actions:e(M),article:p,object:m,color:wu(m.coords?le.moon:m),portrait:xg(m.coords?"moon":m.id),range:m.coords||$n(m.d)}};if(So)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",cn(()=>rm(!0))],["自由活动",cn(()=>rm(!1))]])};if(un==="practice"||un==="graduated"){const d=un==="graduated",x=()=>{rn=-1,Ms=0};return u(d?"教学完成":"飞行教学",d?"从星图选择目的地，点「飞往目标」即可出发。":zg().hint,[[d?"开始探索":"继续练习",cn(()=>{d&&x()})],d?["星图导航",()=>{x(),un="groups"}]:["跳过教学",cn(x)],["重新练习",cn(()=>{rn=0,Ms=0})]])}const h=["自动漫游",()=>{ur=Math.floor(bn/5),un="journey"}],f=Ni?["继续漫游 · "+(bn+1),cn(()=>Ii(bn))]:h;if(un==="journey"){const d=ur*5,M=Ir.slice(d,d+5).map(([p],m)=>[d+m+1+" · "+p,cn(()=>Ii(d+m))]);for(;M.length<5;)M.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(ur+1)+" / "+Wl,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[Ni||bn?"继续第 "+(bn+1)+" 站":"从天宫出发",cn(()=>Ii(bn))],...M,["上一页",()=>ur=(ur+Wl-1)%Wl],t,["下一页",()=>ur=(ur+1)%Wl]])}if(un==="chart"){const d=HS();return{...u("自由选址  /  "+$i.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{$i=_u(90-ce.mapY*180,ce.mapX*360-180)}],null,null,null,null,null,["在此着陆",cn(()=>Mo($i))],["随机选址",Rg],["月面路标",Xi("landing")]]),chart:d}}if(un==="landing")return u(He?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...ss.map(d=>[d.name+(He?`
`+nf(He.location,d).text:""),cn(()=>Mo(d))]),["自由选址",Xi("chart")]]);if(un==="groups")return u("星图导航   /   "+an.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...jc.map((d,x)=>[d,()=>{Ih=x,hr=0,un="catalog"}]),Tn("system"),Tn("galaxy"),Tn("core"),t]);if(un==="catalog"){const d=an.filter(x=>x.section===Ih);return u(jc[Ih]+"  /  "+(1+hr/6)+" · "+Math.ceil(d.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(d.slice(hr,hr+6).map(x=>[x.name,sm(x)])).slice(0,6),n,d.length>6?[hr?"上一页":"下一页",()=>{hr=hr?0:6}]:s,t])}return un==="info"?u(i.name+"  /  "+i.kind+"  ·  "+$n(i.d),i.info,[["飞往目标",cn(()=>ni(i))],n,t,...i===ft?o:Bo(i).map(Tn)],!0):un==="settings"?{...u("自转与公转   "+(Pn.rate?"":"暂停 · ")+Wn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Wn.nudge(-1)],["滑杆",()=>Wn.set(ce.fraction)],["+",()=>Wn.nudge(1)],[Pn.rate?"暂停运转":"继续运转",()=>Wn.pause()],["恢复 1×",()=>Wn.set(.5)],t,["推力 ÷ 10",()=>yr(Number(se("power").value)-1)],["背包 ×"+Number(Ae.throttle.toPrecision(2))+`
重置为 1×`,()=>yr(0)],["推力 × 10",()=>yr(Number(se("power").value)+1)]]),slider:Wn.fraction}:un==="help"?u("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,h,r,[vt.userData.hideBody?"显示身体":"隐藏身体",()=>vt.userData.hideBody=!vt.userData.hideBody],[qs?"关闭标注":"开启标注",Tg],t,[xr?"关闭声音":"开启声音",Ag],Tn("rings"),[wg(jn.mode).replace(" · ",`
`),BS]]):Qt?.mode==="horizon"?u(ft.name,gf,[n,h,r,a,s,at>=0?[ei?"继续":"暂停",cn(za)]:[vt.userData.hideBody?"显示身体":"隐藏身体",()=>vt.userData.hideBody=!vt.userData.hideBody]]):un==="leave"&&at>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Xi("main")],null,null,null,null,null,["自由飞行",cn(()=>bi(!0))]]):at>=0?u("自动漫游  "+(at+1)+" / "+Zt.length,Zt[at][1],[[ei?"继续":"暂停",cn(za)],[at===Zt.length-1?"完成":"下一站",cn(Tu)],["自由飞行",l?cn(()=>bi(!0)):Xi("leave")],["行程目录",h[1]],["重游本站",cn(()=>Ii(at))],r,n,a,s]):He?u("月面漫游  /  "+He.site.kind+" · "+(He.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[n,["月面路标",Xi("landing")],Tn("orbit"),Tn("reset"),s,r,f,h,He.site.id==="ce3"?Tn("rise"):Tn("system")]):u("星图导航  /  "+(Ae.cabin?"天和核心舱":ft.name),ft.id==="voyager"&&Ug||c,[n,a,s,o[0]||Tn("system"),o[1]||Tn("galaxy"),ft.id==="milky"?Tn("arm"):ft.id==="moon"?Tn("earthMoon"):Tn("landing"),Ae.route?["停止航行",cn(bi)]:f,r,[vt.userData.hideBody?"显示身体":"隐藏身体",()=>vt.userData.hideBody=!vt.userData.hideBody]])}const ec=vS(),ce=LS(p2,gi,Nn,vt,{aimLimit:Math.abs(ug),entryParent:document.querySelector("header"),practising:()=>rn===0||rn===1,title:"星海漫游",atlas:!0,seal:!1,gloves:ec,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",Zo],["速度",()=>{}],["互动",()=>{}]],choosing:()=>So,guided:()=>rn===2||at>=0&&Qt?.mode!=="horizon",page:ew,feedback:()=>Fn?.cue("click"),menuOpen:()=>{Au=0,un=rn===2?"graduated":rn>=0?"practice":"main",rn===2&&(rn=-1)},dismiss:()=>{const i=ad;return ad=!1,i},enter:()=>{Eu(),Fi(),Na(),So=!0,un="main",se("hud").hidden=!0},leave:()=>{So=!1,rn=-1,se("hud").hidden=!1,Mu()},release:Na,quality:jn,watch:NS}),Og=[];for(let i=-12;i<=12;i++){const e=document.createElement("i");i%3===0&&(e.className="major"),se("ticks").append(e),Og.push(e)}for(const i of an){const e=document.createElement("button");e.style.setProperty("--dot",wu(i)),e.innerHTML="<i></i>"+ze(i.name)+"<small></small>",e.onclick=()=>hf(i),e.hidden=!0,i.tag=e,se("markers").append(e)}function tw(i){const e=on(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=wu(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(ze(i.name),84,52,411)}),t=new St(new xn(1,1),new Mt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,Nn.add(t),i.sprite=t}const nw=xS(Nn,vt,Ur);let Zc;const oo=$(),Jn=$(),dr=[],am=new tn;function om(){const i=Ji;dr.length=0,Ji=null;let e=1/0,t=1/0;for(const r of an)r.wasShown=r.show,r.show=!1;const n=ce.active&&ce.source==="controller";if(!Qt&&!He&&n&&ce.trackingLabel&&!Ae.cabin){for(const r of an){if(!r.obj?.visible||r.id==="milky"&&le.sun.d<qt*18e3)continue;Jn.subVectors(r.obj.position,ce.rayOrigin);const a=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),o=Jn.dot(ce.rayDirection),l=Jn.lengthSq()-o*o;if(o<=0||l>a*a)continue;const c=o-Math.sqrt(a*a-l),u=c*r.d/r.obj.position.length();c>0&&u<t&&(Ji=r,e=c,t=u)}Ji&&(e=Math.min(3,e))}if(at<0&&!Qt&&!He&&!n&&qs&&!Ae.cabin&&!Ae.speed&&!Ae.route&&le.voyager.d>.0025){const r=le.sun.d>qt*14e3,a=r?[ns,ft,le.hole,...an]:[ns,ft,le.moon,le.sun,le.earth,...an];am.copy(vt.quaternion).invert();for(const o of a)if(!(!o||o.show||!o.d||dr.length>=3)&&!(r&&o.id==="sun")&&!(o===ft&&o.d/o.r<1.45)&&!(ft===le.station&&o!==ft&&o.r/o.d<.04)&&!((ft.id==="tri"||ft.id==="voyager")&&o!==ft)&&!(o===ft&&ft.id==="tri")&&!(Math.abs(le.sun.delta.y)>14e5&&le.sun.d<8e7&&o!==le.sun)&&!(o!==ft&&o!==ns&&(r&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>qt*1e3&&ft.section<4&&!r||o.section===3&&o.id!=="voyager"&&le.sun.d<Kl*60||o.section===2&&o.kind==="卫星"&&o.d>Kl*.3||o.d>Kl*6&&o.r/o.d<1e-6&&ft.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(Jn.copy(o.delta).normalize(),!an.some(l=>l!==o&&ba(l)&&l.obj?.visible&&l.d<o.d&&l.delta.dot(Jn)>l.d*Math.sqrt(Math.max(0,1-(l.angularRadius??l.r/l.d)**2)))))if(ce.active){if(o!==ns&&o!==ft&&Jn.dot(ce.rayDirection)<.98||(o===ft&&(Jn.y+=.37),Jn.normalize(),ce.menu||Jn.dot(ce.look)<(o.wasShown?.28:.37))||dr.some(u=>u.dot(Jn)>(o.wasShown?.976:.97)))continue;o.sprite||tw(o);const l=o.sprite;l.position.copy(Jn).multiplyScalar(3).add(ce.head),l.lookAt(ce.head);const c=td(l,ce.rayOrigin,ce.rayDirection,o===i?.009:0);ce.trackingLabel&&c<e&&(Ji=o,e=c),o.show=!0,dr.push(Jn.clone())}else{if(oo.copy(Jn).applyQuaternion(am),oo.z>=0)continue;oo.applyMatrix4(vt.projectionMatrix);let l=innerWidth*(.5+oo.x*.5)+21,c=innerHeight*(.5-oo.y*.5)-48;(o===ft||o.d<o.r*5)&&(l+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const u=innerWidth<690?113:184;if(l<26||c<88||l>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(l=Math.min(l,innerWidth-u),dr.some(d=>Math.abs(d.x-l)<202&&Math.abs(d.y-c)<55))||dr.length>=(innerWidth<690?3:6))continue;dr.push({x:l,y:c}),o.show=!0,o.tag.style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=o.tag.lastChild,f=ze($n(o.d));h.textContent!==f&&(h.textContent=f)}}Ji&&ce.placeCursor(e);const s=qs&&at<0&&!Qt&&!He&&!Ae.cabin&&!Ae.speed&&!Ae.route&&!ce.menu&&rn<0;Zc=nw(s?ft:null,ce),Zc&&(Ji=null);for(const r of an)r.sprite&&(r.sprite.visible=ce.active&&r.show,r.sprite.material.color.setHex(r===Ji?8781789:16777215)),ce.active||(r.tag.hidden=!r.show)}let od=0,Dh=0,lm=0,cm=0,Uh=0,jl=0,kh=0;const gn=$(),iw=$(1,0,0);function Bg(){const i=Ae.speed;se("speed").textContent=ze(og(ei?0:i));const e=ns||ft,{angle:t,behind:n,aligned:s}=lg(Ae.route?.sight||e.delta,vt.quaternion),r=se("pointer");r.hidden=!!ui||!!Qt||!!He||s||!qs,r.hidden||(r.style.left=50+30*Math.sin(t)+"%",r.style.top=49-24*Math.cos(t)+"%",r.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",r.lastElementChild.textContent=ze(e.name+(n?" · 身后":""))),se("state").textContent=ze(He?.descent?"着陆中":ei?"暂停":!Ae.route&&!i&&ft.id==="voyager"?"跟飞":cg(Ae));const a=(-vt.rotation.y*180/Math.PI%360+360)%360;if(se("bearing").textContent=String(Math.round(a)%360).padStart(3,"0")+"°",Og.forEach((l,c)=>l.style.left=50+(c-12-a%15/5)*5+"%"),Ae.route){const{p:l,duration:c,target:u}=Ae.route;document.querySelector("progress").value=l,se("eta").textContent=ze("剩余")+" "+Math.max(1,Math.ceil((1-l)*c))+" s · "+ze($n(u.d))}if(at>=0){const l=Zt[at][3]||7,c=!Ae.route&&hi>0?Math.max(0,Math.min(100,(1-hi/l)*100)):0;se("dwellBar").style.setProperty("--dwell",c.toFixed(1)+"%"),se("prev").disabled=at<=0}const o=!ce.active&&(!!Ws||Ae.speed>0||!!gn.lengthSq())&&at<0&&!Ae.route;se("aim").classList.toggle("idle",!o),Fg()}function Hg(i,e){if(ce.active&&!ce.begin(i,e))return;ce.active&&ce.governor?.sample(i-Dh,Cn<od);const t=Math.min(.05,Math.max(0,(i-Dh)/1e3));if(Dh=i,Cn+=t,jl++,i-Uh>=1200){const u=jl*1e3/(i-Uh);rd=Math.round(u)+" FPS",!ce.active&&u<49&&jl>10&&Zl>.8&&!document.hidden?++kh>=2&&(Zl=Math.max(.8,Zl*.85),Mu(),kh=0):kh=0,Uh=i,jl=0}if(ce.active)ce.stickFlight?gn.set(ce.steer,0,-ce.thrust).applyQuaternion(ce.suitRotation):gn.copy(ce.rayDirection).multiplyScalar(ce.thrust),om(),at>=0&&Qt?.mode!=="horizon"&&ce.source!=="controller"&&gn.setScalar(0),$S(t),rn>=0?(ce.pressed&&ce.source==="controller"&&ce.openMenu(),rn===2||ce.menu?gn.setScalar(0):gn.multiplyScalar(.16)):ce.quick&&(at>=0||!Ni||im())?(Lg(),gn.setScalar(0)):ce.pressed&&Zc?(gn.setScalar(0),Ur(Zc)):ce.pressed&&(Ji||ce.source==="controller")&&(pf=an.indexOf(Ji||ft),gn.setScalar(0),ce.openMenu(),un=He?"main":"info");else{const u=h=>Number(Zi.has("Key"+h));gn.set(u("D")-u("A"),0,u("S")-u("W")-Number(Su)).applyQuaternion(vt.quaternion),gn.y+=u("E")-u("Q")}Ph&&(gn.lengthSq()?gn.setScalar(0):Ph=!1),gn.lengthSq()&&(Au=0);const n=Qt?.mode==="horizon";if(gn.lengthSq()&&!n){if(Ae.route||at>=0){const u=at>=0&&ce.active&&ce.source==="controller";bi(),u&&(Oo=Cn+6)}Qt&&uf()}const s=!ce.menu&&!ei&&se("panel").hidden&&(ce.active||!document.hidden),r=ce.active?ce.menu&&un==="settings":!se("panel").hidden&&!!se("orbitRate");if(!He&&!Qt&&(s||r&&!ei&&!Ae.route)&&Ae.tick(t),s&&at>=0&&!Ae.route&&(hi-=t)<=0&&Tu(),at>=0&&!Ae.route&&id!==at&&hi>0&&hi<=Zt[at][3]/2){id=at;const u=RM(at);u&&(se("caption").textContent=u),He?.palace&&He.rise==null&&JS()}if(Ae.route&&s){const u=Ae.route,h=u.detail,f=Ae.cruise(t);if(u.landing?.transfer&&(Ae.speed=u.landing.transfer*6*u.p*(1-u.p)/u.duration),QS(u),ui?.approach(u.p),f&&u.next){ni(...u.next),ce.active&&ce.draw();return}if(f){Fn?.cue("arrive"),od=Cn+1.5,ft=f,ns=f,WS(f),at>=0&&(se("caption").textContent=Zt[at][1],hi=Zt[at][3],f===le.tri&&(f.obj.userData.start=Cn,Fn?.cue("unfold"),ce.pulse(.35,140))),se("path").hidden=!0,(h==="pale"||f===le.horizon)&&(Qt=ui.finish(!1),se("aim").hidden=!0,Qs.visible=!1,Nn.background=new We(66317));const d=h?.custom?h:ss.find(x=>x.id===(h==="rise"?"ce3":h));d&&(He=ui.finish(!1),Qs.visible=!1,Nn.background=new We(66054),h==="rise"&&(He.descent=0,He.eye.set(2.86,1.64,8.65),ff()),!ce.active&&at<0&&Xs(d.custom?"自由着陆 · 选择月面路标前往历史任务现场":d.kind+" · "+d.year+" 年任务现场"))}}else if(He){const u=He.descent;s&&at>=0&&He.rise==null&&(He.guided=(He.guided||0)+t),s&&He.rise!=null&&He.earthrise(He.rise+=t),gn.lengthSq()&&(ws=null),s&&KS(t),s&&He.update(t,gn,Ae.throttle*(ce.grip||Zi.has("ShiftLeft")||Zi.has("ShiftRight")?4:1),ce.active),u&&!He.descent&&He.altitude<1.7?(Fn?.cue("touchdown"),ce.pulse(.45,85)):He.stepped&&(Fn?.cue("step"),ce.pulse(.16,22)),Ae.speed=He.speed}else if(n){const u=ce.grip||Zi.has("ShiftLeft")||Zi.has("ShiftRight");Ae.speed=s?Qt.fly(gn,t,Ae.throttle*(u?4:1)):0}else s&&Ae.move(gn,t,ce.grip||Zi.has("ShiftLeft")||Zi.has("ShiftRight"))==="board"&&(Ph=!0,ni(le.station,"cabin"));if(Qt){const u=Qt.update(s?t:0);if(Qt.mode==="horizon"&&u!==nd){nd=u;const h=u<0?Zt.at(-1)[1]:hm(Zt.length+u,A2[u]);at>=0?se("caption").textContent=h:u<0&&!Qt.helpShown?(Qt.helpShown=!0,mf=Cn+5,ce.active||Xs(gf)):u>=0&&!ce.active&&Xs(h)}}!He&&!Qt&&!Ae.route&&Ae.speed>0&&ft.d>ft.r*5&&ft!==Ae.nearest&&(ft=Ae.nearest);const a=Number(s&&Ae.speed>0),o=!s||Ae.route?.dock?0:Ae.route?Math.sin(Ae.route.p*Math.PI)**2*(ui?1-Me.smoothstep(Ae.route.p,.32,.67):1):a*(.26+.74*Math.min(1,Math.log1p(Ae.speed/Fo)*.25));if(Fn?.update(o,Me.smoothstep(le.hole.r/le.hole.d,.012,.22)),ec.group.visible=!vt.userData.hideBody&&!ce.menu,vt.userData.cabin=Ae.cabin,!He&&!Qt){Ql.update(Cn,ce,ec.group,t,a,o,Ae.heading,Ae.speed,Ae.route);for(const u of an)Ql.draw(u,Cn);if(ui?.site){const{p:u,landing:h}=Ae.route,f=le.moon.obj,d=Me.lerp(h.start,.992,Me.smootherstep(u,0,.72)),x=Me.smootherstep(u,.27,.65)+(h.transfer?1-Me.smootherstep(u,.21,.44):0);f.position.setLength(2700).applyAxisAngle(iw,-(Math.asin(d)+.08)*x),f.scale.setScalar(2700*d)}ui&&Ae.route?.detail==="pale"&&(le.voyager.obj.position.y-=10*Me.smoothstep(Ae.route.p,.12,.74))}else Ql.pose(ce,ec.group,a,t);!ce.active&&i-lm>45&&(om(),lm=i),!ce.active&&i-cm>90&&(Bg(),cm=i);const l=im()?"按下摇杆继续 · "+Ir[bn][0]:"",c=at>=0&&!Ae.route&&hi>0?Math.max(0,Math.min(1,1-hi/(Zt[at][3]||7))):null;zS(Cn,ce,Ae,ns||ft,at,ei,se("caption").textContent,l,zg(),c),ce.active?ce.draw():gi.render(Nn,vt)}Bg();Hg(performance.now());se("startup").hidden=!0;se("hud").hidden=!1;gi.setAnimationLoop(Hg);
