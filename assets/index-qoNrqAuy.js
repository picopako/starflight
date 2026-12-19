(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Tm={万:"萬",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},Vu=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function Am(n){for(const e of n){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(Vu.includes(t))return t}return"en"}function Rm(){let n;try{n=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return Am([new URLSearchParams(globalThis.location?.search).get("lang"),n,...e].filter(Boolean))}const Di=Rm(),nl=Vu.indexOf(Di)-2,Gr=new Map;function Jl(n){for(const e of n.trim().split(`
`)){const[t,...i]=e.split("|");if(i.length!==6)throw Error("Translation columns: "+t);Gr.set(t,i[nl]||i[0])}}Jl(`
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
选择飞行模式|Choose a flight mode|Elige un modo de vuelo|Choisissez un mode de vol|Flugmodus wählen|飛行モードを選択|비행 모드 선택
指向选项，按扳机确认|Point and press the trigger|Apunta y pulsa el gatillo|Visez et appuyez sur la gâchette|Zielen und Abzug drücken|指してトリガーで決定|가리키고 트리거로 선택
用视野下方的圆点对准选项，停留一秒或捏合确认|Aim the lower dot at a choice. Hold 1 s or pinch.|Apunta con el punto inferior. Espera 1 s o pellizca.|Visez avec le point du bas. Attendez 1 s ou pincez.|Mit dem unteren Punkt zielen. 1 s halten oder Finger zusammenführen.|視野下の点を合わせ、1秒待つかピンチで決定|시야 아래쪽 점을 맞추고 1초간 유지하거나 손가락을 맞대세요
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
左手捏合继续|Pinch left to resume|Pellizco izquierdo|Pincer à gauche|Links kneifen|左手でつまんで再開|왼손을 오므려 재개
旅程已中断|Tour interrupted|Viaje interrumpido|Visite interrompue|Reise unterbrochen|ツアー中断|여행 중단
`);Jl(`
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
近看唱片|View record|Ver disco|Voir le disque|Platte ansehen|レコードを見る|레코드 보기
模拟通信|Radio|Radio|Radio|Funk|通信|교신
靠近光子环|Photon ring|Anillo de fotones|Anneau de photons|Photonenring|光子リング|광자 고리
俯瞰吸积盘|Above the disk|Sobre el disco|Survol du disque|Über der Scheibe|円盤を俯瞰|원반 조망
推力|Thrust|Impulso|Poussée|Schub|推力|추력
背包|Jetpack|Mochila|Propulseur|Jetpack|ジェットパック|제트팩
在控制面选择继续或换站，推进即可自由飞行|Click a stick to resume. Thrust for free flight.|Pulsa para seguir. Impulsa para volar libremente.|Appuyez pour reprendre. Propulsez pour voler librement.|Stick drücken zum Fortsetzen. Schub für freien Flug.|押し込みで再開。推進で自由飛行。|스틱을 눌러 재개하고 추진하면 자유 비행합니다.
`);const Cm=`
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
`).map(n=>n.split("|"));function gd(n,e){return nl<0?tt(e):Cm[n][nl]}Jl(`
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
`);for(const[n,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))Gr.set(n,Gr.get(e));Jl(`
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
`);const Pm={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[n,e]of Object.entries(Pm))Gr.set(n,e);const jh=Object.fromEntries(`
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
`).map(n=>{const[e,...t]=n.split("|");return[e,t[nl]]})),Lm=new RegExp([...Gr.keys()].sort((n,e)=>e.length-n.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function tt(n){return!n||Di==="zh-CN"||!/[一-鿿]/u.test(n)?n:Di==="zh-TW"?n.replace(/[一-鿿]/gu,e=>Tm[e]||e):Gr.get(n)??n.replace(Lm,e=>Gr.get(e))}function Kl(n){if(Di==="zh-CN")return;const e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=tt(t.nodeValue)}for(const t of["aria-label","alt"])for(const i of n.querySelectorAll("["+t+"]"))i.setAttribute(t,tt(i.getAttribute(t)))}const $l="180",vd=0,Mu=1,xd=2,Hu=1,_d=2,bi=3,Ji=0,kt=1,Qt=2,Ci=0,kr=1,Ls=2,Su=3,bu=4,Gu=5,mr=100,yd=101,Md=102,Sd=103,bd=104,Ed=200,Wu=201,wd=202,Td=203,il=204,Lo=205,Ad=206,Rd=207,Cd=208,Pd=209,Ld=210,Dd=211,Ud=212,Id=213,Nd=214,rl=0,Do=1,sl=2,xr=3,ol=4,al=5,ll=6,cl=7,Xu=0,Fd=1,zd=2,qi=0,Od=1,Bd=2,kd=3,Vd=4,Hd=5,Gd=6,Wd=7,qu=300,Wr=301,Xr=302,ul=303,hl=304,Jo=306,Ki=1e3,gr=1001,Uo=1002,Pn=1003,Xd=1004,go=1005,wn=1006,ja=1007,Xi=1008,fi=1009,Yu=1010,ju=1011,Ds=1012,Ql=1013,_r=1014,li=1015,$r=1016,ec=1017,tc=1018,Us=1020,Zu=35902,Ju=35899,Ku=1021,$u=1022,Bn=1023,Is=1026,Ns=1027,Ko=1028,nc=1029,Qu=1030,ic=1031,rc=1033,_o=33776,yo=33777,Mo=33778,So=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,vl=37492,xl=37496,_l=37808,yl=37809,Ml=37810,Sl=37811,bl=37812,El=37813,wl=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Ll=37820,Dl=37821,Ul=36492,Il=36494,Nl=36495,Fl=36283,zl=36284,Ol=36285,Bl=36286,qd=3200,Yd=3201,eh=0,jd=1,Hi="",xn="srgb",qr="srgb-linear",Io="linear",wt="srgb",Ir=7680,Eu=519,Zd=512,Jd=513,Kd=514,th=515,$d=516,Qd=517,ep=518,tp=519,kl=35044,Yr=35048,wu="300 es",ci=2e3,No=2001;class Qr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zh=1234567;const bo=Math.PI/180,Fo=180/Math.PI;function Pi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function nh(n,e){return(n%e+e)%e}function Dm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Um(n,e,t){return n!==e?(t-n)/(e-n):0}function Eo(n,e,t){return(1-t)*n+t*e}function Im(n,e,t,i){return Eo(n,e,1-Math.exp(-t*i))}function Nm(n,e=1){return e-Math.abs(nh(n,e*2)-e)}function Fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function zm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Om(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bm(n,e){return n+Math.random()*(e-n)}function km(n){return n*(.5-Math.random())}function Vm(n){n!==void 0&&(Zh=n);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hm(n){return n*bo}function Gm(n){return n*Fo}function Wm(n){return(n&n-1)===0&&n!==0}function Xm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ym(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ce={DEG2RAD:bo,RAD2DEG:Fo,generateUUID:Pi,clamp:ft,euclideanModulo:nh,mapLinear:Dm,inverseLerp:Um,lerp:Eo,damp:Im,pingpong:Nm,smoothstep:Fm,smootherstep:zm,randInt:Om,randFloat:Bm,randFloatSpread:km,seededRandom:Vm,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Ym,normalize:Tt,denormalize:oi};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class An{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),w=Math.atan2(S,p*y);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}const v=a*y;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rc=new N,Jh=new An;class ct{constructor(e,t,i,r,s,o,a,c,l){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=r[0],m=r[3],p=r[6],y=r[1],x=r[4],v=r[7],S=r[2],w=r[5],b=r[8];return s[0]=o*_+a*y+c*S,s[3]=o*m+a*x+c*w,s[6]=o*p+a*v+c*b,s[1]=l*_+h*y+u*S,s[4]=l*m+h*x+u*w,s[7]=l*p+h*v+u*b,s[2]=d*_+f*y+g*S,s[5]=d*m+f*x+g*w,s[8]=d*p+f*v+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*l-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(h*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cc=new ct;function np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){const n=zo("canvas");return n.style.display="block",n}const Kh={};function Oo(n){n in Kh||(Kh[n]=!0,console.warn(n))}function jm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const $h=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){const n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?Io:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:e,whitePoint:i,transfer:Io,toXYZ:$h,fromXYZ:Qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:$h,fromXYZ:Qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const xt=Zm();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ss;class rp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ss===void 0&&(ss=zo("canvas")),ss.width=e.width,ss.height=e.height;const r=ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jm=0;class sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pc(r[o].image)):s.push(Pc(r[o]))}else s=Pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Km=0;const Lc=new N;class nn extends Qr{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=gr,r=gr,s=wn,o=Xi,a=Bn,c=fi,l=nn.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Pi(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=qu;nn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(f+1)/2,S=(p+1)/2,w=(h+d)/4,b=(u+_)/4,T=(g+m)/4;return x>v&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=b/i):v>S?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=T/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=b/s,r=T/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sp extends Qr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new nn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new sc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yr extends sp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ih extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sr{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),da.subVectors(this.max,to),os.subVectors(e.a,to),as.subVectors(e.b,to),ls.subVectors(e.c,to),lr.subVectors(as,os),cr.subVectors(ls,as),wr.subVectors(os,ls);let t=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-wr.z,wr.y,lr.z,0,-lr.x,cr.z,0,-cr.x,wr.z,0,-wr.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-wr.y,wr.x,0];return!Dc(t,os,as,ls,da)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,os,as,ls,da))?!1:(pa.crossVectors(lr,cr),t=[pa.x,pa.y,pa.z],Dc(t,os,as,ls,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,fa=new Sr,os=new N,as=new N,ls=new N,lr=new N,cr=new N,wr=new N,to=new N,da=new N,pa=new N,Tr=new N;function Dc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Tr.fromArray(n,s);const a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),h=i.dot(Tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $m=new Sr,no=new N,Uc=new N;class br{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Uc)),this.expandByPoint(no.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Oi=new N,Ic=new N,ma=new N,ur=new N,Nc=new N,ga=new N,Fc=new N;class oc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ic.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(Ic);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ur.dot(this.direction),c=-ur.dot(ma),l=ur.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ic).addScaledVector(ma,d),f}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);const i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,r,s){Nc.subVectors(t,e),ga.subVectors(i,e),Fc.crossVectors(Nc,ga);let o=this.direction.dot(Fc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ur.subVectors(this.origin,e);const c=a*this.direction.dot(ga.crossVectors(ur,ga));if(c<0)return null;const l=a*this.direction.dot(Nc.cross(ur));if(l<0||c+l>o)return null;const h=-a*ur.dot(Fc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,i,r,s,o,a,c,l,h,u,d,f,g,_,m){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/cs.setFromMatrixColumn(e,0).length(),s=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qm,e,e0)}lookAt(e,t,i){const r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),hr.crossVectors(i,Un),hr.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),hr.crossVectors(i,Un)),hr.normalize(),va.crossVectors(Un,hr),r[0]=hr.x,r[4]=va.x,r[8]=Un.x,r[1]=hr.y,r[5]=va.y,r[9]=Un.y,r[2]=hr.z,r[6]=va.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],x=i[7],v=i[11],S=i[15],w=r[0],b=r[4],T=r[8],M=r[12],E=r[1],R=r[5],P=r[9],F=r[13],k=r[2],V=r[6],G=r[10],K=r[14],X=r[3],ue=r[7],Me=r[11],D=r[15];return s[0]=o*w+a*E+c*k+l*X,s[4]=o*b+a*R+c*V+l*ue,s[8]=o*T+a*P+c*G+l*Me,s[12]=o*M+a*F+c*K+l*D,s[1]=h*w+u*E+d*k+f*X,s[5]=h*b+u*R+d*V+f*ue,s[9]=h*T+u*P+d*G+f*Me,s[13]=h*M+u*F+d*K+f*D,s[2]=g*w+_*E+m*k+p*X,s[6]=g*b+_*R+m*V+p*ue,s[10]=g*T+_*P+m*G+p*Me,s[14]=g*M+_*F+m*K+p*D,s[3]=y*w+x*E+v*k+S*X,s[7]=y*b+x*R+v*V+S*ue,s[11]=y*T+x*P+v*G+S*Me,s[15]=y*M+x*F+v*K+S*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*f-i*c*f)+_*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+t*l*u-t*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*d+r*o*u-i*o*d+i*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,S=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,w=t*y+i*x+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=y*b,e[1]=(_*d*s-u*m*s-_*r*f+i*m*f+u*r*p-i*d*p)*b,e[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*p+i*c*p)*b,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*b,e[4]=x*b,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*b,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*b,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*b,e[8]=v*b,e[9]=(g*u*s-h*_*s-g*i*f+t*_*f+h*i*p-t*u*p)*b,e[10]=(o*_*s-g*a*s+g*i*l-t*_*l-o*i*p+t*a*p)*b,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*f-t*a*f)*b,e[12]=S*b,e[13]=(h*_*r-g*u*r+g*i*d-t*_*d-h*i*m+t*u*m)*b,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*b,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*d+t*a*d)*b,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,y=c*l,x=c*h,v=c*u,S=i.x,w=i.y,b=i.z;return r[0]=(1-(_+p))*S,r[1]=(f+v)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(d+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+x)*b,r[9]=(m-y)*b,r[10]=(1-(d+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=cs.set(r[0],r[1],r[2]).length();const o=cs.set(r[4],r[5],r[6]).length(),a=cs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ti.copy(this);const l=1/s,h=1/o,u=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ci,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===ci)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===No)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ci,c=!1){const l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===ci)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===No)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const cs=new N,ti=new St,Qm=new N(0,0,0),e0=new N(1,1,1),hr=new N,va=new N,Un=new N,ef=new St,tf=new An;class pn{constructor(e=0,t=0,i=0,r=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ef,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tf.setFromEuler(this),this.setFromQuaternion(tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class rh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let t0=0;const nf=new N,us=new An,Bi=new St,xa=new N,io=new N,n0=new N,i0=new An,rf=new N(1,0,0),sf=new N(0,1,0),of=new N(0,0,1),af={type:"added"},r0={type:"removed"},hs={type:"childadded",child:null},zc={type:"childremoved",child:null};class Pt extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new N,t=new pn,i=new An,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new ct}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(of,e)}translateOnAxis(e,t){return nf.copy(e).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xa.copy(e):xa.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(io,xa,this.up):Bi.lookAt(xa,io,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),us.setFromRotationMatrix(Bi),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(af),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r0),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(af),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,n0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,i0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Pt.DEFAULT_UP=new N(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new N,ki=new N,Oc=new N,Vi=new N,fs=new N,ds=new N,lf=new N,Bc=new N,kc=new N,Vc=new N,Hc=new Ft,Gc=new Ft,Wc=new Ft;class On{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ni.subVectors(e,t),r.cross(ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ni.subVectors(r,t),ki.subVectors(i,t),Oc.subVectors(e,t);const o=ni.dot(ni),a=ni.dot(ki),c=ni.dot(Oc),l=ki.dot(ki),h=ki.dot(Oc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,i),Wc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hc,s.x),o.addScaledVector(Gc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(e,t,i,r){return ni.subVectors(i,t),ki.subVectors(e,t),ni.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ni.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return On.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;fs.subVectors(r,i),ds.subVectors(s,i),Bc.subVectors(e,i);const c=fs.dot(Bc),l=ds.dot(Bc);if(c<=0&&l<=0)return t.copy(i);kc.subVectors(e,r);const h=fs.dot(kc),u=ds.dot(kc);if(h>=0&&u<=h)return t.copy(r);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(fs,o);Vc.subVectors(e,s);const f=fs.dot(Vc),g=ds.dot(Vc);if(g>=0&&f<=g)return t.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ds,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return lf.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(lf,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(fs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=nh(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Xc(o,s,e+1/3),this.g=Xc(o,s,e),this.b=Xc(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return xt.workingToColorSpace(vn.copy(this),e),Math.round(ft(vn.r*255,0,255))*65536+Math.round(ft(vn.g*255,0,255))*256+Math.round(ft(vn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(vn.copy(this),t);const i=vn.r,r=vn.g,s=vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=xn){xt.workingToColorSpace(vn.copy(this),e);const t=vn.r,i=vn.g,r=vn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(_a);const i=Eo(fr.h,_a.h,t),r=Eo(fr.s,_a.s,t),s=Eo(fr.l,_a.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Ke;Ke.NAMES=ap;let s0=0;class tr extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=kr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=Lo,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==il&&(i.blendSrc=this.blendSrc),this.blendDst!==Lo&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ct extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gi=o0();function o0(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function a0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ft(n,-65504,65504),Gi.floatView[0]=n;const e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function l0(n){const e=n>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(n&1023)]+Gi.exponentTable[e],Gi.floatView[0]}class lp{static toHalfFloat(e){return a0(e)}static fromHalfFloat(e){return l0(e)}}const Kt=new N,ya=new be;let c0=0;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kl,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kl&&(e.usage=this.usage),e}}class sh extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class oh extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let u0=0;const Xn=new St,qc=new Pt,ps=new N,In=new Sr,ro=new Sr,an=new N;class bt extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?oh:sh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(In.min,ro.min),In.expandByPoint(an),an.addVectors(In.max,ro.max),In.expandByPoint(an)):(In.expandByPoint(ro.min),In.expandByPoint(ro.max))}In.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(e,l),an.add(ps)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new N,c[T]=new N;const l=new N,h=new N,u=new N,d=new be,f=new be,g=new be,_=new N,m=new N;function p(T,M,E){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,E),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,E),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[T].add(_),a[M].add(_),a[E].add(_),c[T].add(m),c[M].add(m),c[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,M=y.length;T<M;++T){const E=y[T],R=E.start,P=E.count;for(let F=R,k=R+P;F<k;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new N,v=new N,S=new N,w=new N;function b(T){S.fromBufferAttribute(r,T),w.copy(S);const M=a[T];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(w,M);const R=v.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,R)}for(let T=0,M=y.length;T<M;++T){const E=y[T],R=E.start,P=E.count;for(let F=R,k=R+P;F<k;F+=3)b(e.getX(F+0)),b(e.getX(F+1)),b(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Mn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cf=new St,Ar=new oc,Ma=new br,uf=new N,Sa=new N,ba=new N,Ea=new N,Yc=new N,wa=new N,hf=new N,Ta=new N;class Rt extends Pt{constructor(e=new bt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){wa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Yc.fromBufferAttribute(u,e),o?wa.addScaledVector(Yc,h):wa.addScaledVector(Yc.sub(t),h))}t.add(wa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ar.copy(e.ray).recast(e.near),!(Ma.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Ma,uf)===null||Ar.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(cf.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(cf),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=x;v<S;v+=3){const w=a.getX(v),b=a.getX(v+1),T=a.getX(v+2);r=Aa(this,p,e,i,l,h,u,w,b,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);r=Aa(this,o,e,i,l,h,u,y,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=x;v<S;v+=3){const w=v,b=v+1,T=v+2;r=Aa(this,p,e,i,l,h,u,w,b,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,v=m+2;r=Aa(this,o,e,i,l,h,u,y,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function h0(n,e,t,i,r,s,o,a){let c;if(e.side===kt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ji,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ta);return l<t.near||l>t.far?null:{distance:l,point:Ta.clone(),object:n}}function Aa(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Sa),n.getVertexPosition(c,ba),n.getVertexPosition(l,Ea);const h=h0(n,e,t,i,Sa,ba,Ea,hf);if(h){const u=new N;On.getBarycoord(hf,Sa,ba,Ea,u),r&&(h.uv=On.getInterpolatedAttribute(r,a,c,l,u,new be)),s&&(h.uv1=On.getInterpolatedAttribute(s,a,c,l,u,new be)),o&&(h.normal=On.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};On.getNormal(Sa,ba,Ea,d.normal),h.face=d,h.barycoord=u}return h}class nr extends bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(_,m,p,y,x,v,S,w,b,T,M){const E=v/b,R=S/T,P=v/2,F=S/2,k=w/2,V=b+1,G=T+1;let K=0,X=0;const ue=new N;for(let Me=0;Me<G;Me++){const D=Me*R-F;for(let $=0;$<V;$++){const Se=$*E-P;ue[_]=Se*y,ue[m]=D*x,ue[p]=k,l.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[p]=w>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push($/b),u.push(1-Me/T),K+=1}}for(let Me=0;Me<T;Me++)for(let D=0;D<b;D++){const $=d+D+V*Me,Se=d+D+V*(Me+1),Te=d+(D+1)+V*(Me+1),Ee=d+(D+1)+V*Me;c.push($,Se,Ee),c.push(Se,Te,Ee),X+=6}a.addGroup(f,X,M),f+=X,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function En(n){const e={};for(let t=0;t<n.length;t++){const i=Fs(n[t]);for(const r in i)e[r]=i[r]}return e}function f0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const up={clone:Fs,merge:En};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=f0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ah extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dr=new N,ff=new be,df=new be;class zn extends ah{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,t){return this.getViewBounds(e,ff,df),t.subVectors(df,ff)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ms=-90,gs=1;class hp extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(ms,gs,e,t);r.layers=this.layers,this.add(r);const s=new zn(ms,gs,e,t);s.layers=this.layers,this.add(s);const o=new zn(ms,gs,e,t);o.layers=this.layers,this.add(o);const a=new zn(ms,gs,e,t);a.layers=this.layers,this.add(a);const c=new zn(ms,gs,e,t);c.layers=this.layers,this.add(c);const l=new zn(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class lh extends nn{constructor(e=[],t=Wr,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fp extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new lh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:Ci});s.uniforms.tEquirect.value=t;const o=new Rt(r,s),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=wn),new hp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Nt extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m0={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class dp extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new N;class Bo{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),r=Tt(r,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Bo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ac extends tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vs;const so=new N,xs=new N,_s=new N,ys=new be,oo=new be,mp=new St,Ra=new N,ao=new N,Ca=new N,pf=new be,jc=new be,mf=new be;class ch extends Pt{constructor(e=new ac){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pp(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Bo(i,3,0,!1)),vs.setAttribute("uv",new Bo(i,2,3,!1))}this.geometry=vs,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Pa(Ra.set(-.5,-.5,0),_s,o,xs,r,s),Pa(ao.set(.5,-.5,0),_s,o,xs,r,s),Pa(Ca.set(.5,.5,0),_s,o,xs,r,s),pf.set(0,0),jc.set(1,0),mf.set(1,1);let a=e.ray.intersectTriangle(Ra,ao,Ca,!1,so);if(a===null&&(Pa(ao.set(-.5,.5,0),_s,o,xs,r,s),jc.set(0,1),a=e.ray.intersectTriangle(Ra,Ca,ao,!1,so),a===null))return;const c=e.ray.origin.distanceTo(so);c<e.near||c>e.far||t.push({distance:c,point:so.clone(),uv:On.getInterpolation(so,Ra,ao,Ca,pf,jc,mf,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Pa(n,e,t,i,r,s){ys.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(oo.x=s*ys.x-r*ys.y,oo.y=r*ys.x+s*ys.y):oo.copy(ys),n.copy(e),n.x+=oo.x,n.y+=oo.y,n.applyMatrix4(mp)}class $o extends nn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Pn,h=Pn,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new St,gf=new St,La=[],vf=new Sr,g0=new St,lo=new Rt,co=new br;class $i extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,g0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),vf.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(vf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),co.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),gf.multiplyMatrices(i,Ms),lo.matrixWorld=gf,lo.raycast(e,La);for(let o=0,a=La.length;o<a;o++){const c=La[o];c.instanceId=s,c.object=this,t.push(c)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(r*this.count),r,this.count,Ko,li));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zc=new N,v0=new N,x0=new ct;class pr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zc.subVectors(i,t).cross(v0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||x0.getNormalMatrix(e),r=this.coplanarPoint(Zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rr=new br,_0=new be(.5,.5),Da=new N;class lc{constructor(e=new pr,t=new pr,i=new pr,r=new pr,s=new pr,o=new pr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],y=s[12],x=s[13],v=s[14],S=s[15];if(r[0].setComponents(l-o,f-h,p-g,S-y).normalize(),r[1].setComponents(l+o,f+h,p+g,S+y).normalize(),r[2].setComponents(l+a,f+u,p+_,S+x).normalize(),r[3].setComponents(l-a,f-u,p-_,S-x).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,f-d,p-m,S-v).normalize();else if(r[4].setComponents(l-c,f-d,p-m,S-v).normalize(),t===ci)r[5].setComponents(l+c,f+d,p+m,S+v).normalize();else if(t===No)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);const t=_0.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Da.x=r.normal.x>0?e.max.x:e.min.x,Da.y=r.normal.y>0?e.max.y:e.min.y,Da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xs extends tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hl=new N,Gl=new N,xf=new St,uo=new oc,Ua=new br,Jc=new N,_f=new N;class uh extends Pt{constructor(e=new bt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Hl.fromBufferAttribute(t,r-1),Gl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Hl.distanceTo(Gl);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(r),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;xf.copy(r).invert(),uo.copy(e.ray).applyMatrix4(xf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),y=h.getX(_+1),x=Ia(this,e,uo,c,p,y,_);x&&t.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Ia(this,e,uo,c,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Ia(this,e,uo,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Ia(this,e,uo,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ia(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Hl.fromBufferAttribute(a,r),Gl.fromBufferAttribute(a,s),t.distanceSqToSegment(Hl,Gl,Jc,_f)>i)return;Jc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Jc);if(!(l<e.near||l>e.far))return{distance:l,point:_f.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const yf=new N,Mf=new N;class cc extends uh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)yf.fromBufferAttribute(t,r),Mf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+yf.distanceTo(Mf);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qo extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sf=new St,Tu=new oc,Na=new br,Fa=new N;class uc extends Pt{constructor(e=new bt,t=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Na.radius+=s,e.ray.intersectsSphere(Na)===!1)return;Sf.copy(r).invert(),Tu.copy(e.ray).applyMatrix4(Sf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Fa.fromBufferAttribute(u,m),bf(Fa,m,c,r,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Fa.fromBufferAttribute(u,g),bf(Fa,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bf(n,e,t,i,r,s,o){const a=Tu.distanceSqToPoint(n);if(a<t){const c=new N;Tu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gp extends nn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hh extends nn{constructor(e,t,i=_r,r,s,o,a=Pn,c=Pn,l,h=Is,u=1){if(h!==Is&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class fh extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ea extends bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new N,h=new be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wt extends bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function y(){const v=new N,S=new N;let w=0;const b=(t-e)/i;for(let T=0;T<=s;T++){const M=[],E=T/s,R=E*(t-e)+e;for(let P=0;P<=r;P++){const F=P/r,k=F*c+a,V=Math.sin(k),G=Math.cos(k);S.x=R*V,S.y=-E*i+m,S.z=R*G,u.push(S.x,S.y,S.z),v.set(V,b,G).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-E),M.push(g++)}_.push(M)}for(let T=0;T<r;T++)for(let M=0;M<s;M++){const E=_[M][T],R=_[M+1][T],P=_[M+1][T+1],F=_[M][T+1];(e>0||M!==0)&&(h.push(E,R,F),w+=3),(t>0||M!==s-1)&&(h.push(R,P,F),w+=3)}l.addGroup(p,w,0),p+=w}function x(v){const S=g,w=new be,b=new N;let T=0;const M=v===!0?e:t,E=v===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;const R=g;for(let P=0;P<=r;P++){const k=P/r*c+a,V=Math.cos(k),G=Math.sin(k);b.x=M*G,b.y=m*E,b.z=M*V,u.push(b.x,b.y,b.z),d.push(0,E,0),w.x=V*.5+.5,w.y=G*.5*E+.5,f.push(w.x,w.y),g++}for(let P=0;P<r;P++){const F=S+P,k=R+P;v===!0?h.push(k,k+1,F):h.push(k+1,k,F),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hc extends Wt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new hc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new N,v=new N,S=new N;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],v),f(t[w+2],S),c(x,v,S,y)}function c(y,x,v,S){const w=S+1,b=[];for(let T=0;T<=w;T++){b[T]=[];const M=y.clone().lerp(v,T/w),E=x.clone().lerp(v,T/w),R=w-T;for(let P=0;P<=R;P++)P===0&&T===w?b[T][P]=M:b[T][P]=M.clone().lerp(E,P/R)}for(let T=0;T<w;T++)for(let M=0;M<2*(w-T)-1;M++){const E=Math.floor(M/2);M%2===0?(d(b[T][E+1]),d(b[T+1][E]),d(b[T][E])):(d(b[T][E+1]),d(b[T+1][E+1]),d(b[T+1][E]))}}function l(y){const x=new N;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function h(){const y=new N;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const v=m(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(v,1-S)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],S=o[y+4],w=Math.max(x,v,S),b=Math.min(x,v,S);w>.9&&b<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const y=new N,x=new N,v=new N,S=new N,w=new be,b=new be,T=new be;for(let M=0,E=0;M<s.length;M+=9,E+=6){y.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),w.set(o[E+0],o[E+1]),b.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),S.copy(y).add(x).add(v).divideScalar(3);const R=m(S);_(w,E+0,y,R),_(b,E+2,x,R),_(T,E+4,v,R)}}function _(y,x,v,S){S<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.vertices,e.indices,e.radius,e.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,c=new St;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ft(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ft(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class fc extends pi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vp extends fc{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const za=new N,Kc=new dh,$c=new dh,Qc=new dh;class zs extends pi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(za.subVectors(r[0],r[1]).add(r[0]),l=za);const u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(za.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Kc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),$c.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Qc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$c.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Kc.calc(c),$c.calc(c),Qc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ef(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function y0(n,e){const t=1-n;return t*t*e}function M0(n,e){return 2*(1-n)*n*e}function S0(n,e){return n*n*e}function wo(n,e,t,i){return y0(n,e)+M0(n,t)+S0(n,i)}function b0(n,e){const t=1-n;return t*t*t*e}function E0(n,e){const t=1-n;return 3*t*t*n*e}function w0(n,e){return 3*(1-n)*n*n*e}function T0(n,e){return n*n*n*e}function To(n,e,t,i,r){return b0(n,e)+E0(n,t)+w0(n,i)+T0(n,r)}class ph extends pi{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(To(e,r.x,s.x,o.x,a.x),To(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xp extends pi{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(To(e,r.x,s.x,o.x,a.x),To(e,r.y,s.y,o.y,a.y),To(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mh extends pi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _p extends pi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gh extends pi{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wo(e,r.x,s.x,o.x),wo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vh extends pi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wo(e,r.x,s.x,o.x),wo(e,r.y,s.y,o.y),wo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xh extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Ef(a,c.x,l.x,h.x,u.x),Ef(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var Au=Object.freeze({__proto__:null,ArcCurve:vp,CatmullRomCurve3:zs,CubicBezierCurve:ph,CubicBezierCurve3:xp,EllipseCurve:fc,LineCurve:mh,LineCurve3:_p,QuadraticBezierCurve:gh,QuadraticBezierCurve3:vh,SplineCurve:xh});class yp extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Au[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Au[r.type]().fromJSON(r))}return this}}class Ru extends yp{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new mh(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new gh(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new ph(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new xh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){const l=new fc(e,t,i,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _h extends Ru{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ru().fromJSON(r))}return this}}function A0(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Mp(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=D0(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){const f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ko(s,o,t,a,c,l,0),o}function Mp(n,e,t,i,r){let s;if(r===G0(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=wf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=wf(o/i|0,n[o],n[o+1],s);return s&&Os(s,s.next)&&(Ho(s),s=s.next),s}function jr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Os(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ko(n,e,t,i,r,s,o){if(!n)return;!o&&s&&z0(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?C0(n,i,r,s):R0(n)){e.push(c.i,n.i,l.i),Ho(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=P0(jr(n),e),ko(n,e,t,i,r,s,2)):o===2&&L0(n,e,t,i,r,s):ko(jr(n),e,t,i,r,s,1);break}}}function R0(n){const e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&vo(r,a,s,c,o,l,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function C0(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),m=Math.max(h,u,d),p=Cu(f,g,e,t,i),y=Cu(_,m,e,t,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&vo(a,h,c,u,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&vo(a,h,c,u,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&vo(a,h,c,u,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&vo(a,h,c,u,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function P0(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Os(i,r)&&bp(i,t,t.next,r)&&Vo(i,r)&&Vo(r,i)&&(e.push(i.i,t.i,r.i),Ho(t),Ho(t.next),t=n=r),t=t.next}while(t!==n);return jr(t)}function L0(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k0(o,a)){let c=Ep(o,a);o=jr(o,o.next),c=jr(c,c.next),ko(o,e,t,i,r,s,0),ko(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function D0(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Mp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(B0(l))}r.sort(U0);for(let s=0;s<r.length;s++)t=I0(r[s],t);return t}function U0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function I0(n,e){const t=N0(n,e);if(!t)return e;const i=Ep(t,n);return jr(i,i.next),jr(t,t.next)}function N0(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Os(n,t))return t;do{if(Os(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Sp(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){const u=Math.abs(r-t.y)/(i-t.x);Vo(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&F0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function F0(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function z0(n,e,t,i){let r=n;do r.z===0&&(r.z=Cu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,O0(r)}function O0(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Cu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function B0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sp(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function vo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Sp(n,e,t,i,r,s,o,a)}function k0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!V0(n,e)&&(Vo(n,e)&&Vo(e,n)&&H0(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Os(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Os(n,e){return n.x===e.x&&n.y===e.y}function bp(n,e,t,i){const r=Ba(Ot(n,e,t)),s=Ba(Ot(n,e,i)),o=Ba(Ot(t,i,n)),a=Ba(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&Oa(n,t,e)||s===0&&Oa(n,i,e)||o===0&&Oa(t,n,i)||a===0&&Oa(t,e,i))}function Oa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ba(n){return n>0?1:n<0?-1:0}function V0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Vo(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function H0(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ep(n,e){const t=Pu(n.i,n.x,n.y),i=Pu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wf(n,e,t,i){const r=Pu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class W0{static triangulate(e,t,i=2){return A0(e,t,i)}}class As{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return As.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Tf(e),Af(i,e);let o=e.length;t.forEach(Tf);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Af(i,t[c]);const a=W0.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Tf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Af(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Zr extends ta{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zr(e.radius,e.detail)}}class na extends bt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new N,d=new be,f=new N,g=new N,_=new N;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){const x=i+y*h*r,v=Math.sin(x),S=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);const b=c[3*w+0]*v,T=c[3*w+1],M=c[3*w+0]*S;l.push(b,T,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,S=v,w=v+e.length,b=v+e.length+1,T=v+1;s.push(S,w,T),s.push(b,T,w)}this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.points,e.segments,e.phiStart,e.phiLength)}}class dc extends ta{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dc(e.radius,e.detail)}}class ln extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let x=0;x<l;x++){const v=x*u-s;g.push(v,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,v=y+l*(p+1),S=y+1+l*(p+1),w=y+1+l*p;f.push(x,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qi extends bt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=e;const d=(t-e)/r,f=new N,g=new be;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<r;_++){const m=_*(i+1);for(let p=0;p<i;p++){const y=p+m,x=y,v=y+i+1,S=y+i+2,w=y+1;a.push(x,v,w),a.push(v,S,w)}}this.setIndex(a),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pc extends bt{constructor(e=new _h([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(s,3)),this.setAttribute("uv",new Qe(o,2));function l(h){const u=r.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;As.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];As.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=As.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],x=y[0]+u,v=y[1]+u,S=y[2]+u;i.push(x,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return X0(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new pc(i,e.curveSegments)}}function X0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Dn extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,d=new N,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const y=[],x=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const w=S/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(r+w*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const x=h[p][y+1],v=h[p][y],S=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(x,v,w),(p!==i-1||c<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $n extends bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Jr extends bt{constructor(e=new vh(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new be;let h=new N;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),y(),p()}function m(x){h=e.getPointAt(x/t,h);const v=o.normals[x],S=o.binormals[x];for(let w=0;w<=r;w++){const b=w/r*Math.PI*2,T=Math.sin(b),M=-Math.cos(b);c.x=M*v.x+T*S.x,c.y=M*v.y+T*S.y,c.z=M*v.z+T*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=r;v++){const S=(r+1)*(x-1)+(v-1),w=(r+1)*x+(v-1),b=(r+1)*x+v,T=(r+1)*(x-1)+v;g.push(S,w,T),g.push(w,b,T)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=r;v++)l.x=x/t,l.y=v/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Jr(new Au[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class jt extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wp extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tp extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ja={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ap{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Rp=new Ap;class mc{constructor(e){this.manager=e!==void 0?e:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}mc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ss=new WeakMap;class Cp extends mc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ja.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Ss.get(o);u===void 0&&(u=[],Ss.set(o,u)),u.push({onLoad:t,onError:r})}return o}const a=zo("img");function c(){h(),t&&t(this);const u=Ss.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ss.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),Ja.remove(`image:${e}`);const d=Ss.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Ss.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ja.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class yh extends mc{constructor(e){super(e)}load(e,t,i,r){const s=new nn,o=new Cp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Mh extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Sh extends Mh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const eu=new St,Rf=new N,Cf=new N;class q0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bh extends ah{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Y0 extends q0{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wl extends Mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Y0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Pp extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Lp extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Pf(n,e,t,i){const r=j0(i);switch(t){case Ku:return n*e;case Ko:return n*e/r.components*r.byteLength;case nc:return n*e/r.components*r.byteLength;case Qu:return n*e*2/r.components*r.byteLength;case ic:return n*e*2/r.components*r.byteLength;case $u:return n*e*3/r.components*r.byteLength;case Bn:return n*e*4/r.components*r.byteLength;case rc:return n*e*4/r.components*r.byteLength;case _o:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(n,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(n,8)*Math.max(e,8)/2;case gl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Il:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fl:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ol:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j0(n){switch(n){case fi:case Yu:return{byteLength:1,components:1};case Ds:case ju:case $r:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case _r:case Ql:case li:return{byteLength:4,components:1};case Zu:case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function Dp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Z0(n){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,jg=`struct PhysicalMaterial {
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
}`,Zg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:J0,alphahash_pars_fragment:K0,alphamap_fragment:$0,alphamap_pars_fragment:Q0,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:rg,batching_vertex:sg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:ug,clipping_planes_fragment:hg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:vg,color_vertex:xg,common:_g,cube_uv_reflection_fragment:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:bg,emissivemap_fragment:Eg,emissivemap_pars_fragment:wg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Hg,envmap_vertex:Dg,fog_vertex:Ug,fog_pars_vertex:Ig,fog_fragment:Ng,fog_pars_fragment:Fg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:kg,lights_pars_begin:Vg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:jg,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:Kg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:r1,map_particle_pars_fragment:s1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:u1,morphtarget_pars_vertex:h1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:v1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:S1,opaque_fragment:b1,packing:E1,premultiplied_alpha_fragment:w1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:U1,shadowmask_pars_fragment:I1,skinbase_vertex:N1,skinning_pars_vertex:F1,skinning_vertex:z1,skinnormal_vertex:O1,specularmap_fragment:B1,specularmap_pars_fragment:k1,tonemapping_fragment:V1,tonemapping_pars_fragment:H1,transmission_fragment:G1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:j1,background_vert:Z1,background_frag:J1,backgroundCube_vert:K1,backgroundCube_frag:$1,cube_vert:Q1,cube_frag:ev,depth_vert:tv,depth_frag:nv,distanceRGBA_vert:iv,distanceRGBA_frag:rv,equirect_vert:sv,equirect_frag:ov,linedashed_vert:av,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:uv,meshlambert_vert:hv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:vv,meshphong_frag:xv,meshphysical_vert:_v,meshphysical_frag:yv,meshtoon_vert:Mv,meshtoon_frag:Sv,points_vert:bv,points_frag:Ev,shadow_vert:wv,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Rv},Re={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ri={basic:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:En([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:En([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:En([Re.points,Re.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:En([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:En([Re.common,Re.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:En([Re.sprite,Re.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:En([Re.common,Re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:En([Re.lights,Re.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ri.physical={uniforms:En([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const ka={r:0,b:0,g:0},Cr=new pn,Cv=new St;function Pv(n,e,t,i,r,s,o){const a=new Ke(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const S=g(x);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){const S=g(v);S&&(S.isCubeTexture||S.mapping===Jo)?(h===void 0&&(h=new Rt(new nr(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Fs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Cr.copy(v.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(Cr)),h.material.toneMapped=xt.getTransfer(S.colorSpace)!==wt,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Rt(new ln(2,2),new Tn({name:"BackgroundMaterial",uniforms:Fs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xt.getTransfer(S.colorSpace)!==wt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(ka,cp(n)),i.buffers.color.setClear(ka.r,ka.g,ka.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:_,addToRenderList:m,dispose:y}}function Lv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,R,P,F,k){let V=!1;const G=u(F,P,R);s!==G&&(s=G,l(s.object)),V=f(E,F,P,k),V&&g(E,F,P,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(E,R,P,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,R,P){const F=P.wireframe===!0;let k=i[E.id];k===void 0&&(k={},i[E.id]=k);let V=k[R.id];V===void 0&&(V={},k[R.id]=V);let G=V[F];return G===void 0&&(G=d(c()),V[F]=G),G}function d(E){const R=[],P=[],F=[];for(let k=0;k<t;k++)R[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:F,object:E,attributes:{},index:null}}function f(E,R,P,F){const k=s.attributes,V=R.attributes;let G=0;const K=P.getAttributes();for(const X in K)if(K[X].location>=0){const Me=k[X];let D=V[X];if(D===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(D=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(D=E.instanceColor)),Me===void 0||Me.attribute!==D||D&&Me.data!==D.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(E,R,P,F){const k={},V=R.attributes;let G=0;const K=P.getAttributes();for(const X in K)if(K[X].location>=0){let Me=V[X];Me===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(Me=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(Me=E.instanceColor));const D={};D.attribute=Me,Me&&Me.data&&(D.data=Me.data),k[X]=D,G++}s.attributes=k,s.attributesNum=G,s.index=F}function _(){const E=s.newAttributes;for(let R=0,P=E.length;R<P;R++)E[R]=0}function m(E){p(E,0)}function p(E,R){const P=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;P[E]=1,F[E]===0&&(n.enableVertexAttribArray(E),F[E]=1),k[E]!==R&&(n.vertexAttribDivisor(E,R),k[E]=R)}function y(){const E=s.newAttributes,R=s.enabledAttributes;for(let P=0,F=R.length;P<F;P++)R[P]!==E[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function x(E,R,P,F,k,V,G){G===!0?n.vertexAttribIPointer(E,R,P,k,V):n.vertexAttribPointer(E,R,P,F,k,V)}function v(E,R,P,F){_();const k=F.attributes,V=P.getAttributes(),G=R.defaultAttributeValues;for(const K in V){const X=V[K];if(X.location>=0){let ue=k[K];if(ue===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor)),ue!==void 0){const Me=ue.normalized,D=ue.itemSize,$=e.get(ue);if($===void 0)continue;const Se=$.buffer,Te=$.type,Ee=$.bytesPerElement,Y=Te===n.INT||Te===n.UNSIGNED_INT||ue.gpuType===Ql;if(ue.isInterleavedBufferAttribute){const ee=ue.data,ve=ee.stride,de=ue.offset;if(ee.isInstancedInterleavedBuffer){for(let Ue=0;Ue<X.locationSize;Ue++)p(X.location+Ue,ee.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let Ue=0;Ue<X.locationSize;Ue++)x(X.location+Ue,D/X.locationSize,Te,Me,ve*Ee,(de+D/X.locationSize*Ue)*Ee,Y)}else{if(ue.isInstancedBufferAttribute){for(let ee=0;ee<X.locationSize;ee++)p(X.location+ee,ue.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ee=0;ee<X.locationSize;ee++)m(X.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let ee=0;ee<X.locationSize;ee++)x(X.location+ee,D/X.locationSize,Te,Me,D*Ee,D/X.locationSize*ee*Ee,Y)}}else if(G!==void 0){const Me=G[K];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(X.location,Me);break;case 3:n.vertexAttrib3fv(X.location,Me);break;case 4:n.vertexAttrib4fv(X.location,Me);break;default:n.vertexAttrib1fv(X.location,Me)}}}}y()}function S(){T();for(const E in i){const R=i[E];for(const P in R){const F=R[P];for(const k in F)h(F[k].object),delete F[k];delete R[P]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const R=i[E.id];for(const P in R){const F=R[P];for(const k in F)h(F[k].object),delete F[k];delete R[P]}delete i[E.id]}function b(E){for(const R in i){const P=i[R];if(P[E.id]===void 0)continue;const F=P[E.id];for(const k in F)h(F[k].object),delete F[k];delete P[E.id]}}function T(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Dv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Uv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Bn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==fi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==li&&!T)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function Iv(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new pr,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:i,x=y*4;let v=p.clippingState||null;c.value=v,v=h(g,d,x,f);for(let S=0;S!==x;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Nv(n){let e=new WeakMap;function t(o,a){return a===ul?o.mapping=Wr:a===hl&&(o.mapping=Xr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ul||a===hl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new fp(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ws=4,Lf=[.125,.215,.35,.446,.526,.582],Fr=20,tu=new bh,Df=new Ke;let nu=null,iu=0,ru=0,su=!1;const Nr=(1+Math.sqrt(5))/2,bs=1/Nr,Uf=[new N(-Nr,bs,0),new N(Nr,bs,0),new N(-bs,0,Nr),new N(bs,0,Nr),new N(0,Nr,-bs),new N(0,Nr,bs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Fv=new N;class Lu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Fv}=s;nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,ru),this._renderer.xr.enabled=su,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:$r,format:Bn,colorSpace:qr,depthBuffer:!1},r=If(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(s)),this._blurMaterial=Ov(s,e,t)}return r}_compileMaterial(e){const t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,i,r,s){const c=new zn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Df),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new Ct({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new Rt(new nr,_);let p=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(Df),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));const S=this._cubeSize;Va(r,v*S,x>2?S:0,S,S),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Wr||e.mapping===Xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Va(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,tu)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uf[(r-s-1)%Uf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Rt(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fr-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Fr;m>Fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);const p=[];let y=0;for(let b=0;b<Fr;++b){const T=b/_,M=Math.exp(-T*T/2);p.push(M),b===0?y+=M:b<m&&(y+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const v=this._sizeLods[r],S=3*v*(r>x-ws?r-x+ws:0),w=4*(this._cubeSize-v);Va(t,S,w,3*v,2*v),c.setRenderTarget(t),c.render(u,tu)}}function zv(n){const e=[],t=[],i=[];let r=n;const s=n-ws+1+Lf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ws?c=Lf[o-n+ws-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,T=w>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];y.set(M,_*g*w),x.set(d,m*g*w);const E=[w,w,w,w,w,w];v.set(E,p*g*w)}const S=new bt;S.setAttribute("position",new Mn(y,_)),S.setAttribute("uv",new Mn(x,m)),S.setAttribute("faceIndex",new Mn(v,p)),e.push(S),r>ws&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function If(n,e,t){const i=new yr(n,e,t);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Va(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ov(n,e,t){const i=new Float32Array(Fr),r=new N(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Nf(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ff(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Bv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ul||c===hl,h=c===Wr||c===Xr;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Lu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Lu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function kv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Oo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vv(n,e,t,i){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const S=y[x+0],w=y[x+1],b=y[x+2];d.push(S,w,w,b,b,S)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const S=x+0,w=x+1,b=x+2;d.push(S,w,w,b,b,S)}}else return;const m=new(np(d)?oh:sh)(d,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wv(n,e,t){const i=new WeakMap,r=new Ft;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let E=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let S=a.attributes.position.count*v,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*w*4*u),T=new ih(b,S,w,u);T.type=li,T.needsUpdate=!0;const M=v*4;for(let R=0;R<u;R++){const P=p[R],F=y[R],k=x[R],V=S*w*4*R;for(let G=0;G<P.count;G++){const K=G*M;g===!0&&(r.fromBufferAttribute(P,G),b[V+K+0]=r.x,b[V+K+1]=r.y,b[V+K+2]=r.z,b[V+K+3]=0),_===!0&&(r.fromBufferAttribute(F,G),b[V+K+4]=r.x,b[V+K+5]=r.y,b[V+K+6]=r.z,b[V+K+7]=0),m===!0&&(r.fromBufferAttribute(k,G),b[V+K+8]=r.x,b[V+K+9]=r.y,b[V+K+10]=r.z,b[V+K+11]=k.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new be(S,w)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Xv(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Up=new nn,zf=new hh(1,1),Ip=new ih,Np=new op,Fp=new lh,Of=[],Bf=[],kf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function qs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Of[r];if(s===void 0&&(s=new Float32Array(r),Of[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gc(n,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function Jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),sn(t,i)}}function Kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;Vf.set(i),n.uniformMatrix3fv(this.addr,!1,Vf),sn(t,i)}}function $v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),sn(t,i)}}function Qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function ix(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function ax(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(zf.compareFunction=th,s=zf):s=Up,t.setTexture2D(e||s,r)}function lx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Np,r)}function cx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Fp,r)}function ux(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ip,r)}function hx(n){switch(n){case 5126:return qv;case 35664:return Yv;case 35665:return jv;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return $v;case 5124:case 35670:return Qv;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return rx;case 36295:return sx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(n,e){n.uniform1fv(this.addr,e)}function dx(n,e){const t=qs(e,this.size,2);n.uniform2fv(this.addr,t)}function px(n,e){const t=qs(e,this.size,3);n.uniform3fv(this.addr,t)}function mx(n,e){const t=qs(e,this.size,4);n.uniform4fv(this.addr,t)}function gx(n,e){const t=qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vx(n,e){const t=qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xx(n,e){const t=qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _x(n,e){n.uniform1iv(this.addr,e)}function yx(n,e){n.uniform2iv(this.addr,e)}function Mx(n,e){n.uniform3iv(this.addr,e)}function Sx(n,e){n.uniform4iv(this.addr,e)}function bx(n,e){n.uniform1uiv(this.addr,e)}function Ex(n,e){n.uniform2uiv(this.addr,e)}function wx(n,e){n.uniform3uiv(this.addr,e)}function Tx(n,e){n.uniform4uiv(this.addr,e)}function Ax(n,e,t){const i=this.cache,r=e.length,s=gc(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Up,s[o])}function Rx(n,e,t){const i=this.cache,r=e.length,s=gc(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Np,s[o])}function Cx(n,e,t){const i=this.cache,r=e.length,s=gc(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Fp,s[o])}function Px(n,e,t){const i=this.cache,r=e.length,s=gc(t,r);rn(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ip,s[o])}function Lx(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return vx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Ex;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}class Dx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}}class Ux{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}}class Ix{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ou=/(\w+)(\])?(\[|\.)?/g;function Gf(n,e){n.seq.push(e),n.map[e.id]=e}function Nx(n,e,t){const i=n.name,r=i.length;for(ou.lastIndex=0;;){const s=ou.exec(i),o=ou.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Gf(t,l===void 0?new Dx(a,n,e):new Ux(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ix(a),Gf(t,u)),t=u}}}class Ka{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Nx(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Wf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Fx=37297;let zx=0;function Ox(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Xf=new ct;function Bx(n){xt._getMatrix(Xf,xt.workingColorSpace,n);const e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Io:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ox(n.getShaderSource(e),a)}else return s}function kx(n,e){const t=Bx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vx(n,e){let t;switch(e){case Od:t="Linear";break;case Bd:t="Reinhard";break;case kd:t="Cineon";break;case Vd:t="ACESFilmic";break;case Gd:t="AgX";break;case Wd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ha=new N;function Hx(){xt.getLuminanceCoefficients(Ha);const n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Wx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xo(n){return n!==""}function Yf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(qx,jx)}const Yx=new Map;function jx(n,e){let t=ht[e];if(t===void 0){const i=Yx.get(e);if(i!==void 0)t=ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}const Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(Zx,Jx)}function Jx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Kx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function $x(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wr:case Xr:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xr&&(e="ENVMAP_MODE_REFRACTION"),e}function e_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function t_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function n_(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Kx(t),l=$x(t),h=Qx(t),u=e_(t),d=t_(t),f=Gx(t),g=Wx(s),_=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?ht.tonemapping_pars_fragment:"",t.toneMapping!==qi?Vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,kx("linearToOutputTexel",t.outputColorSpace),Hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Du(o),o=Yf(o,t),o=jf(o,t),a=Du(a),a=Yf(a,t),a=jf(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,v=y+p+a,S=Wf(r,r.VERTEX_SHADER,x),w=Wf(r,r.FRAGMENT_SHADER,v);r.attachShader(_,S),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(R){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",F=r.getShaderInfoLog(S)||"",k=r.getShaderInfoLog(w)||"",V=P.trim(),G=F.trim(),K=k.trim();let X=!0,ue=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,S,w);else{const Me=qf(r,S,"vertex"),D=qf(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Me+`
`+D)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||K==="")&&(ue=!1);ue&&(R.diagnostics={runnable:X,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(S),r.deleteShader(w),T=new Ka(r,_),M=Xx(r,_)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,Fx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let i_=0;class r_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new s_(e),t.set(e,i)),i}}class s_{constructor(e){this.id=i_++,this.code=e,this.usedTimes=0}}function o_(n,e,t,i,r,s,o){const a=new rh,c=new r_,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,R,P,F){const k=P.fog,V=F.geometry,G=M.isMeshStandardMaterial?P.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),X=K&&K.mapping===Jo?K.image.height:null,ue=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,D=Me!==void 0?Me.length:0;let $=0;V.morphAttributes.position!==void 0&&($=1),V.morphAttributes.normal!==void 0&&($=2),V.morphAttributes.color!==void 0&&($=3);let Se,Te,Ee,Y;if(ue){const gt=ri[ue];Se=gt.vertexShader,Te=gt.fragmentShader}else Se=M.vertexShader,Te=M.fragmentShader,c.update(M),Ee=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);const ee=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),de=F.isInstancedMesh===!0,Ue=F.isBatchedMesh===!0,et=!!M.map,$e=!!M.matcap,I=!!K,it=!!M.aoMap,_e=!!M.lightMap,he=!!M.bumpMap,ye=!!M.normalMap,Je=!!M.displacementMap,Le=!!M.emissiveMap,Xe=!!M.metalnessMap,Mt=!!M.roughnessMap,_t=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,W=M.iridescence>0,te=M.sheen>0,oe=M.transmission>0,Z=_t&&!!M.anisotropyMap,Oe=L&&!!M.clearcoatMap,me=L&&!!M.clearcoatNormalMap,Ve=L&&!!M.clearcoatRoughnessMap,He=W&&!!M.iridescenceMap,ce=W&&!!M.iridescenceThicknessMap,ge=te&&!!M.sheenColorMap,Be=te&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Ae=!!M.specularColorMap,rt=!!M.specularIntensityMap,z=oe&&!!M.transmissionMap,ae=oe&&!!M.thicknessMap,pe=!!M.gradientMap,Ne=!!M.alphaMap,le=M.alphaTest>0,re=!!M.alphaHash,Fe=!!M.extensions;let nt=qi;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(nt=n.toneMapping);const Et={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:Te,defines:M.defines,customVertexShaderID:Ee,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&F._colorsTexture!==null,instancing:de,instancingColor:de&&F.instanceColor!==null,instancingMorph:de&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:qr,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:$e,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:X,aoMap:it,lightMap:_e,bumpMap:he,normalMap:ye,displacementMap:d&&Je,emissiveMap:Le,normalMapObjectSpace:ye&&M.normalMapType===jd,normalMapTangentSpace:ye&&M.normalMapType===eh,metalnessMap:Xe,roughnessMap:Mt,anisotropy:_t,anisotropyMap:Z,clearcoat:L,clearcoatMap:Oe,clearcoatNormalMap:me,clearcoatRoughnessMap:Ve,dispersion:A,iridescence:W,iridescenceMap:He,iridescenceThicknessMap:ce,sheen:te,sheenColorMap:ge,sheenRoughnessMap:Be,specularMap:ke,specularColorMap:Ae,specularIntensityMap:rt,transmission:oe,transmissionMap:z,thicknessMap:ae,gradientMap:pe,opaque:M.transparent===!1&&M.blending===kr&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:le,alphaHash:re,combine:M.combine,mapUv:et&&_(M.map.channel),aoMapUv:it&&_(M.aoMap.channel),lightMapUv:_e&&_(M.lightMap.channel),bumpMapUv:he&&_(M.bumpMap.channel),normalMapUv:ye&&_(M.normalMap.channel),displacementMapUv:Je&&_(M.displacementMap.channel),emissiveMapUv:Le&&_(M.emissiveMap.channel),metalnessMapUv:Xe&&_(M.metalnessMap.channel),roughnessMapUv:Mt&&_(M.roughnessMap.channel),anisotropyMapUv:Z&&_(M.anisotropyMap.channel),clearcoatMapUv:Oe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(M.sheenRoughnessMap.channel),specularMapUv:ke&&_(M.specularMap.channel),specularColorMapUv:Ae&&_(M.specularColorMap.channel),specularIntensityMapUv:rt&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:ae&&_(M.thicknessMap.channel),alphaMapUv:Ne&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ye||_t),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(et||Ne),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:$,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&xt.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:Le&&M.emissiveMap.isVideoTexture===!0&&xt.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qt,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)E.push(R),E.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(E,M),x(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const E=g[M.type];let R;if(E){const P=ri[E];R=up.clone(P.uniforms)}else R=M.uniforms;return R}function S(M,E){let R;for(let P=0,F=h.length;P<F;P++){const k=h[P];if(k.cacheKey===E){R=k,++R.usedTimes;break}}return R===void 0&&(R=new n_(n,E,M,s),h.push(R)),R}function w(M){if(--M.usedTimes===0){const E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function b(M){c.remove(M)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:T}}function a_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function l_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $f(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||l_),i.length>1&&i.sort(d||Kf),r.length>1&&r.sort(d||Kf)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function c_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new $f,n.set(i,[o])):r>=s.length?(o=new $f,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ke};break;case"SpotLight":t={position:new N,direction:new N,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function h_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let f_=0;function d_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p_(n){const e=new u_,t=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const r=new N,s=new St,o=new St;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,x=0,v=0,S=0,w=0,b=0;l.sort(d_);for(let M=0,E=l.length;M<E;M++){const R=l[M],P=R.color,F=R.intensity,k=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*F,u+=P.g*F,d+=P.b*F;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],F);b++}else if(R.isDirectionalLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,X=t.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=G,f++}else if(R.isSpotLight){const G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(P).multiplyScalar(F),G.distance=k,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[_]=G;const K=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,K.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[_]=K.matrix,R.castShadow){const X=t.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=V,v++}_++}else if(R.isRectAreaLight){const G=e.get(R);G.color.copy(P).multiplyScalar(F),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const K=R.shadow,X=t.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=G,g++}else if(R.isHemisphereLight){const G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(F),G.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==x||T.numSpotShadows!==v||T.numSpotMaps!==S||T.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=b,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=x,T.numSpotShadows=v,T.numSpotMaps=S,T.numLightProbes=b,i.version=f_++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Qf(n){const e=new p_(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function m_(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Qf(n),e.set(r,[a])):s>=o.length?(a=new Qf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function x_(n,e,t){let i=new lc;const r=new be,s=new be,o=new Ft,a=new wp({depthPacking:Yd}),c=new Tp,l={},h=t.maxTextureSize,u={[Ji]:kt,[kt]:Ji,[Qt]:Qt},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:g_,fragmentShader:v_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new bt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let p=this.type;this.render=function(w,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ci),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const F=p!==bi&&this.type===bi,k=p===bi&&this.type!==bi;for(let V=0,G=w.length;V<G;V++){const K=w[V],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const ue=X.getFrameExtents();if(r.multiply(ue),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ue.x),r.x=s.x*ue.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ue.y),r.y=s.y*ue.y,X.mapSize.y=s.y)),X.map===null||F===!0||k===!0){const D=this.type!==bi?{minFilter:Pn,magFilter:Pn}:{};X.map!==null&&X.map.dispose(),X.map=new yr(r.x,r.y,D),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const Me=X.getViewportCount();for(let D=0;D<Me;D++){const $=X.getViewport(D);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),P.viewport(o),X.updateMatrices(K,D),i=X.getFrustum(),v(b,T,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===bi&&y(X,T),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,E,R)};function y(w,b){const T=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yr(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,T,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,T,f,_,null)}function x(w,b,T,M){let E=null;const R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)E=R;else if(E=T.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const P=E.uuid,F=b.uuid;let k=l[P];k===void 0&&(k={},l[P]=k);let V=k[F];V===void 0&&(V=E.clone(),k[F]=V,b.addEventListener("dispose",S)),E=V}if(E.visible=b.visible,E.wireframe=b.wireframe,M===bi?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:u[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=n.properties.get(E);P.light=T}return E}function v(w,b,T,M,E){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===bi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const F=e.update(w),k=w.material;if(Array.isArray(k)){const V=F.groups;for(let G=0,K=V.length;G<K;G++){const X=V[G],ue=k[X.materialIndex];if(ue&&ue.visible){const Me=x(w,ue,M,E);w.onBeforeShadow(n,w,b,T,F,Me,X),n.renderBufferDirect(T,null,F,Me,w,X),w.onAfterShadow(n,w,b,T,F,Me,X)}}}else if(k.visible){const V=x(w,k,M,E);w.onBeforeShadow(n,w,b,T,F,V,null),n.renderBufferDirect(T,null,F,V,w,null),w.onAfterShadow(n,w,b,T,F,V,null)}}const P=w.children;for(let F=0,k=P.length;F<k;F++)v(P[F],b,T,M,E)}function S(w){w.target.removeEventListener("dispose",S);for(const T in l){const M=l[T],E=w.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const __={[rl]:Do,[sl]:ll,[ol]:cl,[xr]:al,[Do]:rl,[ll]:sl,[cl]:ol,[al]:xr};function y_(n,e){function t(){let z=!1;const ae=new Ft;let pe=null;const Ne=new Ft(0,0,0,0);return{setMask:function(le){pe!==le&&!z&&(n.colorMask(le,le,le,le),pe=le)},setLocked:function(le){z=le},setClear:function(le,re,Fe,nt,Et){Et===!0&&(le*=nt,re*=nt,Fe*=nt),ae.set(le,re,Fe,nt),Ne.equals(ae)===!1&&(n.clearColor(le,re,Fe,nt),Ne.copy(ae))},reset:function(){z=!1,pe=null,Ne.set(-1,0,0,0)}}}function i(){let z=!1,ae=!1,pe=null,Ne=null,le=null;return{setReversed:function(re){if(ae!==re){const Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ae=re;const nt=le;le=null,this.setClear(nt)}},getReversed:function(){return ae},setTest:function(re){re?ee(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(re){pe!==re&&!z&&(n.depthMask(re),pe=re)},setFunc:function(re){if(ae&&(re=__[re]),Ne!==re){switch(re){case rl:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case ol:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=re}},setLocked:function(re){z=re},setClear:function(re){le!==re&&(ae&&(re=1-re),n.clearDepth(re),le=re)},reset:function(){z=!1,pe=null,Ne=null,le=null,ae=!1}}}function r(){let z=!1,ae=null,pe=null,Ne=null,le=null,re=null,Fe=null,nt=null,Et=null;return{setTest:function(gt){z||(gt?ee(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(gt){ae!==gt&&!z&&(n.stencilMask(gt),ae=gt)},setFunc:function(gt,mi,Zt){(pe!==gt||Ne!==mi||le!==Zt)&&(n.stencilFunc(gt,mi,Zt),pe=gt,Ne=mi,le=Zt)},setOp:function(gt,mi,Zt){(re!==gt||Fe!==mi||nt!==Zt)&&(n.stencilOp(gt,mi,Zt),re=gt,Fe=mi,nt=Zt)},setLocked:function(gt){z=gt},setClear:function(gt){Et!==gt&&(n.clearStencil(gt),Et=gt)},reset:function(){z=!1,ae=null,pe=null,Ne=null,le=null,re=null,Fe=null,nt=null,Et=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,S=null,w=null,b=new Ke(0,0,0),T=0,M=!1,E=null,R=null,P=null,F=null,k=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let ue=null,Me={};const D=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),Se=new Ft().fromArray(D),Te=new Ft().fromArray($);function Ee(z,ae,pe,Ne){const le=new Uint8Array(4),re=n.createTexture();n.bindTexture(z,re),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<pe;Fe++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ae+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return re}const Y={};Y[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(xr),he(!1),ye(Mu),ee(n.CULL_FACE),it(Ci);function ee(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function ve(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function de(z,ae){return u[z]!==ae?(n.bindFramebuffer(z,ae),u[z]=ae,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ue(z,ae){let pe=f,Ne=!1;if(z){pe=d.get(ae),pe===void 0&&(pe=[],d.set(ae,pe));const le=z.textures;if(pe.length!==le.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Fe=le.length;re<Fe;re++)pe[re]=n.COLOR_ATTACHMENT0+re;pe.length=le.length,Ne=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(pe)}function et(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const $e={[mr]:n.FUNC_ADD,[yd]:n.FUNC_SUBTRACT,[Md]:n.FUNC_REVERSE_SUBTRACT};$e[Sd]=n.MIN,$e[bd]=n.MAX;const I={[Ed]:n.ZERO,[Wu]:n.ONE,[wd]:n.SRC_COLOR,[il]:n.SRC_ALPHA,[Ld]:n.SRC_ALPHA_SATURATE,[Cd]:n.DST_COLOR,[Ad]:n.DST_ALPHA,[Td]:n.ONE_MINUS_SRC_COLOR,[Lo]:n.ONE_MINUS_SRC_ALPHA,[Pd]:n.ONE_MINUS_DST_COLOR,[Rd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Id]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function it(z,ae,pe,Ne,le,re,Fe,nt,Et,gt){if(z===Ci){_===!0&&(ve(n.BLEND),_=!1);return}if(_===!1&&(ee(n.BLEND),_=!0),z!==Gu){if(z!==m||gt!==M){if((p!==mr||v!==mr)&&(n.blendEquation(n.FUNC_ADD),p=mr,v=mr),gt)switch(z){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,x=null,S=null,w=null,b.set(0,0,0),T=0,m=z,M=gt}return}le=le||ae,re=re||pe,Fe=Fe||Ne,(ae!==p||le!==v)&&(n.blendEquationSeparate($e[ae],$e[le]),p=ae,v=le),(pe!==y||Ne!==x||re!==S||Fe!==w)&&(n.blendFuncSeparate(I[pe],I[Ne],I[re],I[Fe]),y=pe,x=Ne,S=re,w=Fe),(nt.equals(b)===!1||Et!==T)&&(n.blendColor(nt.r,nt.g,nt.b,Et),b.copy(nt),T=Et),m=z,M=!1}function _e(z,ae){z.side===Qt?ve(n.CULL_FACE):ee(n.CULL_FACE);let pe=z.side===kt;ae&&(pe=!pe),he(pe),z.blending===kr&&z.transparent===!1?it(Ci):it(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(z){E!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),E=z)}function ye(z){z!==vd?(ee(n.CULL_FACE),z!==R&&(z===Mu?n.cullFace(n.BACK):z===xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),R=z}function Je(z){z!==P&&(G&&n.lineWidth(z),P=z)}function Le(z,ae,pe){z?(ee(n.POLYGON_OFFSET_FILL),(F!==ae||k!==pe)&&(n.polygonOffset(ae,pe),F=ae,k=pe)):ve(n.POLYGON_OFFSET_FILL)}function Xe(z){z?ee(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Mt(z){z===void 0&&(z=n.TEXTURE0+V-1),ue!==z&&(n.activeTexture(z),ue=z)}function _t(z,ae,pe){pe===void 0&&(ue===null?pe=n.TEXTURE0+V-1:pe=ue);let Ne=Me[pe];Ne===void 0&&(Ne={type:void 0,texture:void 0},Me[pe]=Ne),(Ne.type!==z||Ne.texture!==ae)&&(ue!==pe&&(n.activeTexture(pe),ue=pe),n.bindTexture(z,ae||Y[z]),Ne.type=z,Ne.texture=ae)}function L(){const z=Me[ue];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(z){Se.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Se.copy(z))}function Be(z){Te.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Te.copy(z))}function ke(z,ae){let pe=l.get(ae);pe===void 0&&(pe=new WeakMap,l.set(ae,pe));let Ne=pe.get(z);Ne===void 0&&(Ne=n.getUniformBlockIndex(ae,z.name),pe.set(z,Ne))}function Ae(z,ae){const Ne=l.get(ae).get(z);c.get(ae)!==Ne&&(n.uniformBlockBinding(ae,Ne,z.__bindingPointIndex),c.set(ae,Ne))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,Me={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,S=null,w=null,b=new Ke(0,0,0),T=0,M=!1,E=null,R=null,P=null,F=null,k=null,Se.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:ve,bindFramebuffer:de,drawBuffers:Ue,useProgram:et,setBlending:it,setMaterial:_e,setFlipSided:he,setCullFace:ye,setLineWidth:Je,setPolygonOffset:Le,setScissorTest:Xe,activeTexture:Mt,bindTexture:_t,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:He,texImage3D:ce,updateUBOMapping:ke,uniformBlockBinding:Ae,texStorage2D:me,texStorage3D:Ve,texSubImage2D:te,texSubImage3D:oe,compressedTexSubImage2D:Z,compressedTexSubImage3D:Oe,scissor:ge,viewport:Be,reset:rt}}function M_(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return f?new OffscreenCanvas(L,A):zo("canvas")}function _(L,A,W){let te=1;const oe=_t(L);if((oe.width>W||oe.height>W)&&(te=W/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(te*oe.width),Oe=Math.floor(te*oe.height);u===void 0&&(u=g(Z,Oe));const me=A?g(Z,Oe):u;return me.width=Z,me.height=Oe,me.getContext("2d").drawImage(L,0,0,Z,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Z+"x"+Oe+")."),me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,A,W,te,oe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=A;if(A===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),A===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),A===n.RGBA){const Oe=oe?Io:xt.getTransfer(te);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=Oe===wt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(L,A){let W;return L?A===null||A===_r||A===Us?W=n.DEPTH24_STENCIL8:A===li?W=n.DEPTH32F_STENCIL8:A===Ds&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_r||A===Us?W=n.DEPTH_COMPONENT24:A===li?W=n.DEPTH_COMPONENT32F:A===Ds&&(W=n.DEPTH_COMPONENT16),W}function S(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==wn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){const A=L.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&h.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),E(A)}function T(L){const A=i.get(L);if(A.__webglInit===void 0)return;const W=L.source,te=d.get(W);if(te){const oe=te[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(L),Object.keys(te).length===0&&d.delete(W)}i.remove(L)}function M(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const W=L.source,te=d.get(W);delete te[A.__cacheKey],o.memory.textures--}function E(L){const A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let oe=0;oe<A.__webglFramebuffer[te].length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[te][oe]);else n.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)n.deleteFramebuffer(A.__webglFramebuffer[te]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const W=L.textures;for(let te=0,oe=W.length;te<oe;te++){const Z=i.get(W[te]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(W[te])}i.remove(L)}let R=0;function P(){R=0}function F(){const L=R;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),R+=1,L}function k(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function V(L,A){const W=i.get(L);if(L.isVideoTexture&&Xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){const te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,L,A);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function G(L,A){const W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){Y(W,L,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function K(L,A){const W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){Y(W,L,A);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function X(L,A){const W=i.get(L);if(L.version>0&&W.__version!==L.version){ee(W,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}const ue={[Ki]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},Me={[Pn]:n.NEAREST,[Xd]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},D={[Zd]:n.NEVER,[tp]:n.ALWAYS,[Jd]:n.LESS,[th]:n.LEQUAL,[Kd]:n.EQUAL,[ep]:n.GEQUAL,[$d]:n.GREATER,[Qd]:n.NOTEQUAL};function $(L,A){if(A.type===li&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===wn||A.magFilter===ja||A.magFilter===go||A.magFilter===Xi||A.minFilter===wn||A.minFilter===ja||A.minFilter===go||A.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ue[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ue[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ue[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Me[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Me[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,D[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==go&&A.minFilter!==Xi||A.type===li&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Se(L,A){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));const te=A.source;let oe=d.get(te);oe===void 0&&(oe={},d.set(te,oe));const Z=k(A);if(Z!==L.__cacheKey){oe[Z]===void 0&&(oe[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[Z].usedTimes++;const Oe=oe[L.__cacheKey];Oe!==void 0&&(oe[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(A)),L.__cacheKey=Z,L.__webglTexture=oe[Z].texture}return W}function Te(L,A,W){return Math.floor(Math.floor(L/W)/A)}function Ee(L,A,W,te){const Z=L.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,te,A.data);else{Z.sort((ce,ge)=>ce.start-ge.start);let Oe=0;for(let ce=1;ce<Z.length;ce++){const ge=Z[Oe],Be=Z[ce],ke=ge.start+ge.count,Ae=Te(Be.start,A.width,4),rt=Te(ge.start,A.width,4);Be.start<=ke+1&&Ae===rt&&Te(Be.start+Be.count-1,A.width,4)===Ae?ge.count=Math.max(ge.count,Be.start+Be.count-ge.start):(++Oe,Z[Oe]=Be)}Z.length=Oe+1;const me=n.getParameter(n.UNPACK_ROW_LENGTH),Ve=n.getParameter(n.UNPACK_SKIP_PIXELS),He=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ce=0,ge=Z.length;ce<ge;ce++){const Be=Z[ce],ke=Math.floor(Be.start/4),Ae=Math.ceil(Be.count/4),rt=ke%A.width,z=Math.floor(ke/A.width),ae=Ae,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,rt,z,ae,pe,W,te,A.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,He)}}function Y(L,A,W){let te=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=n.TEXTURE_3D);const oe=Se(L,A),Z=A.source;t.bindTexture(te,L.__webglTexture,n.TEXTURE0+W);const Oe=i.get(Z);if(Z.version!==Oe.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);const me=xt.getPrimaries(xt.workingColorSpace),Ve=A.colorSpace===Hi?null:xt.getPrimaries(A.colorSpace),He=A.colorSpace===Hi||me===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ce=_(A.image,!1,r.maxTextureSize);ce=Mt(A,ce);const ge=s.convert(A.format,A.colorSpace),Be=s.convert(A.type);let ke=x(A.internalFormat,ge,Be,A.colorSpace,A.isVideoTexture);$(te,A);let Ae;const rt=A.mipmaps,z=A.isVideoTexture!==!0,ae=Oe.__version===void 0||oe===!0,pe=Z.dataReady,Ne=S(A,ce);if(A.isDepthTexture)ke=v(A.format===Ns,A.type),ae&&(z?t.texStorage2D(n.TEXTURE_2D,1,ke,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,ke,ce.width,ce.height,0,ge,Be,null));else if(A.isDataTexture)if(rt.length>0){z&&ae&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,rt[0].width,rt[0].height);for(let le=0,re=rt.length;le<re;le++)Ae=rt[le],z?pe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ae.width,Ae.height,ge,Be,Ae.data):t.texImage2D(n.TEXTURE_2D,le,ke,Ae.width,Ae.height,0,ge,Be,Ae.data);A.generateMipmaps=!1}else z?(ae&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,ce.width,ce.height),pe&&Ee(A,ce,ge,Be)):t.texImage2D(n.TEXTURE_2D,0,ke,ce.width,ce.height,0,ge,Be,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,rt[0].width,rt[0].height,ce.depth);for(let le=0,re=rt.length;le<re;le++)if(Ae=rt[le],A.format!==Bn)if(ge!==null)if(z){if(pe)if(A.layerUpdates.size>0){const Fe=Pf(Ae.width,Ae.height,A.format,A.type);for(const nt of A.layerUpdates){const Et=Ae.data.subarray(nt*Fe/Ae.data.BYTES_PER_ELEMENT,(nt+1)*Fe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,nt,Ae.width,Ae.height,1,ge,Et)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ae.width,Ae.height,ce.depth,ge,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ke,Ae.width,Ae.height,ce.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ae.width,Ae.height,ce.depth,ge,Be,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ke,Ae.width,Ae.height,ce.depth,0,ge,Be,Ae.data)}else{z&&ae&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,rt[0].width,rt[0].height);for(let le=0,re=rt.length;le<re;le++)Ae=rt[le],A.format!==Bn?ge!==null?z?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Ae.width,Ae.height,ge,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ke,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?pe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ae.width,Ae.height,ge,Be,Ae.data):t.texImage2D(n.TEXTURE_2D,le,ke,Ae.width,Ae.height,0,ge,Be,Ae.data)}else if(A.isDataArrayTexture)if(z){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,ce.width,ce.height,ce.depth),pe)if(A.layerUpdates.size>0){const le=Pf(ce.width,ce.height,A.format,A.type);for(const re of A.layerUpdates){const Fe=ce.data.subarray(re*le/ce.data.BYTES_PER_ELEMENT,(re+1)*le/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ce.width,ce.height,1,ge,Be,Fe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ge,Be,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ce.width,ce.height,ce.depth,0,ge,Be,ce.data);else if(A.isData3DTexture)z?(ae&&t.texStorage3D(n.TEXTURE_3D,Ne,ke,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ge,Be,ce.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ce.width,ce.height,ce.depth,0,ge,Be,ce.data);else if(A.isFramebufferTexture){if(ae)if(z)t.texStorage2D(n.TEXTURE_2D,Ne,ke,ce.width,ce.height);else{let le=ce.width,re=ce.height;for(let Fe=0;Fe<Ne;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,ke,le,re,0,ge,Be,null),le>>=1,re>>=1}}else if(rt.length>0){if(z&&ae){const le=_t(rt[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ke,le.width,le.height)}for(let le=0,re=rt.length;le<re;le++)Ae=rt[le],z?pe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ge,Be,Ae):t.texImage2D(n.TEXTURE_2D,le,ke,ge,Be,Ae);A.generateMipmaps=!1}else if(z){if(ae){const le=_t(ce);t.texStorage2D(n.TEXTURE_2D,Ne,ke,le.width,le.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Be,ce)}else t.texImage2D(n.TEXTURE_2D,0,ke,ge,Be,ce);m(A)&&p(te),Oe.__version=Z.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ee(L,A,W){if(A.image.length!==6)return;const te=Se(L,A),oe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);const Z=i.get(oe);if(oe.version!==Z.__version||te===!0){t.activeTexture(n.TEXTURE0+W);const Oe=xt.getPrimaries(xt.workingColorSpace),me=A.colorSpace===Hi?null:xt.getPrimaries(A.colorSpace),Ve=A.colorSpace===Hi||Oe===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const He=A.isCompressedTexture||A.image[0].isCompressedTexture,ce=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let re=0;re<6;re++)!He&&!ce?ge[re]=_(A.image[re],!0,r.maxCubemapSize):ge[re]=ce?A.image[re].image:A.image[re],ge[re]=Mt(A,ge[re]);const Be=ge[0],ke=s.convert(A.format,A.colorSpace),Ae=s.convert(A.type),rt=x(A.internalFormat,ke,Ae,A.colorSpace),z=A.isVideoTexture!==!0,ae=Z.__version===void 0||te===!0,pe=oe.dataReady;let Ne=S(A,Be);$(n.TEXTURE_CUBE_MAP,A);let le;if(He){z&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,rt,Be.width,Be.height);for(let re=0;re<6;re++){le=ge[re].mipmaps;for(let Fe=0;Fe<le.length;Fe++){const nt=le[Fe];A.format!==Bn?ke!==null?z?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,nt.width,nt.height,ke,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,rt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,nt.width,nt.height,ke,Ae,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,rt,nt.width,nt.height,0,ke,Ae,nt.data)}}}else{if(le=A.mipmaps,z&&ae){le.length>0&&Ne++;const re=_t(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,rt,re.width,re.height)}for(let re=0;re<6;re++)if(ce){z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge[re].width,ge[re].height,ke,Ae,ge[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,rt,ge[re].width,ge[re].height,0,ke,Ae,ge[re].data);for(let Fe=0;Fe<le.length;Fe++){const Et=le[Fe].image[re].image;z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,Et.width,Et.height,ke,Ae,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,rt,Et.width,Et.height,0,ke,Ae,Et.data)}}else{z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,Ae,ge[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,rt,ke,Ae,ge[re]);for(let Fe=0;Fe<le.length;Fe++){const nt=le[Fe];z?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,ke,Ae,nt.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,rt,ke,Ae,nt.image[re])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),Z.__version=oe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ve(L,A,W,te,oe,Z){const Oe=s.convert(W.format,W.colorSpace),me=s.convert(W.type),Ve=x(W.internalFormat,Oe,me,W.colorSpace),He=i.get(A),ce=i.get(W);if(ce.__renderTarget=A,!He.__hasExternalTextures){const ge=Math.max(1,A.width>>Z),Be=Math.max(1,A.height>>Z);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Z,Ve,ge,Be,A.depth,0,Oe,me,null):t.texImage2D(oe,Z,Ve,ge,Be,0,Oe,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Le(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,oe,ce.__webglTexture,0,Je(A)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,oe,ce.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(L,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const te=A.depthTexture,oe=te&&te.isDepthTexture?te.type:null,Z=v(A.stencilBuffer,oe),Oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=Je(A);Le(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Z,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,L)}else{const te=A.textures;for(let oe=0;oe<te.length;oe++){const Z=te[oe],Oe=s.convert(Z.format,Z.colorSpace),me=s.convert(Z.type),Ve=x(Z.internalFormat,Oe,me,Z.colorSpace),He=Je(A);W&&Le(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ve,A.width,A.height):Le(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,Ve,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ve,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);const oe=te.__webglTexture,Z=Je(A);if(A.depthTexture.format===Is)Le(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(A.depthTexture.format===Ns)Le(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function et(L){const A=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const te=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){const oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=te}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const te=L.texture.mipmaps;te&&te.length>0?Ue(A.__webglFramebuffer[0],L):Ue(A.__webglFramebuffer,L)}else if(W){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=n.createRenderbuffer(),de(A.__webglDepthbuffer[te],L,!1);else{const oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Z)}}else{const te=L.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),de(A.__webglDepthbuffer,L,!1);else{const oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(L,A,W){const te=i.get(L);A!==void 0&&ve(te.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&et(L)}function I(L){const A=L.texture,W=i.get(L),te=i.get(A);L.addEventListener("dispose",b);const oe=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Oe=oe.length>1;if(Oe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=A.version,o.memory.textures++),Z){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Ve=0;Ve<A.mipmaps.length;Ve++)W.__webglFramebuffer[me][Ve]=n.createFramebuffer()}else W.__webglFramebuffer[me]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)W.__webglFramebuffer[me]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let me=0,Ve=oe.length;me<Ve;me++){const He=i.get(oe[me]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Le(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<oe.length;me++){const Ve=oe[me];W.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[me]);const He=s.convert(Ve.format,Ve.colorSpace),ce=s.convert(Ve.type),ge=x(Ve.internalFormat,He,ce,Ve.colorSpace,L.isXRRenderTarget===!0),Be=Je(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,ge,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,W.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),de(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),$(n.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ve=0;Ve<A.mipmaps.length;Ve++)ve(W.__webglFramebuffer[me][Ve],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve);else ve(W.__webglFramebuffer[me],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let me=0,Ve=oe.length;me<Ve;me++){const He=oe[me],ce=i.get(He);let ge=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ce.__webglTexture),$(ge,He),ve(W.__webglFramebuffer,L,He,n.COLOR_ATTACHMENT0+me,ge,0),m(He)&&p(ge)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),$(me,A),A.mipmaps&&A.mipmaps.length>0)for(let Ve=0;Ve<A.mipmaps.length;Ve++)ve(W.__webglFramebuffer[Ve],L,A,n.COLOR_ATTACHMENT0,me,Ve);else ve(W.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,me,0);m(A)&&p(me),t.unbindTexture()}L.depthBuffer&&et(L)}function it(L){const A=L.textures;for(let W=0,te=A.length;W<te;W++){const oe=A[W];if(m(oe)){const Z=y(L),Oe=i.get(oe).__webglTexture;t.bindTexture(Z,Oe),p(Z),t.unbindTexture()}}}const _e=[],he=[];function ye(L){if(L.samples>0){if(Le(L)===!1){const A=L.textures,W=L.width,te=L.height;let oe=n.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(L),me=A.length>1;if(me)for(let He=0;He<A.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ve=L.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let He=0;He<A.length;He++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[He]);const ce=i.get(A[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,W,te,0,0,W,te,oe,n.NEAREST),c===!0&&(_e.length=0,he.length=0,_e.push(n.COLOR_ATTACHMENT0+He),L.depthBuffer&&L.resolveDepthBuffer===!1&&(_e.push(Z),he.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,he)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let He=0;He<A.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[He]);const ce=i.get(A[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Je(L){return Math.min(r.maxSamples,L.samples)}function Le(L){const A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xe(L){const A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Mt(L,A){const W=L.colorSpace,te=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==qr&&W!==Hi&&(xt.getTransfer(W)===wt?(te!==Bn||oe!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function _t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=$e,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Le}function zp(n,e){function t(i,r=Hi){let s;const o=xt.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yu)return n.BYTE;if(i===ju)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===_r)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===$u)return n.RGB;if(i===Bn)return n.RGBA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===Ko)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===_o||i===yo||i===Mo||i===So)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===vl||i===xl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gl||i===vl)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===yl||i===Ml||i===Sl||i===bl||i===El||i===wl||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Dl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_l)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ll)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Il||i===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ul)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===zl||i===Ol||i===Bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`;class E_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new fh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Tn({vertexShader:S_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w_ extends Qr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new E_,p={},y=t.getContextAttributes();let x=null,v=null;const S=[],w=[],b=new be;let T=null;const M=new zn;M.viewport=new Ft;const E=new zn;E.viewport=new Ft;const R=[M,E],P=new Lp;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Za,S[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Za,S[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Za,S[Y]=ee),ee.getHandSpace()};function V(Y){const ee=w.indexOf(Y.inputSource);if(ee===-1)return;const ve=S[ee];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,l||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",K);for(let Y=0;Y<S.length;Y++){const ee=w[Y];ee!==null&&(w[Y]=null,S[Y].disconnect(ee))}F=null,k=null,m.reset();for(const Y in p)delete p[Y];e.setRenderTarget(x),f=null,d=null,u=null,r=null,v=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,de=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?Ns:Is,de=y.stencil?Us:_r);const et={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(et),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new yr(d.textureWidth,d.textureHeight,{format:Bn,type:fi,depthTexture:new hh(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new yr(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let ee=0;ee<Y.removed.length;ee++){const ve=Y.removed[ee],de=w.indexOf(ve);de>=0&&(w[de]=null,S[de].disconnect(ve))}for(let ee=0;ee<Y.added.length;ee++){const ve=Y.added[ee];let de=w.indexOf(ve);if(de===-1){for(let et=0;et<S.length;et++)if(et>=w.length){w.push(ve),de=et;break}else if(w[et]===null){w[et]=ve,de=et;break}if(de===-1)break}const Ue=S[de];Ue&&Ue.connect(ve)}}const X=new N,ue=new N;function Me(Y,ee,ve){X.setFromMatrixPosition(ee.matrixWorld),ue.setFromMatrixPosition(ve.matrixWorld);const de=X.distanceTo(ue),Ue=ee.projectionMatrix.elements,et=ve.projectionMatrix.elements,$e=Ue[14]/(Ue[10]-1),I=Ue[14]/(Ue[10]+1),it=(Ue[9]+1)/Ue[5],_e=(Ue[9]-1)/Ue[5],he=(Ue[8]-1)/Ue[0],ye=(et[8]+1)/et[0],Je=$e*he,Le=$e*ye,Xe=de/(-he+ye),Mt=Xe*-he;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Mt),Y.translateZ(Xe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ue[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const _t=$e+Xe,L=I+Xe,A=Je-Mt,W=Le+(de-Mt),te=it*I/L*_t,oe=_e*I/L*_t;Y.projectionMatrix.makePerspective(A,W,te,oe,_t,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function D(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,ve=Y.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),P.near=E.near=M.near=ee,P.far=E.far=M.far=ve,(F!==P.near||k!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,k=P.far),P.layers.mask=Y.layers.mask|6,M.layers.mask=P.layers.mask&3,E.layers.mask=P.layers.mask&5;const de=Y.parent,Ue=P.cameras;D(P,de);for(let et=0;et<Ue.length;et++)D(Ue[et],de);Ue.length===2?Me(P,M,E):P.projectionMatrix.copy(M.projectionMatrix),$(Y,P,de)};function $(Y,ee,ve){ve===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let Se=null;function Te(Y,ee){if(h=ee.getViewerPose(l||o),g=ee,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let de=!1;ve.length!==P.cameras.length&&(P.cameras.length=0,de=!0);for(let I=0;I<ve.length;I++){const it=ve[I];let _e=null;if(f!==null)_e=f.getViewport(it);else{const ye=u.getViewSubImage(d,it);_e=ye.viewport,I===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let he=R[I];he===void 0&&(he=new zn,he.layers.enable(I),he.viewport=new Ft,R[I]=he),he.matrix.fromArray(it.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(it.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_e.x,_e.y,_e.width,_e.height),I===0&&(P.matrix.copy(he.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),de===!0&&P.cameras.push(he)}const Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(ve[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(Ue&&Ue.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<ve.length;I++){const it=ve[I].camera;if(it){let _e=p[it];_e||(_e=new fh,p[it]=_e);const he=u.getCameraImage(it);_e.sourceTexture=he}}}}for(let ve=0;ve<S.length;ve++){const de=w[ve],Ue=S[ve];de!==null&&Ue!==void 0&&Ue.update(de,ee,l||o)}Se&&Se(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Ee=new Dp;Ee.setAnimationLoop(Te),this.setAnimationLoop=function(Y){Se=Y},this.dispose=function(){}}}const Pr=new pn,T_=new St;function A_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,Pr.copy(v),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Pr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function R_(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;i.uniformBlockBinding(y,v)}function l(y,x){let v=r[y.id];v===void 0&&(g(y),v=h(y),r[y.id]=v,y.addEventListener("dispose",m));const S=x.program;i.updateUBOMapping(y,S);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function h(y){const x=u();y.__bindingPointIndex=x;const v=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=r[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,b=v.length;w<b;w++){const T=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,E=T.length;M<E;M++){const R=T[M];if(f(R,w,M,S)===!0){const P=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let V=0;V<F.length;V++){const G=F[V],K=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,P+k,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,v,S){const w=y.value,b=x+"_"+v;if(S[b]===void 0)return typeof w=="number"||typeof w=="boolean"?S[b]=w:S[b]=w.clone(),!0;{const T=S[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return S[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(y){const x=y.uniforms;let v=0;const S=16;for(let b=0,T=x.length;b<T;b++){const M=Array.isArray(x[b])?x[b]:[x[b]];for(let E=0,R=M.length;E<R;E++){const P=M[E],F=Array.isArray(P.value)?P.value:[P.value];for(let k=0,V=F.length;k<V;k++){const G=F[k],K=_(G),X=v%S,ue=X%K.boundary,Me=X+ue;v+=ue,Me!==0&&S-Me<K.storage&&(v+=S-Me),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=K.storage}}}const w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Op{constructor(e={}){const{canvas:t=ip(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=xn;let w=0,b=0,T=null,M=-1,E=null;const R=new Ft,P=new Ft;let F=null;const k=new Ke(0);let V=0,G=t.width,K=t.height,X=1,ue=null,Me=null;const D=new Ft(0,0,G,K),$=new Ft(0,0,G,K);let Se=!1;const Te=new lc;let Ee=!1,Y=!1;const ee=new St,ve=new N,de=new Ft,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function $e(){return T===null?X:1}let I=i;function it(C,B){return t.getContext(C,B)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",le,!1),I===null){const B="webgl2";if(I=it(B,C),I===null)throw it(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _e,he,ye,Je,Le,Xe,Mt,_t,L,A,W,te,oe,Z,Oe,me,Ve,He,ce,ge,Be,ke,Ae,rt;function z(){_e=new kv(I),_e.init(),ke=new zp(I,_e),he=new Uv(I,_e,e,ke),ye=new y_(I,_e),he.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Je=new Gv(I),Le=new a_,Xe=new M_(I,_e,ye,Le,he,ke,Je),Mt=new Nv(v),_t=new Bv(v),L=new Z0(I),Ae=new Lv(I,L),A=new Vv(I,L,Je,Ae),W=new Xv(I,A,L,Je),ce=new Wv(I,he,Xe),me=new Iv(Le),te=new o_(v,Mt,_t,_e,he,Ae,me),oe=new A_(v,Le),Z=new c_,Oe=new m_(_e),He=new Pv(v,Mt,_t,ye,W,f,c),Ve=new x_(v,W,he),rt=new R_(I,Je,he,ye),ge=new Dv(I,_e,Je),Be=new Hv(I,_e,Je),Je.programs=te.programs,v.capabilities=he,v.extensions=_e,v.properties=Le,v.renderLists=Z,v.shadowMap=Ve,v.state=ye,v.info=Je}z();const ae=new w_(v,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(G,K,!1))},this.getSize=function(C){return C.set(G,K)},this.setSize=function(C,B,q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,K=B,t.width=Math.floor(C*X),t.height=Math.floor(B*X),q===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(G*X,K*X).floor()},this.setDrawingBufferSize=function(C,B,q){G=C,K=B,X=q,t.width=Math.floor(C*q),t.height=Math.floor(B*q),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(D)},this.setViewport=function(C,B,q,j){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,B,q,j),ye.viewport(R.copy(D).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy($)},this.setScissor=function(C,B,q,j){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,B,q,j),ye.scissor(P.copy($).multiplyScalar(X).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){ye.setScissorTest(Se=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,q=!0){let j=0;if(C){let U=!1;if(T!==null){const H=T.texture.format;U=H===rc||H===ic||H===nc}if(U){const H=T.texture.type,J=H===fi||H===_r||H===Ds||H===Us||H===ec||H===tc,O=He.getClearColor(),ne=He.getClearAlpha(),xe=O.r,Ye=O.g,ze=O.b;J?(g[0]=xe,g[1]=Ye,g[2]=ze,g[3]=ne,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=xe,_[1]=Ye,_[2]=ze,_[3]=ne,I.clearBufferiv(I.COLOR,0,_))}else j|=I.COLOR_BUFFER_BIT}B&&(j|=I.DEPTH_BUFFER_BIT),q&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",le,!1),He.dispose(),Z.dispose(),Oe.dispose(),Le.dispose(),Mt.dispose(),_t.dispose(),W.dispose(),Ae.dispose(),rt.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Zt),ae.removeEventListener("sessionend",js),gi.stop()};function pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const C=Je.autoReset,B=Ve.enabled,q=Ve.autoUpdate,j=Ve.needsUpdate,U=Ve.type;z(),Je.autoReset=C,Ve.enabled=B,Ve.autoUpdate=q,Ve.needsUpdate=j,Ve.type=U}function le(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function re(C){const B=C.target;B.removeEventListener("dispose",re),Fe(B)}function Fe(C){nt(C),Le.remove(C)}function nt(C){const B=Le.get(C).programs;B!==void 0&&(B.forEach(function(q){te.releaseProgram(q)}),C.isShaderMaterial&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,q,j,U,H){B===null&&(B=Ue);const J=U.isMesh&&U.matrixWorld.determinant()<0,O=Js(C,B,q,j,U);ye.setMaterial(j,J);let ne=q.index,xe=1;if(j.wireframe===!0){if(ne=A.getWireframeAttribute(q),ne===void 0)return;xe=2}const Ye=q.drawRange,ze=q.attributes.position;let we=Ye.start*xe,Ie=(Ye.start+Ye.count)*xe;H!==null&&(we=Math.max(we,H.start*xe),Ie=Math.min(Ie,(H.start+H.count)*xe)),ne!==null?(we=Math.max(we,0),Ie=Math.min(Ie,ne.count)):ze!=null&&(we=Math.max(we,0),Ie=Math.min(Ie,ze.count));const We=Ie-we;if(We<0||We===1/0)return;Ae.setup(U,j,O,q,ne);let Ge,ot=ge;if(ne!==null&&(Ge=L.get(ne),ot=Be,ot.setIndex(Ge)),U.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*$e()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(U.isLine){let Pe=j.linewidth;Pe===void 0&&(Pe=1),ye.setLineWidth(Pe*$e()),U.isLineSegments?ot.setMode(I.LINES):U.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else U.isPoints?ot.setMode(I.POINTS):U.isSprite&&ot.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))ot.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Pe=U._multiDrawStarts,mt=U._multiDrawCounts,ut=U._multiDrawCount,cn=ne?L.get(ne).bytesPerElement:1,xi=Le.get(j).currentProgram.getUniforms();for(let un=0;un<ut;un++)xi.setValue(I,"_gl_DrawID",un),ot.render(Pe[un]/cn,mt[un])}else if(U.isInstancedMesh)ot.renderInstances(we,We,U.count);else if(q.isInstancedBufferGeometry){const Pe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,mt=Math.min(q.instanceCount,Pe);ot.renderInstances(we,We,mt)}else ot.render(we,We)};function Et(C,B,q){C.transparent===!0&&C.side===Qt&&C.forceSinglePass===!1?(C.side=kt,C.needsUpdate=!0,sr(C,B,q),C.side=Ji,C.needsUpdate=!0,sr(C,B,q),C.side=Qt):sr(C,B,q)}this.compile=function(C,B,q=null){q===null&&(q=C),p=Oe.get(q),p.init(B),x.push(p),q.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),C!==q&&C.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const j=new Set;return C.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const H=U.material;if(H)if(Array.isArray(H))for(let J=0;J<H.length;J++){const O=H[J];Et(O,q,U),j.add(O)}else Et(H,q,U),j.add(H)}),p=x.pop(),j},this.compileAsync=function(C,B,q=null){const j=this.compile(C,B,q);return new Promise(U=>{function H(){if(j.forEach(function(J){Le.get(J).currentProgram.isReady()&&j.delete(J)}),j.size===0){U(C);return}setTimeout(H,10)}_e.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let gt=null;function mi(C){gt&&gt(C)}function Zt(){gi.stop()}function js(){gi.start()}const gi=new Dp;gi.setAnimationLoop(mi),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(C){gt=C,ae.setAnimationLoop(C),C===null?gi.stop():gi.start()},ae.addEventListener("sessionstart",Zt),ae.addEventListener("sessionend",js),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,B,T),p=Oe.get(C,x.length),p.init(B),x.push(p),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Te.setFromProjectionMatrix(ee,ci,B.reversedDepth),Y=this.localClippingEnabled,Ee=me.init(this.clippingPlanes,Y),m=Z.get(C,y.length),m.init(),y.push(m),ae.enabled===!0&&ae.isPresenting===!0){const H=v.xr.getDepthSensingMesh();H!==null&&vi(H,B,-1/0,v.sortObjects)}vi(C,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ue,Me),et=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,et&&He.addToRenderList(m,C),this.info.render.frame++,Ee===!0&&me.beginShadows();const q=p.state.shadowsArray;Ve.render(q,C,B),Ee===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,U=m.transmissive;if(p.setupLights(),B.isArrayCamera){const H=B.cameras;if(U.length>0)for(let J=0,O=H.length;J<O;J++){const ne=H[J];Ii(j,U,C,ne)}et&&He.render(C);for(let J=0,O=H.length;J<O;J++){const ne=H[J];ir(m,C,ne,ne.viewport)}}else U.length>0&&Ii(j,U,C,B),et&&He.render(C),ir(m,C,B);T!==null&&b===0&&(Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,B),Ae.resetDefaultState(),M=-1,E=null,x.pop(),x.length>0?(p=x[x.length-1],Ee===!0&&me.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function vi(C,B,q,j){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Te.intersectsSprite(C)){j&&de.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);const J=W.update(C),O=C.material;O.visible&&m.push(C,J,O,q,de.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Te.intersectsObject(C))){const J=W.update(C),O=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),de.copy(C.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),de.copy(J.boundingSphere.center)),de.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(O)){const ne=J.groups;for(let xe=0,Ye=ne.length;xe<Ye;xe++){const ze=ne[xe],we=O[ze.materialIndex];we&&we.visible&&m.push(C,J,we,q,de.z,ze)}}else O.visible&&m.push(C,J,O,q,de.z,null)}}const H=C.children;for(let J=0,O=H.length;J<O;J++)vi(H[J],B,q,j)}function ir(C,B,q,j){const U=C.opaque,H=C.transmissive,J=C.transparent;p.setupLightsView(q),Ee===!0&&me.setGlobalState(v.clippingPlanes,q),j&&ye.viewport(R.copy(j)),U.length>0&&Gn(U,B,q),H.length>0&&Gn(H,B,q),J.length>0&&Gn(J,B,q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ii(C,B,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new yr(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?$r:fi,minFilter:Xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const H=p.state.transmissionRenderTarget[j.id],J=j.viewport||R;H.setSize(J.z*v.transmissionResolutionScale,J.w*v.transmissionResolutionScale);const O=v.getRenderTarget(),ne=v.getActiveCubeFace(),xe=v.getActiveMipmapLevel();v.setRenderTarget(H),v.getClearColor(k),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),et&&He.render(q);const Ye=v.toneMapping;v.toneMapping=qi;const ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ee===!0&&me.setGlobalState(v.clippingPlanes,j),Gn(C,q,j),Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H),_e.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Ie=0,We=B.length;Ie<We;Ie++){const Ge=B[Ie],ot=Ge.object,Pe=Ge.geometry,mt=Ge.material,ut=Ge.group;if(mt.side===Qt&&ot.layers.test(j.layers)){const cn=mt.side;mt.side=kt,mt.needsUpdate=!0,rr(ot,q,j,Pe,mt,ut),mt.side=cn,mt.needsUpdate=!0,we=!0}}we===!0&&(Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H))}v.setRenderTarget(O,ne,xe),v.setClearColor(k,V),ze!==void 0&&(j.viewport=ze),v.toneMapping=Ye}function Gn(C,B,q){const j=B.isScene===!0?B.overrideMaterial:null;for(let U=0,H=C.length;U<H;U++){const J=C[U],O=J.object,ne=J.geometry,xe=J.group;let Ye=J.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),O.layers.test(q.layers)&&rr(O,B,q,ne,Ye,xe)}}function rr(C,B,q,j,U,H){C.onBeforeRender(v,B,q,j,U,H),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),U.onBeforeRender(v,B,q,j,C,H),U.transparent===!0&&U.side===Qt&&U.forceSinglePass===!1?(U.side=kt,U.needsUpdate=!0,v.renderBufferDirect(q,B,j,U,C,H),U.side=Ji,U.needsUpdate=!0,v.renderBufferDirect(q,B,j,U,C,H),U.side=Qt):v.renderBufferDirect(q,B,j,U,C,H),C.onAfterRender(v,B,q,j,U,H)}function sr(C,B,q){B.isScene!==!0&&(B=Ue);const j=Le.get(C),U=p.state.lights,H=p.state.shadowsArray,J=U.state.version,O=te.getParameters(C,U.state,H,B,q),ne=te.getProgramCacheKey(O);let xe=j.programs;j.environment=C.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(C.isMeshStandardMaterial?_t:Mt).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,xe===void 0&&(C.addEventListener("dispose",re),xe=new Map,j.programs=xe);let Ye=xe.get(ne);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===J)return Zs(C,O),Ye}else O.uniforms=te.getUniforms(C),C.onBeforeCompile(O,v),Ye=te.acquireProgram(O,ne),xe.set(ne,Ye),j.uniforms=O.uniforms;const ze=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=me.uniform),Zs(C,O),j.needsLights=is(C),j.lightsStateVersion=J,j.needsLights&&(ze.ambientLightColor.value=U.state.ambient,ze.lightProbe.value=U.state.probe,ze.directionalLights.value=U.state.directional,ze.directionalLightShadows.value=U.state.directionalShadow,ze.spotLights.value=U.state.spot,ze.spotLightShadows.value=U.state.spotShadow,ze.rectAreaLights.value=U.state.rectArea,ze.ltc_1.value=U.state.rectAreaLTC1,ze.ltc_2.value=U.state.rectAreaLTC2,ze.pointLights.value=U.state.point,ze.pointLightShadows.value=U.state.pointShadow,ze.hemisphereLights.value=U.state.hemi,ze.directionalShadowMap.value=U.state.directionalShadowMap,ze.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ze.spotShadowMap.value=U.state.spotShadowMap,ze.spotLightMatrix.value=U.state.spotLightMatrix,ze.spotLightMap.value=U.state.spotLightMap,ze.pointShadowMap.value=U.state.pointShadowMap,ze.pointShadowMatrix.value=U.state.pointShadowMatrix),j.currentProgram=Ye,j.uniformsList=null,Ye}function ts(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=Ka.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Zs(C,B){const q=Le.get(C);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Js(C,B,q,j,U){B.isScene!==!0&&(B=Ue),Xe.resetTextureUnits();const H=B.fog,J=j.isMeshStandardMaterial?B.environment:null,O=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qr,ne=(j.isMeshStandardMaterial?_t:Mt).get(j.envMap||J),xe=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!q.morphAttributes.position,we=!!q.morphAttributes.normal,Ie=!!q.morphAttributes.color;let We=qi;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(We=v.toneMapping);const Ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ot=Ge!==void 0?Ge.length:0,Pe=Le.get(j),mt=p.state.lights;if(Ee===!0&&(Y===!0||C!==E)){const on=C===E&&j.id===M;me.setState(j,C,on)}let ut=!1;j.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==mt.state.version||Pe.outputColorSpace!==O||U.isBatchedMesh&&Pe.batching===!1||!U.isBatchedMesh&&Pe.batching===!0||U.isBatchedMesh&&Pe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Pe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Pe.instancing===!1||!U.isInstancedMesh&&Pe.instancing===!0||U.isSkinnedMesh&&Pe.skinning===!1||!U.isSkinnedMesh&&Pe.skinning===!0||U.isInstancedMesh&&Pe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Pe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Pe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Pe.instancingMorph===!1&&U.morphTexture!==null||Pe.envMap!==ne||j.fog===!0&&Pe.fog!==H||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==me.numPlanes||Pe.numIntersection!==me.numIntersection)||Pe.vertexAlphas!==xe||Pe.vertexTangents!==Ye||Pe.morphTargets!==ze||Pe.morphNormals!==we||Pe.morphColors!==Ie||Pe.toneMapping!==We||Pe.morphTargetsCount!==ot)&&(ut=!0):(ut=!0,Pe.__version=j.version);let cn=Pe.currentProgram;ut===!0&&(cn=sr(j,B,U));let xi=!1,un=!1,ar=!1;const Dt=cn.getUniforms(),hn=Pe.uniforms;if(ye.useProgram(cn.program)&&(xi=!0,un=!0,ar=!0),j.id!==M&&(M=j.id,un=!0),xi||E!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Dt.setValue(I,"projectionMatrix",C.projectionMatrix),Dt.setValue(I,"viewMatrix",C.matrixWorldInverse);const Jt=Dt.map.cameraPosition;Jt!==void 0&&Jt.setValue(I,ve.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&Dt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Dt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,un=!0,ar=!0)}if(U.isSkinnedMesh){Dt.setOptional(I,U,"bindMatrix"),Dt.setOptional(I,U,"bindMatrixInverse");const on=U.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Dt.setValue(I,"boneTexture",on.boneTexture,Xe))}U.isBatchedMesh&&(Dt.setOptional(I,U,"batchingTexture"),Dt.setValue(I,"batchingTexture",U._matricesTexture,Xe),Dt.setOptional(I,U,"batchingIdTexture"),Dt.setValue(I,"batchingIdTexture",U._indirectTexture,Xe),Dt.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&Dt.setValue(I,"batchingColorTexture",U._colorsTexture,Xe));const mn=q.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ce.update(U,q,cn),(un||Pe.receiveShadow!==U.receiveShadow)&&(Pe.receiveShadow=U.receiveShadow,Dt.setValue(I,"receiveShadow",U.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(hn.envMap.value=ne,hn.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),un&&(Dt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&ns(hn,ar),H&&j.fog===!0&&oe.refreshFogUniforms(hn,H),oe.refreshMaterialUniforms(hn,j,X,K,p.state.transmissionRenderTarget[C.id]),Ka.upload(I,ts(Pe),hn,Xe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ka.upload(I,ts(Pe),hn,Xe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Dt.setValue(I,"center",U.center),Dt.setValue(I,"modelViewMatrix",U.modelViewMatrix),Dt.setValue(I,"normalMatrix",U.normalMatrix),Dt.setValue(I,"modelMatrix",U.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const on=j.uniformsGroups;for(let Jt=0,$s=on.length;Jt<$s;Jt++){const Wn=on[Jt];rt.update(Wn,cn),rt.bind(Wn,cn)}}return cn}function ns(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function is(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,q){const j=Le.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Le.get(C.texture).__webglTexture=B,Le.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){const q=Le.get(C);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const la=I.createFramebuffer();this.setRenderTarget=function(C,B=0,q=0){T=C,w=B,b=q;let j=!0,U=null,H=!1,J=!1;if(C){const ne=Le.get(C);if(ne.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(ne.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(ne.__hasExternalTextures)Xe.rebindTextures(C,Le.get(C.texture).__webglTexture,Le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ze=C.depthTexture;if(ne.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}const xe=C.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(J=!0);const Ye=Le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?U=Ye[B][q]:U=Ye[B],H=!0):C.samples>0&&Xe.useMultisampledRTT(C)===!1?U=Le.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?U=Ye[q]:U=Ye,R.copy(C.viewport),P.copy(C.scissor),F=C.scissorTest}else R.copy(D).multiplyScalar(X).floor(),P.copy($).multiplyScalar(X).floor(),F=Se;if(q!==0&&(U=la),ye.bindFramebuffer(I.FRAMEBUFFER,U)&&j&&ye.drawBuffers(C,U),ye.viewport(R),ye.scissor(P),ye.setScissorTest(F),H){const ne=Le.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,ne.__webglTexture,q)}else if(J){const ne=B;for(let xe=0;xe<C.textures.length;xe++){const Ye=Le.get(C.textures[xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+xe,Ye.__webglTexture,q,ne)}}else if(C!==null&&q!==0){const ne=Le.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ne.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(C,B,q,j,U,H,J,O=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&J!==void 0&&(ne=ne[J]),ne){ye.bindFramebuffer(I.FRAMEBUFFER,ne);try{const xe=C.textures[O],Ye=xe.format,ze=xe.type;if(!he.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-j&&q>=0&&q<=C.height-U&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+O),I.readPixels(B,q,j,U,ke.convert(Ye),ke.convert(ze),H))}finally{const xe=T!==null?Le.get(T).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(C,B,q,j,U,H,J,O=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&J!==void 0&&(ne=ne[J]),ne)if(B>=0&&B<=C.width-j&&q>=0&&q<=C.height-U){ye.bindFramebuffer(I.FRAMEBUFFER,ne);const xe=C.textures[O],Ye=xe.format,ze=xe.type;if(!he.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,we),I.bufferData(I.PIXEL_PACK_BUFFER,H.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+O),I.readPixels(B,q,j,U,ke.convert(Ye),ke.convert(ze),0);const Ie=T!==null?Le.get(T).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,Ie);const We=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await jm(I,We,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,we),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,H),I.deleteBuffer(we),I.deleteSync(We),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,q=0){const j=Math.pow(2,-q),U=Math.floor(C.image.width*j),H=Math.floor(C.image.height*j),J=B!==null?B.x:0,O=B!==null?B.y:0;Xe.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,J,O,U,H),ye.unbindTexture()};const Ks=I.createFramebuffer(),or=I.createFramebuffer();this.copyTextureToTexture=function(C,B,q=null,j=null,U=0,H=null){H===null&&(U!==0?(Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H=U,U=0):H=0);let J,O,ne,xe,Ye,ze,we,Ie,We;const Ge=C.isCompressedTexture?C.mipmaps[H]:C.image;if(q!==null)J=q.max.x-q.min.x,O=q.max.y-q.min.y,ne=q.isBox3?q.max.z-q.min.z:1,xe=q.min.x,Ye=q.min.y,ze=q.isBox3?q.min.z:0;else{const mn=Math.pow(2,-U);J=Math.floor(Ge.width*mn),O=Math.floor(Ge.height*mn),C.isDataArrayTexture?ne=Ge.depth:C.isData3DTexture?ne=Math.floor(Ge.depth*mn):ne=1,xe=0,Ye=0,ze=0}j!==null?(we=j.x,Ie=j.y,We=j.z):(we=0,Ie=0,We=0);const ot=ke.convert(B.format),Pe=ke.convert(B.type);let mt;B.isData3DTexture?(Xe.setTexture3D(B,0),mt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xe.setTexture2DArray(B,0),mt=I.TEXTURE_2D_ARRAY):(Xe.setTexture2D(B,0),mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ut=I.getParameter(I.UNPACK_ROW_LENGTH),cn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xi=I.getParameter(I.UNPACK_SKIP_PIXELS),un=I.getParameter(I.UNPACK_SKIP_ROWS),ar=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze);const Dt=C.isDataArrayTexture||C.isData3DTexture,hn=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){const mn=Le.get(C),on=Le.get(B),Jt=Le.get(mn.__renderTarget),$s=Le.get(on.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Wn=0;Wn<ne;Wn++)Dt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,U,ze+Wn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,H,We+Wn)),I.blitFramebuffer(xe,Ye,J,O,we,Ie,J,O,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(U!==0||C.isRenderTargetTexture||Le.has(C)){const mn=Le.get(C),on=Le.get(B);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Ks),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,or);for(let Jt=0;Jt<ne;Jt++)Dt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,U,ze+Jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,U),hn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,H,We+Jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,H),U!==0?I.blitFramebuffer(xe,Ye,J,O,we,Ie,J,O,I.COLOR_BUFFER_BIT,I.NEAREST):hn?I.copyTexSubImage3D(mt,H,we,Ie,We+Jt,xe,Ye,J,O):I.copyTexSubImage2D(mt,H,we,Ie,xe,Ye,J,O);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else hn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(mt,H,we,Ie,We,J,O,ne,ot,Pe,Ge.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(mt,H,we,Ie,We,J,O,ne,ot,Ge.data):I.texSubImage3D(mt,H,we,Ie,We,J,O,ne,ot,Pe,Ge):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,H,we,Ie,J,O,ot,Pe,Ge.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,H,we,Ie,Ge.width,Ge.height,ot,Ge.data):I.texSubImage2D(I.TEXTURE_2D,H,we,Ie,J,O,ot,Pe,Ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,cn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xi),I.pixelStorei(I.UNPACK_SKIP_ROWS,un),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ar),H===0&&B.generateMipmaps&&I.generateMipmap(mt),ye.unbindTexture()},this.initRenderTarget=function(C){Le.get(C).__webglFramebuffer===void 0&&Xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xe.setTextureCube(C,0):C.isData3DTexture?Xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xe.setTexture2DArray(C,0):Xe.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,ye.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const C_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Vd,AddEquation:mr,AddOperation:zd,AdditiveBlending:Ls,AgXToneMapping:Gd,AlphaFormat:Ku,AlwaysCompare:tp,AlwaysDepth:Do,AlwaysStencilFunc:Eu,ArcCurve:vp,ArrayCamera:Lp,BackSide:kt,BasicDepthPacking:qd,Box3:Sr,BoxGeometry:nr,BufferAttribute:Mn,BufferGeometry:bt,ByteType:Yu,Cache:Ja,Camera:ah,CanvasTexture:gp,CatmullRomCurve3:zs,CineonToneMapping:kd,CircleGeometry:ea,ClampToEdgeWrapping:gr,Color:Ke,ColorManagement:xt,ConeGeometry:hc,ConstantAlphaFactor:Id,ConstantColorFactor:Dd,CubeCamera:hp,CubeReflectionMapping:Wr,CubeRefractionMapping:Xr,CubeTexture:lh,CubeUVReflectionMapping:Jo,CubicBezierCurve:ph,CubicBezierCurve3:xp,CullFaceBack:Mu,CullFaceFront:xd,CullFaceNone:vd,Curve:pi,CurvePath:yp,CustomBlending:Gu,CustomToneMapping:Hd,CylinderGeometry:Wt,Data3DTexture:op,DataArrayTexture:ih,DataTexture:$o,DataUtils:lp,DefaultLoadingManager:Rp,DepthFormat:Is,DepthStencilFormat:Ns,DepthTexture:hh,DirectionalLight:Wl,DoubleSide:Qt,DstAlphaFactor:Ad,DstColorFactor:Cd,DynamicDrawUsage:Yr,EllipseCurve:fc,EqualCompare:Kd,EqualDepth:ol,EquirectangularReflectionMapping:ul,EquirectangularRefractionMapping:hl,Euler:pn,EventDispatcher:Qr,ExternalTexture:fh,Float32BufferAttribute:Qe,FloatType:li,FrontSide:Ji,Frustum:lc,GLSL3:wu,GreaterCompare:$d,GreaterDepth:ll,GreaterEqualCompare:ep,GreaterEqualDepth:al,Group:Nt,HalfFloatType:$r,HemisphereLight:Sh,IcosahedronGeometry:Zr,ImageLoader:Cp,ImageUtils:rp,InstancedBufferAttribute:Vl,InstancedBufferGeometry:Pp,InstancedMesh:$i,IntType:Ql,InterleavedBuffer:pp,InterleavedBufferAttribute:Bo,KeepStencilOp:Ir,LatheGeometry:na,Layers:rh,LessCompare:Jd,LessDepth:sl,LessEqualCompare:th,LessEqualDepth:xr,Light:Mh,Line:uh,LineBasicMaterial:Xs,LineCurve:mh,LineCurve3:_p,LineSegments:cc,LinearFilter:wn,LinearMipmapLinearFilter:Xi,LinearMipmapNearestFilter:ja,LinearSRGBColorSpace:qr,LinearToneMapping:Od,LinearTransfer:Io,Loader:mc,LoadingManager:Ap,Material:tr,MathUtils:Ce,Matrix3:ct,Matrix4:St,MaxEquation:bd,Mesh:Rt,MeshBasicMaterial:Ct,MeshDepthMaterial:wp,MeshDistanceMaterial:Tp,MeshStandardMaterial:jt,MinEquation:Sd,MirroredRepeatWrapping:Uo,MixOperation:Fd,MultiplyBlending:bu,MultiplyOperation:Xu,NearestFilter:Pn,NearestMipmapLinearFilter:go,NearestMipmapNearestFilter:Xd,NeutralToneMapping:Wd,NeverCompare:Zd,NeverDepth:rl,NoBlending:Ci,NoColorSpace:Hi,NoToneMapping:qi,NormalBlending:kr,NotEqualCompare:Qd,NotEqualDepth:cl,Object3D:Pt,ObjectSpaceNormalMap:jd,OctahedronGeometry:dc,OneFactor:Wu,OneMinusConstantAlphaFactor:Nd,OneMinusConstantColorFactor:Ud,OneMinusDstAlphaFactor:Rd,OneMinusDstColorFactor:Pd,OneMinusSrcAlphaFactor:Lo,OneMinusSrcColorFactor:Td,OrthographicCamera:bh,PCFShadowMap:Hu,PCFSoftShadowMap:_d,PMREMGenerator:Lu,Path:Ru,PerspectiveCamera:zn,Plane:pr,PlaneGeometry:ln,Points:uc,PointsMaterial:Qo,PolyhedronGeometry:ta,QuadraticBezierCurve:gh,QuadraticBezierCurve3:vh,Quaternion:An,RED_GREEN_RGTC2_Format:Ol,RED_RGTC1_Format:Fl,REVISION:$l,RGBADepthPacking:Yd,RGBAFormat:Bn,RGBAIntegerFormat:rc,RGBA_ASTC_10x10_Format:Pl,RGBA_ASTC_10x5_Format:Al,RGBA_ASTC_10x6_Format:Rl,RGBA_ASTC_10x8_Format:Cl,RGBA_ASTC_12x10_Format:Ll,RGBA_ASTC_12x12_Format:Dl,RGBA_ASTC_4x4_Format:_l,RGBA_ASTC_5x4_Format:yl,RGBA_ASTC_5x5_Format:Ml,RGBA_ASTC_6x5_Format:Sl,RGBA_ASTC_6x6_Format:bl,RGBA_ASTC_8x5_Format:El,RGBA_ASTC_8x6_Format:wl,RGBA_ASTC_8x8_Format:Tl,RGBA_BPTC_Format:Ul,RGBA_ETC2_EAC_Format:xl,RGBA_PVRTC_2BPPV1_Format:ml,RGBA_PVRTC_4BPPV1_Format:pl,RGBA_S3TC_DXT1_Format:yo,RGBA_S3TC_DXT3_Format:Mo,RGBA_S3TC_DXT5_Format:So,RGBFormat:$u,RGB_BPTC_SIGNED_Format:Il,RGB_BPTC_UNSIGNED_Format:Nl,RGB_ETC1_Format:gl,RGB_ETC2_Format:vl,RGB_PVRTC_2BPPV1_Format:dl,RGB_PVRTC_4BPPV1_Format:fl,RGB_S3TC_DXT1_Format:_o,RGFormat:Qu,RGIntegerFormat:ic,Ray:oc,RedFormat:Ko,RedIntegerFormat:nc,ReinhardToneMapping:Bd,RenderTarget:sp,RepeatWrapping:Ki,ReverseSubtractEquation:Md,RingGeometry:Qi,SIGNED_RED_GREEN_RGTC2_Format:Bl,SIGNED_RED_RGTC1_Format:zl,SRGBColorSpace:xn,SRGBTransfer:wt,Scene:dp,ShaderChunk:ht,ShaderLib:ri,ShaderMaterial:Tn,Shape:_h,ShapeGeometry:pc,ShapeUtils:As,ShortType:ju,Source:sc,Sphere:br,SphereGeometry:Dn,SplineCurve:xh,Sprite:ch,SpriteMaterial:ac,SrcAlphaFactor:il,SrcAlphaSaturateFactor:Ld,SrcColorFactor:wd,StaticDrawUsage:kl,SubtractEquation:yd,SubtractiveBlending:Su,TangentSpaceNormalMap:eh,Texture:nn,TextureLoader:yh,TorusGeometry:$n,Triangle:On,TubeGeometry:Jr,UVMapping:qu,Uint16BufferAttribute:sh,Uint32BufferAttribute:oh,UniformsLib:Re,UniformsUtils:up,UnsignedByteType:fi,UnsignedInt101111Type:Ju,UnsignedInt248Type:Us,UnsignedInt5999Type:Zu,UnsignedIntType:_r,UnsignedShort4444Type:ec,UnsignedShort5551Type:tc,UnsignedShortType:Ds,VSMShadowMap:bi,Vector2:be,Vector3:N,Vector4:Ft,WebGLCoordinateSystem:ci,WebGLCubeRenderTarget:fp,WebGLRenderTarget:yr,WebGLRenderer:Op,WebGLUtils:zp,WebGPUCoordinateSystem:No,WebXRController:Za,ZeroFactor:Ed,createCanvasElement:ip},Symbol.toStringTag,{value:"Module"}));function P_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new bt;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=ed(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=ed(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ed(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Mn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function L_(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){const v=a[y],S=n.attributes[v];c[v]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const w=n.morphAttributes[v];w&&(l[v]||(l[v]=[]),w.forEach((b,T)=>{const M=new b.array.constructor(b.count*b.itemSize);l[v][T]=new b.constructor(M,b.itemSize,b.normalized)}))}const f=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),m=f*_;for(let y=0;y<s;y++){const x=i?i.getX(y):y;let v="";for(let S=0,w=a.length;S<w;S++){const b=a[S],T=n.getAttribute(b),M=T.itemSize;for(let E=0;E<M;E++)v+=`${~~(T[u[E]](x)*_+m)},`}if(v in t)h.push(t[v]);else{for(let S=0,w=a.length;S<w;S++){const b=a[S],T=n.getAttribute(b),M=n.morphAttributes[b],E=T.itemSize,R=c[b],P=l[b];for(let F=0;F<E;F++){const k=u[F],V=d[F];if(R[V](o,T[k](x)),M)for(let G=0,K=M.length;G<K;G++)P[G][V](o,M[G][k](x))}}t[v]=o,h.push(o),o++}}const p=n.clone();for(const y in n.attributes){const x=c[y];if(p.setAttribute(y,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in l)for(let v=0;v<l[y].length;v++){const S=l[y][v];p.morphAttributes[y][v]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return p.setIndex(h),p}const ho=new N;function qn(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;ho.copy(e),ho[i]=0,ho.normalize();const l=.5*o/(o+a),h=1-ho.angleTo(n)/c;return Math.sign(ho[t])===1?h*l:a/(o+a)+l+l*(1-h)}class wh extends nr{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new N,l=new N,h=new N(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new N,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[y+0]=qn(_,l,"z","y",s,i),f[y+1]=1-qn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),f[y+0]=1-qn(_,l,"z","y",s,i),f[y+1]=1-qn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),f[y+0]=1-qn(_,l,"x","z",s,e),f[y+1]=qn(_,l,"z","x",s,i);break;case 3:_.set(0,-1,0),f[y+0]=1-qn(_,l,"x","z",s,e),f[y+1]=1-qn(_,l,"z","x",s,i);break;case 4:_.set(0,0,1),f[y+0]=1-qn(_,l,"x","y",s,e),f[y+1]=1-qn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),f[y+0]=qn(_,l,"x","y",s,e),f[y+1]=1-qn(_,l,"y","x",s,t);break}}static fromJSON(e){return new wh(e.width,e.height,e.depth,e.segments,e.radius)}}const Q=(...n)=>new N(...n),$a=1495978707e-1,Lt=946073e7,Go=299792.458,yn=44e5,D_=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),Th=n=>yn*(D_.get(n)??n**.43),Yt=[],se={},Xl=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let ia=0;function yt(n,e,t,i,r,s,o=3.05){const a={id:n,name:e,kind:t,r:i,p:r,info:s,section:ia,view:o,delta:Q()};return Yt.push(a),se[n]=a,r}yt("station","天宫空间站","空间站",.022,Q(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Bp=yt("earth","地球","行星",6371,Q(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");yt("moon","月球","卫星",1737,Bp.clone().add(Q(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");ia++;const kp=yt("sun","太阳","恒星",696340,Bp.clone().add(Q(-.48,0,-1).setLength(yn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Hn(n,e,t=0){return Q(Math.cos(e),t,Math.sin(e)).setLength(Th(n)).add(kp)}yt("mercury","水星","行星",2440,Hn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");yt("venus","金星","行星",6052,Hn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");yt("mars","火星","行星",3390,Hn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");yt("belt","小行星带","岩石群",.6,Hn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const vc=yt("jupiter","木星","行星",69911,Hn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),U_=yt("saturn","土星","行星",58232,Hn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);yt("uranus","天王星","行星",25362,Hn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");yt("neptune","海王星","行星",24622,Hn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");ia++;function ra(n,e,t,i,r,s,o,a){yt(n,e,"卫星",t,Q(s,o,1).setLength(r).add(i),a)}ra("io","木卫一",1822,vc,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");ra("europa","木卫二",1561,vc,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");ra("ganymede","木卫三",2634,vc,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");ra("callisto","木卫四",2410,vc,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");ra("titan","土卫六",2575,U_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");yt("ceres","谷神星","矮行星",470,Hn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");yt("pluto","冥王星","矮行星",1188,Hn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");yt("haumea","妊神星","矮行星",800,Hn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");yt("makemake","鸟神星","矮行星",715,Hn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");yt("eris","阋神星","矮行星",1163,Hn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");ia++;yt("voyager","旅行者 1 号","探测器",.003,Q(.31,.52,-1).setLength(Go*86400).add(kp),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const Vp=yt("tris","三体星","行星",8440,Q(-.53,.13,-1).setLength(4.37*Lt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");yt("tri","智子实验场","科幻场景",.012,Vp.clone().add(Q(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[n,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])yt(n,e,"恒星",t,Vp.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");yt("sirius","天狼星","恒星",119e4,Q(.82,.47,-1).setLength(8.6*Lt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");yt("vega","织女星","恒星",164e4,Q(-.19,.38,1).setLength(25*Lt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");ia++;const Hp=Q(-26e3*Lt,0,0);yt("milky","银河系","棒旋星系",5e4*Lt,Hp,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);yt("hole","人马座 A*","超大质量黑洞",127e5,Hp,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);yt("m31","仙女座星系","M31",105e3*Lt,Q(.52,-.23,-1).setLength(25e5*Lt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");yt("heic0506a","涡状星系","M51",38e3*Lt,Q(-.34,.26,-1).setLength(23e6*Lt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");yt("opo0328a","草帽星系","M104",25e3*Lt,Q(.87,.12,.44).setLength(29e6*Lt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");yt("heic0602a","风车星系","M101",85e3*Lt,Q(-.67,-.32,.98).setLength(21e6*Lt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");yt("horizon","宇宙的尽头","空间形态想象",1e6*Lt,Q(.05,.03,-1).setLength(46e9*Lt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function Jn(n){for(const[e,t]of[[Lt*1e6,"百万光年"],[Lt,"光年"],[Go*86400,"光日"],[$a,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(n>=e*.99999||e===.001)return(n/e).toLocaleString("en-US",{maximumFractionDigits:n/e<10?2:1})+" "+t}const Ze=15001320,je=9543342,Ut=1516082,_n=13144133,ql=14495780;function tn(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const r=new gp(i);return r.colorSpace=xn,r.anisotropy=4,r}const Bs=n=>new Ct({color:n});function Kn(){const n=new Map,e=new Nt;function t(l,h,u,d,f,g=0,_=0,m=0){const p=l.index?l.toNonIndexed():l;p.rotateX(g).rotateY(_).rotateZ(m).translate(u,d,f),n.has(h)||n.set(h,[]),n.get(h).push(p)}const i=(l,h,u,d,...f)=>t(new nr(h,u,d),l,...f),r=(l,h,u,d,f,...g)=>t(new wh(h,u,d,2,f),l,...g),s=(l,h,u,...d)=>t(new Wt(h,h,u,24),l,...d),o=(l,h,u,d,...f)=>t(new Dn(1,24,16).scale(h,u,d),l,...f);function a(l,h,u,d){const f=Q(...u),g=Q(...d),_=g.clone().sub(f),m=new Wt(h,h,_.length(),8);m.applyQuaternion(new An().setFromUnitVectors(Q(0,1),_.normalize())),t(m,l,...f.lerp(g,.5))}function c(){for(const[l,h]of n){const u=l.isMaterial?l:new jt({color:l,roughness:l===_n?.31:.59,metalness:l===_n?.45:.16});e.add(new Rt(P_(h),u))}return e}return{put:t,box:i,pad:r,cyl:s,ball:o,rod:a,end:c}}const At=Math.PI/2;function Ah(n,e,t,i){n.fillStyle="#eb2119",n.fillRect(e,t,i,i*2/3),n.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){n.beginPath();for(let a=0;a<10;a++){let c=a*Math.PI/5-At,l=i*o*(a%2?.42:1);n.lineTo(e+r*i+Math.cos(c)*l,t+s*i+Math.sin(c)*l)}n.fill()}}function I_(){const{box:n,cyl:e,ball:t,rod:i,put:r,end:s}=Kn(),o=new jt({map:tn(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let f=0;f<12;f++)for(let g=0;g<40;g++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(f*17+g*3)%4],d.fillRect(f*21+2,g*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let f=1;f<5;f++)d.fillRect(0,f*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),a=new Ct({map:tn(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),Ah(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=Bs(6811647);function l(d,f,g,_=Ze){e(_,f,g,d,0,0,0,0,At);for(let m of[-1,1])for(let p of[.07,.24,.46])e(p===.24?Ut:je,f+.04,.085,d+m*(g/2-p),0,0,0,0,At);for(let m=0;m<12;m++){const p=m*Math.PI/6;n(je,g,.035,.045,d,f*Math.cos(p),f*Math.sin(p),p)}}const h=(d,f,g,_)=>r(new Wt(f,f,g,56,1,!0),d,0,0,_,At);h(Ze,2.12,17.5,-3.06);for(const d of[-1,1])l(d*2.01,1.56,.44);for(const d of[-1,1]){l(d*6.25,1.63,8),l(d*11.12,1.36,1.8,_n),l(d*13.1,1.03,2.3),l(d*15.1,.65,1.7,Ut),e(Ut,.4,5,d*17,0,0,0,0,At);for(let f=0;f<7;f++)n(f%3?Ze:je,.88,.14,1.52,d*(2.8+f),1.56,0),n(f%2?13817563:Ze,.94,1.1,.13,d*(2.7+f),.07,1.6),n(_n,.07,.07,1.2,d*(3+f),1.9,.3),i(je,.045,[d*(2.5+f),1.6,0],[d*(3+f),1.9,.3]);r(new ln(3.8,.95),a,d*6.1,.12,1.7);for(const f of[-1,1]){const g=d*17.3;for(let _=0;_<3;_++){let m=f*(3.94+5.8*_);n(o,4.15,5.68,.07,g,m,0);for(const p of[-1,1])n(je,.047,5.76,.095,g+p*2.08,m,0);n(_n,4.2,.065,.1,g,m+f*2.87,0)}n(je,.15,18,.15,g,f*9.7,-.12),n(_n,.46,1.3,.55,g,f*.6,0),t(c,.095,.095,.095,g,f*18.47,.11)}e(je,.23,2,d*9,2.2,0),t(Ze,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,f,g,_]of[[-5.6,1.6,8,Ze],[-11,2.07,5.4,Ze],[-14.2,1.55,1.3,_n],[-17,1.1,4,je],[2.5,1,2,_n],[4.4,1.26,2.3,Ze],[6.7,1.05,2.5,Ut],[8.4,.98,1,Ze]]){d<-12?e(_,f,g,0,0,d,At):d>5.6&&h(_,f,g,d);for(let m of[-.47,-.39,.4,.47])h(je,d<5.6&&d>-12?2.16:f+.07,.105,d+g*m)}for(const d of[-1,1]){for(const f of[-17,4.5])n(je,5.4,.09,.12,d*4.6,0,f),n(o,4.6,1.77,.05,d*4.2,0,f,.5);for(let f=0;f<2;f++)n(o,4.3,.08,3.56,d*(4.6+f*4.46),0,-11);e(je,.22,8,d*8,0,-11,0,0,At),i(Ze,.15,[d*1.58,1.48,-4],[d*3,3,-6]),i(Ze,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new $n(.91+d*.133,.058,8,48),d===1?c:je,0,0,9.02);r(new Qi(.855,1.18,64),je,0,0,9.01),r(new Qi(.87,2.12,64),Ze,0,0,5.697);const u=new jt({color:7504540,side:kt});h(u,.875,3.38,7.335);for(let d=0;d<7;d++)r(new $n(.852,.024,8,64),d%3?Ut:c,0,0,8.89-d*.49);for(let d=0;d<8;d++){const f=d*Math.PI/4;n(d%2?Bs(13891327):je,.033,.048,3.22,.836*Math.cos(f),.836*Math.sin(f),7.33,0,0,f)}for(let d=0;d<4;d++){const f=d*At;n(c,.44,.09,.06,1.48*Math.cos(f),1.48*Math.sin(f),9.06,0,0,f)}return s()}function N_(){const{pad:n,cyl:e,ball:t,rod:i,box:r,end:s}=Kn(),o=Bs(7928575),a=new Ct({map:tn(192,128,c=>Ah(c,0,0,192))});n(Ze,.54,.64,.37,.14,0,.1,0),t(Ze,.26,.265,.265,0,.57,0),t(Ut,.255,.215,.24,0,.57,-.065),t(_n,.249,.195,.24,0,.57,-.081),e(je,.235,.07,0,.36,0),n(Ut,.54,.7,.28,.055,0,.07,.21),n(Ze,.495,.65,.26,.05,0,.08,.265),n(je,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let c=0;c<5;c++)r(Ut,.29,.014,.012,0,-.055-c*.026,.401);for(const c of[-1,1]){t(Ze,.146,.155,.16,c*.29,.24,0),i(Ze,.115,[.31*c,.23,0],[.457*c,-.06,-.08]),i(ql,.119,[.34*c,.17,-.017],[.36*c,.13,-.028]),t(je,.111,.108,.11,.46*c,-.06,-.08),i(Ze,.104,[.46*c,-.06,-.08],[.59*c,-.15,-.305]),t(Ze,.09,.092,.145,c*.6,-.16,-.34),n(Ze,.24,.46,.25,.096,.148*c,-.336,0,0,0,c*.12),t(je,.116,.12,.12,c*.18,-.534,.025),n(Ze,.212,.37,.21,.067,.2*c,-.67,.135,-.55,0,c*.1),e(ql,.11,.045,c*.2,-.71,.16,-.55),n(Ze,.216,.19,.34,.045,c*.22,-.85,.17,-.5),n(Ut,.22,.05,.35,.015,c*.22,-.94,.202,-.5),e(je,.077,.53,.302*c,.04,.25),e(Ut,.085,.125,.302*c,-.187,.25),e(o,.089,.03,.302*c,-.237,.25),r(o,.048,.022,.03,.173*c,-.164,.405);for(let l=0;l<5;l++)e(12830407,.125,.018,c*.149,-.32-l*.035,0)}return s()}function F_(n){const{put:e,box:t,cyl:i,rod:r,end:s}=Kn(),o=11765828,a=2435129;for(let u=0;u<24;u++){const d=u*Math.PI/12,f=Math.cos(d),g=Math.sin(d),_=m=>[m*f,.82+.523*m*m*.205-.852*m*g,.852*m*m*.205+.523*m*g];r(je,.009,_(.16),_(.9)),r(je,.009,_(.9),_(1.84)),u%6===3&&r(je,.025,_(1.8),[0,1.69,1.53]),t(u%3?o:a,.216,.39,.076,.93*f,.038,.93*g,0,At-d);for(let m=0;m<3;m++)t(je,.17,.015,.02,.975*f,.22-m*.06,.975*g,0,At-d);i(je,.006,.01,.224*f,.05+.224*g,1.119,At)}e(new $n(1.84,.026,8,88),je,0,1.183,.592,1.02-At);for(let u=0;u<4;u++)i(u%2?_n:a,.094-u*.01,.085,0,1.747+u*.046,1.624+u*.073,1.02);for(let u of[-1,1]){for(let d=0;d<3;d++){const f=(g,_)=>[u*(.83+g*.21),.19*Math.sin(_*2.094),.19*Math.cos(_*2.094)];for(let g=0;g<11;g++)r(je,.012,f(g,d),f(g+1,d)),r(o,.011,f(g,d),f(g+1,d+1));t(a,.24,.23,.31,u*3.54,.27-d*.195,.24),i(je,.09,.17,u*3.54,.27-d*.195,.45,At),i(397353,.073,.018,u*3.54,.27-d*.195,.54,At)}for(let d=0;d<9;d++)t(d%2?je:o,.14,.022,.012,u*.345,-.155+d*.048,1.077);for(let d=0;d<4;d++)r(d%2?je:_n,.007,[u*.46,.19-d*.027,1.02],[u*.675,-.26,.78])}for(let u=0;u<3;u++){const d=-2.98-u*.49;i(a,.189,.46,d,0,0,0,0,At);for(let f=0;f<10;f++)t(je,.442,.025,.55,d,0,0,f*.314)}for(let u=0;u<32;u++){const d=(f,g)=>[-.7-f*.262,.23+f*.127+g*.074,-f*.0625];r(je,.009,d(u,1),d(u+1,1)),r(je,.007,d(u,u%2),d(u+1,1-u%2))}const c=[];for(let u=0;u<24;u++)c.push(new be(u*.08,(u*.08)**2*.205));e(new na(c,72),new jt({color:Ze,side:Qt}),0,.82,0,1.02),i(Ut,.92,.67,0,.05,0),i(_n,.96,.12,0,.36,0),i(_n,.96,.08,0,-.28,0),t(Ut,.93,.55,.52,0,.04,.805),i(_n,.232,.07,0,.05,1.08,At);const l=new ea(.214,64),h=l.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.238+(h.getX(u)-.5)*.456,.51+(h.getY(u)-.5)*.807);e(l,new Ct({map:n}),0,.05,1.119);for(let u of[-1,1]){r(Ze,.032,[u*1.4,1.13,.54],[0,1.69,1.53]),r(je,.016,[u*.53,-.19,0],[u*4,-3.55,.5]);for(let d=0;d<3;d++)r(je,.018,[u*.8,.21*Math.cos(d*2),.19*Math.sin(d*2)],[u*3.14,0,0]);for(let d=0;d<12;d++)r(je,.013,[u*(.92+.18*d),-.13,0],[u*(1.13+.18*d),.13,0])}i(_n,.115,.26,0,1.69,1.53,1.02);for(let u=0;u<15;u++)i(Ut,.21,.079,-2.73-.098*u,0,0,0,0,At);for(let u=0;u<3;u++)t(_n,.31,.25,.56,2.82+u*.32,0,0);return r(je,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function z_(){const{box:n,pad:e,cyl:t,ball:i,end:r}=Kn(),s=Bs(5369087);e(Ze,.46,.54,.31,.1,0,-.455,.1),e(je,.43,.58,.24,.046,0,-.45,.31);for(const $ of[-1,1])t(Ze,.079,.49,.236*$,-.47,.32),t(Ut,.06,.062,.236*$,-.742,.32);e(Ut,.39,.2,.145,.04,0,-.36,-.075),e(je,.36,.165,.135,.023,0,-.36,-.097),e(Ut,.228,.15,.092,.019,0,-.335,-.14);for(let $=0;$<6;$++)n(s,.021,.006,.034,($-2.5)*.031,-.257,-.15);for(const $ of[-1,1])t(Ut,.029,.038,$*.154,-.275,-.118),t(s,.025,.012,$*.154,-.252,-.118),i(Ze,.115,.12,.12,$*.235,-.275,.049);const o=r(),a=Kn();for(const $ of[-1,1]){const{rod:Se,cyl:Te,ball:Ee,pad:Y,box:ee}=a;Se(Ze,.105,[$*.111,-.625,.06],[$*.174,-1.014,-.163]);for(let ve=0;ve<6;ve++)Te(ve===4?ql:je,.109,.015,$*(.14+ve*.005),-.82-ve*.03,-.045-ve*.016,.52);Ee(Ut,.1,.123,.118,$*.175,-1.022,-.17),Y(Ze,.215,.17,.162,.047,$*.174,-1.02,-.222,.24),Se(Ze,.097,[$*.176,-1.06,-.163],[$*.21,-1.38,-.46]),Te(ql,.1,.044,$*.202,-1.31,-.399,.74),Y(Ze,.218,.204,.348,.063,$*.216,-1.445,-.525,.34),Y(Ut,.227,.057,.354,.018,$*.216,-1.547,-.542,.34);for(let ve=0;ve<4;ve++)ee(je,.14,.014,.014,$*.216,-1.324-ve*.008,-.54-ve*.023)}const c=a.end();c.position.set(0,-.625,.06);for(const $ of c.children)$.position.sub(c.position);o.add(c);const l=new Wt(1,1,1,16),h=new $i(l,new jt({roughness:.7}),12);h.frustumCulled=!1,h.instanceMatrix.setUsage(Yr);const u=new $i(new Dn(1,16,12),h.material,4);u.frustumCulled=!1,u.instanceMatrix.setUsage(Yr),o.add(h,u);const d=[-1,1].map($=>{const{pad:Se,ball:Te,end:Ee}=Kn();Se(Ze,.104,.083,.12,.037,0,0,0),Se(Ut,.082,.013,.064,.006,0,.043,0);for(let ee=0;ee<4;ee++)Te(Ze,.014,.028,.052,.023*(ee-1.5),-.006,-.078+.007*Math.abs(ee-1.5));Te(Ze,.026,.026,.047,-$*.05,-.01,-.024,.2,$*.5);const Y=Ee();return o.add(Y),Y}),f=new Pt,g=new Ke,_=Q(0,1),m=Q(),p=Q(),y=Q(),x=Q(),v=Q();let S=0;function w($,Se,Te,Ee){f.position.lerpVectors($,Se,.5),f.quaternion.setFromUnitVectors(_,m.subVectors(Se,$).normalize()),f.scale.set(Te,$.distanceTo(Se)+.012,Te),f.updateMatrix(),h.setMatrixAt(S,f.matrix),h.setColorAt(S++,g.setHex(Ee))}function b($,Se,Te,Ee){f.position.copy(Se),f.scale.setScalar(Te),f.updateMatrix(),u.setMatrixAt($,f.matrix),u.setColorAt($,g.setHex(Ee))}const T=Q(),M=new An,E=Q(),R=Q(),P=Q(),F=Q(),k=Q(),V=[Q(-.75,-1,.45).normalize(),Q(.75,-1,.45).normalize()],G=new pn(0,0,0,"YXZ");let K=0,X=0,ue=0,Me=0;o.userData.pose=($,Se,Te,Ee,Y,ee=0,ve)=>{Y?o.quaternion.copy(Y):o.quaternion.identity(),M.copy(o.quaternion).invert(),E.copy(Se).applyQuaternion(M);const de=Ce.smoothstep(-E.y,.22,.96),Ue=Ee&&ve;Ue&&R.copy(ve).applyQuaternion(M);const et=Ue?R:E,$e=Math.hypot(et.x,et.z)>.12?Math.atan2(-et.x,-et.z):K,I=Ue||!Y?$e:$e*Ce.smoothstep(Math.abs($e),.23,1.36),it=1-Math.exp(-ee*5);K+=Math.atan2(Math.sin(I-K),Math.cos(I-K))*it,X+=((Ue?-.48+.53*R.y:-.13*de)-X)*it,Me+=((Ue?0:de)-Me)*it,c.rotation.x=.51*Me,c.visible=E.y<-.18,ue+=((Ue?-.15*R.x:0)-ue)*it,o.position.set(0,-.27,.062+.234*Me).applyAxisAngle(_,K).applyQuaternion(o.quaternion).add($),o.quaternion.multiply(M.setFromEuler(G.set(X,K,ue))),o.position.sub(T.set(0,-.27,.048).applyQuaternion(o.quaternion));for(const _e of o.children)_e.isMesh&&_e!==h&&_e!==u&&(_e.visible=E.y<-.18);o.updateMatrixWorld(!0),M.copy(o.quaternion).invert(),S=0;for(let _e=0;_e<2;_e++){const he=_e===0?-1:1,ye=Te?.children[_e];x.set(he*.235,-.27,.048),d[_e].visible=!ye?.visible,ye?.visible?(p.copy(ye.userData.wrist),o.worldToLocal(ye.localToWorld(p)),k.copy(ye.userData.toward).transformDirection(ye.matrixWorld).applyQuaternion(M)):(p.set((.42+.09*de)*he,-.61,-.29+.095*de),d[_e].rotation.set(-.18,he*.32,he*-.46),k.set(0,0,-1).applyQuaternion(d[_e].quaternion),d[_e].position.copy(p).addScaledVector(k,.045)),P.subVectors(p,x);const Je=P.length();Je<1e-5?P.set(0,0,-1):P.divideScalar(Je),x.addScaledVector(P,.065*Ce.smoothstep(Je,.49,.71));const Le=Math.max(1e-5,x.distanceTo(p)),Xe=.33,Mt=Math.max(.3,Xe-Le*.5),_t=Le>Xe+Mt?Le*Xe/(Xe+Mt):(Xe**2-Mt**2+Le*Le)/(2*Le),L=Math.sqrt(Math.max(0,Xe**2-_t**2)),A=V[_e];F.set(he*.89,-.97,.59).addScaledVector(k,-.65),F.addScaledVector(P,-F.dot(P)).normalize(),A.lerp(F,1-Math.exp(-ee*18)),A.addScaledVector(P,-A.dot(P)).normalize(),A.lengthSq()<.01&&A.crossVectors(P,Math.abs(P.y)<.9?_:m.set(0,0,1)).normalize(),y.copy(x).addScaledVector(P,_t).addScaledVector(A,L),w(x,y,.083,Ze),w(x,v.lerpVectors(x,y,.3),.085,je),w(v.lerpVectors(x,y,.35),D.lerpVectors(x,y,.43),.086,665e4),b(_e*2,y,.085,je),w(y,p,.067,Ze),w(v.lerpVectors(y,p,.76),D.lerpVectors(y,p,.94),.071,Ut),w(v.lerpVectors(y,p,.8),D.lerpVectors(y,p,.85),.072,je),b(_e*2+1,p,.068,Ut)}h.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0,h.instanceColor.version===0&&(h.instanceColor.needsUpdate=u.instanceColor.needsUpdate=!0)};const D=Q();return o}function O_(n){const e=tn(2048,2048,i=>{function r(l,h,u,d,f){i.fillStyle=f,i.fillRect(l,h,u,d)}function s(l,h,u,d,f){i.fillStyle=f,i.font="bold "+d+"px system-ui",i.fillText(l,h,u)}function o(l,h,u,d){for(let f=0;f<d;f++){r(l,h+9*f,u,6,"#63717e"),r(l,h+9*f,u,2,"#2a3544");for(let g=32;g<u;g+=44)r(l+g,h+9*f,4,6,"#acb9bf")}}function a(l,h,u,d){r(l,h,u,d,"#71808c"),r(l+2,h+3,u-4,d-5,"#faf9f5");const f=i.createLinearGradient(0,h,0,h+d);for(const[g,_]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(g,_);r(l+4,h+6,u-8,d-9,f);for(const g of[l+12,l+u-12])for(const _ of[h+13,h+d-14])i.beginPath(),i.arc(g,_,4,0,Math.PI*2),i.fillStyle="#869298",i.fill(),r(g-2,_-1,5,2,"#40505b")}const c=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let l=0;l<16;l++){if(i.save(),i.translate(l%4*512,Math.floor(l/4)*512),r(0,0,512,512,"#647684"),l<12){a(2,2,508,508);const h=l===6?"#c43d29":l>7?"#167d84":"#215b96";if(r(21,23,470,52,h),s("TH  "+(l+1).toString().padStart(2,"0")+"   /   "+c[l],31,60,28,"white"),l%3===0)for(let u=0;u<3;u++)a(19,88+u*121,306,115),o(45,114+u*121,110,6),r(188,133+u*121,85,20,"#536778"),r(192,136+u*121,77,9,"#aec4d3");else if(l%3===1){r(32,96,291,337,"#8a959e");for(let u=0;u<4;u++)for(let d=0;d<3;d++){const f=44+u*69,g=116+d*102;r(f,g,55,69,"#1e3043"),r(f+9,g+14,38,14,d===2?"#e6a13b":"#68ecc6"),s("K"+(d*4+u+1),f+9,g+55,18,"#dcecf6")}}else{a(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,h);for(let u=0;u<8;u++)r(75,179+u*14,164-u%3*20,4,"#94a2ad");o(60,337,211,7)}a(337,91,154,348),o(359,122,106,9);for(let u=0;u<2;u++){const d=263+u*102;r(355,d,118,50,"#4a5a69"),r(363,d+8,102,16,"#adbabe"),s(u?"备用":"电源",396,d-8,17,"#314763")}for(let u=0;u<53;u++)r(346+u*2.4,456,u%3===0?3:1,25,"#354656");s("CSS  /  "+(l+21)+"B",31,485,18,"#536377")}else if(l<14){for(let h=0;h<3;h++){a(2+h*170,2,168,508);for(const u of[41,370])o(20+h*170,u,131,11);r(32+h*170,223,106,56,"#a0acb8"),r(44+h*170,234,82,23,"#4d5e6d"),r(44+h*170,247,82,16,"#dbe3e5")}if(l===13)for(let h=0;h<32;h++)r(0,h*16,512,7,"#72879d70")}else if(l===14){r(0,0,512,512,"#dddace");for(let h=0;h<512;h+=12)r(h,0,1,512,"#c9c6ba"),r(0,h,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let h=0;h<69;h++)r(118+h*4,300,h%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let h=0;h<6;h++)for(let u=0;u<14;u++){const d=u*36+5,f=h*79+24;r(d,f,32,66,"#1d2c3a"),r(d+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(h*14+u)%26),d+7,f+36,18,"white")}}i.restore()}}),t=new Ct({map:e});return(i,r,s,...o)=>{const a=new ln(r,s),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,(i%4+.008+.984*c.getX(l))/4,(3-Math.floor(i/4)+.008+.984*c.getY(l))/4);n(a,t,...o)}}function B_(){const{box:n,put:e,rod:t,cyl:i,pad:r,end:s}=Kn(),o=2118806,a=Bs(14875391),c=Bs(3931608),l=new Ct({map:tn(512,320,x=>{x.fillStyle="#062241",x.fillRect(0,0,512,320),x.fillStyle="#1484c1",x.fillRect(0,0,512,52),x.fillStyle="white",x.font="bold 27px sans-serif",x.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){x.fillStyle=v%2?"#17456a":"#123657",x.fillRect(10,66+40*v,490,36),x.fillStyle="#62ffe3",x.font="23px monospace",x.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let S=0;S<60;S++)x.fillRect(251+3.8*S,82+40*v+9*Math.sin(.26*S+v),3,3)}})}),h=new Ct({map:tn(512,100,x=>{x.fillStyle="#132d54",x.fillRect(0,0,512,100),Ah(x,15,12,110),x.fillStyle="white",x.font="bold 42px sans-serif",x.fillText("天和   TIANHE",160,65)})}),u=O_(e),d=14840878,f=5990523,g=14210503,_=new Ct({map:tn(768,480,x=>{x.fillStyle="#092438",x.fillRect(0,0,768,480),x.fillStyle="#17799e",x.fillRect(0,0,768,60),x.font="bold 30px sans-serif",x.fillStyle="#fff",x.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let S=0;S<11;S++)x.fillStyle="#16526c",x.fillRect(22+32*v,80+32*S,30,30);for(let v=0;v<720;v++){const S=240-126*Math.sin(v*.012);x.fillStyle="#ffca60",x.fillRect(22+v,S,4,5),x.fillStyle="#7bdcd0",x.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}x.fillStyle="white",x.fillRect(367,337,19,19),x.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),m=(x,v,...S)=>e(new Jr(new zs(S.map(w=>Q(...w))),22,v,6,!1),x,0,0,0);for(const x of[-1,1]){n(f,.08,3.28,18,x*1.74,0,-3),n(f,3.46,.08,18,0,x*1.61,-3);for(const v of[-1,1]){n(je,.52,.54,18,x*1.49,v*1.37,-3,0,0,Math.PI/4);for(let S=0;S<3;S++){const w=x*(1.19+S*.064),b=v*(1.14-S*.054);t([o,Ze,f][S],.023,[w,b,6],[w,b,-12])}}for(let v=0;v<10;v++){const S=5-v*1.69,w=v<2?0:v<5?1:2,b=v===1&&x===1||v===3&&x>0||v===6&&x<0||v===9,T=x<0?v===2||v===8:v===4||v===6;for(let M=0;M<3;M++){const E=(M-1)*.76;for(let R=0;R<2;R++){const P=S+(R-.5)*.807;n(Ze,.14,.738,.795,x*1.59,E,P),u(4*w+(v+M+2*R+(x===1?1:0))%4,.783,.722,x*1.517,E,P,0,-x*At);for(const F of[-1,1])n(je,.084,.037,.035,x*1.476,E+F*.095,P+.29);n(o,.04,.224,.04,x*1.424,E,P+.29)}if(M===1){n(je,.11,.235,.38,x*1.462,E+.095,S-.4),n(Ut,.04,.2,.34,x*1.392,E+.095,S-.4);for(let R=0;R<4;R++)n(R===3?c:d,.033,.029,.043,x*1.363,E+.155,S-.5+R*.068),i(je,.02,.04,x*1.355,E+.058,S-.5+R*.068,0,0,At)}}n(13095897,2.16,.07,1.61,0,x*1.535,S),u(x>0?12:13,2.14,1.626,0,x*1.496,S,x*At);for(const M of[-1,1]){n(M>0?a:o,.158,.06,1.59,x*1.07,M*1.394,S,0,0,-x*M*.6),n(Ze,.115,.1,.065,x*1.19,M*1.15,S-.58),t(o,.023,[x*.88,M*1.356,S-.5],[x*.88,M*1.356,S+.5]);for(const E of[-1,1])t(je,.025,[x*.88,M*1.355,S+E*.49],[x*.88,M*1.5,S+E*.49])}if(b)for(let M=0;M<(v===3?2:1);M++){const E=-.78+M*.625;r(g,.39,.6,.8,.055,x*1.298,E,S),u(14,.63,.44,x*1.1,E,S,0,-x*At),u(14,.304,.38,x*1.3,E,S+.401);for(const R of[-1,1])n(Ze,.42,.61,.055,x*1.298,E,S+.265*R);n(o,.032,.08,.38,x*1.081,E+.22,S)}if(x<0&&v===3){r(Ze,.415,.77,1.18,.044,-1.303,-.23,S),n(1520715,.061,.56,1.03,-1.091,-.21,S),n(a,.23,.034,1.03,-1.015,.065,S);for(const M of[-1,1])n(je,.25,.61,.033,-1.01,-.216,S+M*.517);for(let M=0;M<5;M++){const E=S+(M-2)*.187;i(o,.079,.115,-.976,-.419,E);for(let R=0;R<4;R++){const P=R*1.571+M,F=[-.977+Math.cos(P)*.05,-.175+.067*Math.sin(M*3+R),E+.07*Math.sin(P)];t(7316295,.007,[-.976,-.36,E],F),e(new Dn(1,8,5).scale(.055,.014,.033),R%2?9357407:5746025,...F,0,P,.53)}}n(Ze,.258,.063,1.08,-1.01,-.51,S),n(o,.026,.039,1.07,-.884,-.356,S)}if(T){const M=-x*.83;n(Ut,.62,.423,.046,x*1.192,.102,S,0,M),e(new ln(.58,.373),x>0?_:l,x*1.173,.105,S+.019,0,M),n(je,.61,.034,.362,x*1.051,-.124,S+.13,0,M),u(15,.551,.22,x*1.042,-.104,S+.131,-At,M),m(Ut,.012,[x*1.29,-.12,S+.2],[x*1.305,-.38,S+.42],[x*1.22,-.48,S+.21],[x*1.397,.06,S-.42])}if(v%3!==0)for(let M=0;M<3;M++)m([f,Ze,d][M],.014,[x*1.32,1.07,S+.805],[x*(1.21+M*.05),.89-M*.08,S+.29],[x*(1.22+M*.06),.72-M*.084,S-.17],[x*1.45,.906-M*.074,S-.58]);if(v===2&&x>0||v===7&&x<0){r(Ze,.19,.63,.88,.028,x*1.395,.2,S);for(let M=0;M<3;M++){const E=S+.235*(M-1);i(f,.085,.17,x*1.276,.26,E,0,0,At),i([o,d,je][M],.078,.1,x*1.181,.26,E,0,0,At),m(M===1?o:g,.033,[x*1.13,.26,E],[x*1.03,.18,E],[x*1.07,-.33-M*.07,E-.18],[x*1.43,-.57,E-.22])}}if(v===7&&x<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,S),r(Ze,.18,.38,.79,.08,-1.17,.467,S);for(let M=0;M<7;M++)r(12964315,.18,.149,.83,.045,-1.15,.169-M*.157,S);for(const M of[-1,1])n(o,.04,1.3,.062,-1.042,-.246,S+M*.313),n(d,.039,.095,.113,-1.02,-.15,S+M*.313)}if(v===4&&x<0||v===7&&x>0){r(Ze,.55,.063,.98,.019,x*1.236,-.36,S);for(let M=0;M<4;M++){const E=S+(M-1.5)*.207;i(je,.074,.24,x*1.21,-.2,E),i(M%2?o:d,.078,.039,x*1.21,-.065,E),i(Ze,.075,.097,x*1.21,-.195,E)}t(o,.015,[x*1.103,-.17,S-.46],[x*1.103,-.17,S+.46])}}}for(const x of[5.68,-3.2,-11.6]){for(const v of[-1,1])n(Ze,.64,3.2,.18,v*1.41,0,x),n(Ze,2.42,.57,.18,0,v*1.37,x);for(let v=0;v<4;v++)e(new $n(1.05+v*.075,.061,8,56),[o,Ze,je,Ze][v],0,0,x);for(let v=0;v<24;v++){const S=v*Math.PI/12,w=Math.cos(S),b=Math.sin(S);i(f,.035,.17,1.136*w,1.136*b,x+.063,At),i(Ze,.019,.025,1.136*w,1.136*b,x+.154,At),v%3===1&&(n(je,.095,.139,.151,1.024*w,1.024*b,x+.071,0,0,S),n(d,.058,.109,.074,1.017*w,1.017*b,x+.175,0,0,S))}for(const v of[-1,1]){e(new $n(.932,.028,6,19,.66),o,0,0,x+.216,0,0,v===1?-.33:Math.PI-.33);for(const S of[-.297,.297])t(je,.022,[.89*v,S,x+.216],[1.06*v,S,x+.08]);for(let S=0;S<3;S++)n(S===2?c:a,.065,.09,.04,v*(1.07+S*.093),.74,x+.11)}e(new ln(1.13,.219),h,0,1.285,x+.16)}i(je,1.7,.08,0,0,-11.81,At),i(o,.7,.09,0,0,-11.7,At),i(Ut,.6,.1,0,0,-11.64,At),e(new ln(.78,.48),_,0,0,-11.565);for(let x=0;x<2;x++){const v=x?-5.61:.54;for(const S of[-1,1]){const w=S*.24;n(f,.32,.078,.52,w,-1.442,v),m(o,.034,[w-.13,-1.4,v],[w-.12,-1.27,v],[w+.12,-1.27,v],[w+.13,-1.4,v])}}const p=s(),y=new Rt(new Dn(.014,8,6),c);return p.add(y),p.userData.tick=x=>{const v=x*.052%1*720;y.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},p}function k_(n,e){const t=new Nt,{put:i,ball:r,end:s}=Kn(),o=new jt({color:14805225,roughness:.32,metalness:.28,side:Qt}),a=new jt({color:[1787220,4078674,3355992][e],metalness:.27,roughness:.65,side:Qt}),c=new jt({color:11968888,metalness:.48,roughness:.4}),l=new Ct({color:n});function h(S,w,b,T){const M=new zs(b.map(G=>Q(...G))),E=4*(T.length-1),R=new Jr(M,E,1,10,!1),P=R.attributes.position,F=R.attributes.normal,k=Q(),V=Q();for(let G=0;G<=E;G++){M.getPointAt(G/E,k);const K=Math.min(T.length-2,Math.floor(G/4)),X=Ce.lerp(T[K],T[K+1],G/4-K);for(let ue=G*11;ue<G*11+11;ue++)V.fromBufferAttribute(F,ue).multiplyScalar(X).add(k),P.setXYZ(ue,V.x,V.y,V.z)}R.computeVertexNormals(),S.put(R,w,0,0,0)}const u={put:i},d=Kn();function f(S,w){i(new na(S.map(([b,T])=>new be(b,T)),48).scale(1,.96,.81),w,0,0,0)}f([[.001,.012],[.12,.016],[.115,.045],[.084,.206],[.067,.271],[.089,.323],[.065,.35],[.033,.355]],a),f([[.042,.335],[.126,.313],[.113,.337],[.063,.369],[.045,.375],[.027,.386]],o);for(const[S,w]of[[.116,.036],[.119,.318],[.074,.349],[.052,.365]])i(new $n(S,.0025,6,48).scale(1,.81,1),c,0,w*.96,0,Math.PI/2);for(const S of[-1,1]){let T=function(R,P,F=0){const k=.079+.046*(1-R)**2+.012*R**4+F,V=.13+P*1.29+.18*(1-R);return[S*k*Math.sin(V),.018+.299*R+.036*P*(1-R),k*.82*Math.cos(V)]};var v=T;const w=new ln(1,1,8,22),b=w.attributes.position;for(let R=0;R<b.count;R++)b.setXYZ(R,...T(b.getY(R)+.5,b.getX(R)+.5));for(const R of[0,.22,.42,.62]){const P=[0,.12,.34,.59,.84,1].map(F=>T(F,R*(1-F*.8),.001));h(u,R===.22?l:c,P,[3e-4,.0016,.0012,7e-4])}w.computeVertexNormals(),i(w,o,0,0,0);const M=[S*.128,.215,.033],E=[S*.069,.241,.142];h(u,a,[[S*.082,.307,0],[S*.117,.278,.012],M],[.022,.029,.023,.017]),r(c,.019,.019,.019,...M),h(d,o,[M,[S*.108,.219,.085],E],[.016,.023,.021,.014,.012]),h(d,l,[[S*.139,.227,.048],[S*.119,.237,.09],[S*.082,.25,.138]],[4e-4,.002,5e-4]),d.ball(c,.016,.014,.009,...E,0,-S*.55),d.ball(o,.026,.012,.033,S*.057,.244,.16,0,-S*.49);for(const R of[-1,0,1]){const P=R===-1,F=.05+.015*R,k=.177+.005*R,V=[[S*F,.244,k-.01],[S*(F-.004),.249,k+.004],[S*(F-.008+.005*R),P?.261:.252,k+.016],[S*(F-.015+.006*R),P?.267:.262-.004*R,k+(P?.02:.032-.005*R*R)],[S*(F-.022+.007*R),P?.266:.273-.006*R,k+(P?.021:.036-.005*R*R)]];h(d,a,V,[.006,.007,.0047,.005,.0037,.004,.002]),h(d,o,V.slice(0,3),[.006,.0078,.0051]),h(d,c,V.slice(2),[.004,.0052,.003]),d.ball(l,.0034,.0043,.0035,...V[4])}}const g=d.end(),_=new Nt;_.position.set(0,.215,.033),g.position.copy(_.position).negate(),_.add(g),t.add(_);const m=new Rt(new dc(.012),l);m.position.set(0,.296,.19),_.add(m),m.position.sub(_.position),r(c,.022,.029,.011,0,.292,.082),r(l,.013,.021,.007,0,.293,.091),t.add(s());const p=Kn();p.ball(o,.074,.094,.071,0,0,0),p.ball(660774,.061,.064,.042,0,-.003,.044);for(const S of[-1,1]){for(let w=0;w<3;w++){const b=[.009,.022,.036,.048].map((T,M)=>{const E=.006+.004*M-.009*w;return[S*T,E,.044+.042*Math.sqrt(1-(T/.061)**2-((E+.003)/.064)**2)]});h(p,l,b,[4e-4,w===0?.003:.0012,.001,2e-4])}for(let w=0;w<3;w++){const b=[[.063,-.019,0],[.084,.016,-.005],[.09+.007*w,.062-.022*w,-.02],[.081+.01*w,.115-.024*w,-.054]];h(p,w===1?c:o,b.map(([T,M,E])=>[S*T,M,E]),[.009,.014,.008,4e-4])}p.ball(c,.008,.039,.023,S*.071,-.002,.002),p.ball(o,.016,.041,.034,S*.063,.006,-.008,0,0,-S*.21)}p.ball(c,.009,.031,.009,0,.063,.057),p.ball(l,.0035,.014,.005,0,.059,.066);const y=p.end();y.position.y=.417,t.add(y);const x=new Ke(n);return t.userData.animate=(S,w)=>{const b=S*.73+e*2.1;t.position.y=-.47+.003*Math.sin(b),_.rotation.x=-.09*Math.sin(b)-.37*w,m.rotation.set(b,2*b,0),m.position.y=.081+.006*Math.sin(b*2),y.rotation.set(.21-.41*w+.019*Math.sin(b),.08*Math.sin(b*.42),0),l.color.copy(x).multiplyScalar(.8+.12*Math.sin(b)+w*.65)},t}const V_=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let Ao;function Gp(){Ao||(Ao=new Image,Ao.src="./maps/pale-blue-dot.jpg")}function H_(n,e){const t=new Nt;n.add(t);const i=Q();let r=0,s;if(e==="pale"){Gp();const a=tn(1584,1568,()=>{}),c=new Rt(new ln(10.1,10),new Ct({map:a}));t.add(c),c.position.set(0,.64,-11);const l=new Rt(new Qi(.13,.142,64),new Ct({transparent:!0,color:16768926}));l.position.set(.95,.44,-10.97),t.add(l);const h=tn(1024,92,f=>{f.fillStyle="white",f.font="500 31px system-ui",f.textAlign="center",f.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),u=new Rt(new ln(6.9,.62),new Ct({map:h,transparent:!0}));u.position.set(0,4.49,-10.98),t.add(u);let d=!1;s=f=>{!d&&Ao.naturalWidth&&(a.image.getContext("2d").drawImage(Ao,0,0,1584,1568),a.needsUpdate=!0,d=!0),l.visible=d&&f<9,l.material.opacity=Math.min(1,Math.max(0,(f-1)*.8),Math.max(0,9-f)),l.scale.setScalar(1+2.2*Math.exp(-f*.85)),t.scale.setScalar(.99)}}else{let h=function(M,E,R,P){const F=new bt;F.setAttribute("position",new Qe(M,3)),F.setAttribute("color",new Qe(E,3));const k=new uc(F,new Qo({map:l,size:R,vertexColors:!0,blending:Ls,transparent:!0,depthWrite:!1}));return k.frustumCulled=!1,k.material.onBeforeCompile=V=>{V.uniforms.travel={value:i},V.uniforms.period={value:P},V.uniforms.center={value:k.position},V.vertexShader=`uniform vec3 travel,period,center;
`+V.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(k),k};var o=h;let a=3432;const c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l=tn(64,64,M=>{const E=M.createRadialGradient(32,32,0,32,32,32);for(const[R,P]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])E.addColorStop(R,"rgba(255,255,255,"+P+")");M.fillStyle=E,M.fillRect(0,0,64,64)}),u=[],d=[],f=[],g=[],_=Array.from({length:382},()=>Q(c()-.5,c()-.5,c()-.5).multiplyScalar(110)).filter(M=>M.length()<55);_.push(Q(0,1,-31),Q(-9,5,-38),Q(7,-5,-40),Q(12,9,-45),Q(-6,-8,-25));for(const M of _){const E=_.slice().sort((R,P)=>R.distanceToSquared(M)-P.distanceToSquared(M));for(const R of E.slice(1,5)){const P=c();for(let F=0;F<54;F++){const k=c(),V=.12+c()**3*2.7,G=M.clone().lerp(R,k);G.y+=Math.sin(Math.PI*k)*.087*M.distanceTo(R),G.addScaledVector(Q(c()-.5,c()-.5,c()-.5),V),u.push(...G),d.push(.25+.57*P,.35+.21*P,1-.46*P)}}f.push(...M),g.push(1,.55,.18)}const m=h(u,d,.43,Q(110,110,110)),p=h(f,g,3.3,Q(110,110,110)),y=[],x=[],v=[],S=[];for(let M=0;M<34e3;M++){const E=M%24,R=c()*Math.PI*2,P=Q(Math.cos(R),Math.sin(R),0).multiplyScalar(8+c()**5*.42);P.applyAxisAngle(Q(0,1,0),E*Math.PI/24).applyAxisAngle(Q(0,0,1),.49),y.push(...P),x.push(.21+.72*Math.abs(Math.cos(R)),.78,.99)}const w=h(y,x,.126,Q(78,78,78)),b=Array.from({length:850},(M,E)=>{const R=c()**1.55*2.2,P=R*3.2+E%2*Math.PI+c()*.53;return Q(R*Math.cos(P),R*Math.sin(P),.14*(c()-.5)).applyAxisAngle(Q(1,0,0),.93)});for(let M=-2;M<=2;M++)for(let E=-1;E<=1;E++)for(let R=-2;R<=1;R++)for(const P of b){v.push(P.x+M*8,P.y+E*6,P.z+R*9);const F=P.length()*.45;S.push(1-.65*F,.64,.34+.66*F)}const T=h(v,S,.16,Q(40,18,36));s=M=>{const E=M%34,R=Ce.smoothstep(E,11,13)*(1-Ce.smoothstep(E,21,23)),P=Ce.smoothstep(E,21,23)*(1-Ce.smoothstep(E,32,34));for(const F of[m,p])F.position.z=6+Math.sin(M*.1)*9,F.rotation.y=M*.026,F.material.opacity=.19+.81*(1-R-P);w.visible=R>0,w.material.opacity=R,w.position.set(0,.9,-23),w.rotation.set(.14+M*.06,M*.19,M*.04),T.visible=P>0,T.material.opacity=P,T.position.set(0,0,-8+(E-21)*.83),T.rotation.z=.32}}return{mode:e,fly(a,c,l){const h=Math.min(1,a.length())*Ce.clamp(4*l,.24,31);return h&&i.addScaledVector(a,h*c/a.length()),h/1e3},update(a){r+=a,s(r);const c=r%34;return c<4?-1:c<12?0:c<22?1:2},dispose(){t.removeFromParent(),t.traverse(a=>{a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()})}}}function G_(){const n=new AudioContext,e=n.createGain(),t=n.createGain(),i=n.createDelay(2),r=n.createGain(),s=n.createBiquadFilter();t.gain.value=0,t.connect(n.destination),e.connect(t),i.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(i).connect(s).connect(r),r.connect(t),r.connect(i);function o(v,S,w,b,T,M="sine",E=v){const R=n.createOscillator(),P=n.createGain();R.type=M,R.frequency.setValueAtTime(v,S),R.frequency.exponentialRampToValueAtTime(E,S+b),P.gain.setValueAtTime(1e-5,S),P.gain.exponentialRampToValueAtTime(T,S+w),P.gain.exponentialRampToValueAtTime(1e-5,S+b),R.connect(P).connect(e),R.start(S),R.stop(S+b+.1)}const a=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],c=v=>110*2**(v/12);let l=0,h=0;function u(){if(!(n.state!=="running"||document.hidden))for(h<n.currentTime&&(h=n.currentTime+.03);h<n.currentTime+1.8;){const v=a[l%4];for(const[S,w]of v.entries())for(const b of[.997,1.003])o(c(w)*b,h,1.9+S*.23,19,.051/(1+S*.63));for(let S=0;S<4;S++){const w=v[2+(S*2+l)%3]+(S===1?12:0),b=h+[.13,2.52,4.2,6.72][S];o(c(w),b,.085,6,.036),o(c(w)*2.005,b,.033,2.2,.008)}h+=8.4,l++}}const d=n.createBuffer(1,n.sampleRate*3,n.sampleRate),f=d.getChannelData(0);for(let v=0;v<f.length;v++)f[v]=Math.random()*2-1;const g=n.createBufferSource(),_=n.createBiquadFilter(),m=n.createGain();g.buffer=d,g.loop=!0,m.gain.value=0,g.connect(_).connect(m).connect(t),g.start();const p=n.createOscillator(),y=n.createGain();p.frequency.value=54.9,y.gain.value=0,p.connect(y).connect(t),p.start(),n.onstatechange=u,setInterval(u,750);let x=-1;return{enable(v){v&&(n.resume().then(u),u()),t.gain.setTargetAtTime(v?.85:0,n.currentTime,.09)},update(v,S){const w=n.currentTime;w-x<.06||(x=w,m.gain.setTargetAtTime(.54*v,w,.18),_.frequency.setTargetAtTime(135+v*1210,w,.2),y.gain.setTargetAtTime(S*.12,w,.32))},cue(v){const S=n.currentTime+.01;if(v==="launch"&&o(72,S,.14,2.35,.15,"sine",303),v==="click"&&o(660,S,.009,.24,.043,"sine",875),v==="touchdown"&&o(125,S,.023,.88,.16,"sine",40),v==="ping")for(const[w,b]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])o(b,S+w,.013,.26,.094);if(v==="arrive")for(const[w,b]of[330,494,660].entries())o(b,S+w*.17,.058,2.3,.066)}}}const ji=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([n,e,t,i,r,s,o,a],c)=>({id:n,name:e,kind:t,lat:r,lon:s,year:i,relief:o,info:a,seed:362+c*31,china:n.startsWith("ce"),rover:c>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),lt=Math.PI,Ro=Ce.clamp,zr=Ce.smoothstep;function xc(n,e){n=Ro(n,-90,90),e=Ro(e,-180,180);const t=Math.imul(Math.round((n+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:n,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(n).toFixed(3)+"°"+(n<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function Rh(n,e){const t=n.lat*lt/180,i=e.lat*lt/180,r=(e.lon-n.lon)*lt/180,s=Math.sin(r)*Math.cos(i),o=Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(r),a=1737*Math.atan2(Math.hypot(o,s),Math.sin(t)*Math.sin(i)+Math.cos(t)*Math.cos(i)*Math.cos(r)),c=(360+Math.atan2(s,o)*180/lt)%360,h=(Di.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(c/45)%8];return{km:a,deg:c,text:a<.001?tt("当前地点"):h+" "+Math.round(c)%360+"° · "+(a<1?Math.round(a*1e3)+" m":a.toFixed(1)+" km")}}const at=12040377,dt=1645602,It=15591900,Vt=7502211;function W_(n,e){const{box:t,rod:i,ball:r,cyl:s,put:o,end:a}=Kn(),c=tn(256,256,p=>{p.fillStyle="#cd872a",p.fillRect(0,0,256,256);for(let y=0;y<3100;y++){const x=e()*256,v=e()*256,S=2+e()*28;p.fillStyle=e()<.5?"#ffea8366":"#5e210756",p.beginPath(),p.moveTo(x,v),p.lineTo(x+e()*S,v+e()*S),p.lineTo(x-S,v+3),p.fill()}});c.wrapS=c.wrapT=Ki,c.repeat.set(3,2);const l=new jt({map:c,bumpMap:c,bumpScale:.055,metalness:.24,roughness:.49}),h=new jt({map:tn(512,256,p=>{p.fillStyle="#bac1cb",p.fillRect(0,0,512,256);for(let y=0;y<512;y+=32)for(let x=0;x<256;x+=32)p.fillStyle=e()<.5?"#152855":"#243970",p.fillRect(y+1,x+1,31,31),p.fillStyle="#779ade",p.fillRect(y+16,x,1,32)}),roughness:.38,side:Qt}),u=new Ct({side:Qt,map:tn(384,240,p=>{p.fillStyle=n.china?"#eb2020":"#b42131",p.fillRect(0,0,384,240);function y(x,v,S,w=0){p.beginPath();for(let b=0;b<10;b++){const T=b*lt/5+w,M=b%2?S*.39:S;p.lineTo(x+Math.sin(T)*M,v-Math.cos(T)*M)}p.fill()}if(n.china){p.fillStyle="#ffe950",y(64,60,36);for(const[x,v]of[[128,24],[154,48],[154,84],[128,108]])y(x,v,12,Math.atan2(64-x,v-60))}else{p.fillStyle="white";for(let x=1;x<13;x+=2)p.fillRect(0,240*x/13,384,240/13);p.fillStyle="#18386c",p.fillRect(0,0,159,130),p.fillStyle="white";for(let x=0;x<9;x++)for(let v=0;v<6-x%2;v++)y(13+26*v+13*(x%2),7+14.4*x,5.6)}})});function d(p,y,x,v){i(at,.022,[p,y-.77,x],[p,y,x]),o(new Dn(v,24,8,0,2*lt,0,1.25).scale(1,.43,1),It,p,y,x,-2.36),r(Vt,v*.75,v*.08,v*.75,p,y+.09*v,x+.09*v,.79);for(let S=0;S<3;S++){const w=S*2*lt/3;i(dt,.009,[p+v*.79*Math.cos(w),y+v*.6*Math.sin(w),x-v*.6*Math.sin(w)],[p,y+v*.64,x+v*.64])}r(l,.055,.05,.055,p,y+v*.64,x+v*.64)}const f=n.china,g=f?1.05:2.08,_=f?1.32:2.35;o(new Wt(g,g,f?1.04:1.72,8),l,0,_,0,0,lt/8);for(const p of[-1,1])for(const y of[-1,1]){const x=p*g*1.5,v=y*g*1.5;s(l,f?.24:.46,.1,x,.068,v),s(Vt,f?.13:.31,.07,x,.15,v),o(new Wt(f?.105:.18,f?.24:.46,.09,22),l,x,.124,v);for(const S of[.165,.29,.63,.72]){const w=b=>[x*(1-.58*b),.18+b*(_+.1),v*(1-.58*b)];i(S>.5?dt:at,f?.089:.118,w(S),w(S+.039))}for(const S of[-1,1])i(at,.025,[x,.16,v],[x*.48+S*.16,_*.71,v*.48-S*.16]),i(dt,.019,[x*.75,.52*_,v*.75],[x*.39+S*.34,_*.86,v*.39-S*.34]);i(at,.068,[x,.18,v],[x*.42,_+.28,v*.42]),i(l,.105,[x*.8,_*.32,v*.8],[x*.5,_,v*.5]);for(const S of[0,1])i(dt,.045,[x,.19,v],[S?0:x*.55,_*.68,S?v*.55:0]);t(dt,.13,_*.67,.13,p*.65*g,_,y*.65*g)}if(o(new Wt(.21*g,.43*g,_*.41,24),Vt,0,_*.49,0),f){t(at,1.92,.12,1.92,0,1.89,0);for(const p of[-1,1]){t(dt,1.56,.055,1.39,1.83*p,1.89,0,.25),t(h,1.49,.059,1.34,1.83*p,1.9,0,.25);for(const y of[-.55,.55])i(at,.026,[.8*p,1.21,y],[2*p,1.83,y]);i(at,.022,[.79*p,1.89,-.68],[.79*p,2.83,-.68]),t(at,.28,.075,3.82,.44*p,.73,2.64,.395);for(let y=0;y<21;y++)t(Vt,.31,.05,.035,.44*p,1.48-y*.068,1.02+y*.164,.395)}for(const p of[-1,1]){for(let y=0;y<4;y++)t(at,.052,.055,1.41,p*(1.059+y*.513),1.912,0,.25),t(dt,.043,.09,.07,p*.44,1.43-y*.48,1.12+y*1.15,.395);t(It,.39,.51,.14,p*.61,1.45,.818);for(let y=0;y<7;y++)t(Vt,.304,.023,.057,p*.61,1.265+y*.057,.894);t(l,.21,.146,.264,p*.81,2.01,.624),s(dt,.058,.102,p*.81,2.01,.778,lt/2);for(const y of[0,1,2])i(It,.011,[p*.79,2.74-y*.08,-.68],[p*(1.09-y*.06),2.74-y*.08,-.68])}for(let p=0;p<19;p++)t(at,.029,.028,.25,-.86+p*.095,1.971,.816);t(It,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),t(u,.53,.32,.01,0,1.64,.975)}else{o(new Wt(1.85,2.17,.26,8),dt,0,3.26,0,0,lt/8),t(Vt,2.3,2.1,2.6,0,4.48,-.36);const p=tn(512,512,b=>{b.fillStyle="#b8b9b2",b.fillRect(0,0,512,512);for(let T=0;T<512;T+=128)for(let M=0;M<512;M+=86){b.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",b.fillRect(M+1,T+1,84,126),b.strokeStyle="#676965",b.strokeRect(M+1,T+1,84,126);for(let E=0;E<8;E++)b.fillStyle="#565752",b.fillRect(M+4+E*11,T+4,2,2),b.fillRect(M+4+E*11,T+122,2,2)}}),y=new jt({map:p,bumpMap:p,bumpScale:.014,metalness:.19,roughness:.51});o(new Wt(1.43,1.43,1.75,8),y,0,4.64,.74,lt/2,0,lt/8);for(const b of[-1,1]){t(dt,.99,1.53,1.75,1.37*b,4.46,-.69),r(b<0?l:at,.53,.74,.69,1.54*b,4.8,.35),t(Vt,.62,.9,.66,b*.93,5.48,-.48);for(const T of[-.95,.56])s(dt,.11,.37,b*1.91,4.27,T);i(at,.021,[b*.72,5.43,0],[b*.72,6.98,0]),i(It,.025,[b*.52,6.83,0],[b*.92,6.83,0]),i(at,.037,[b*.27,3.38,2.11],[b*.27,.28,3.58])}for(let b=0;b<6;b++)t(dt,.033,1.57,.045,-1.36+b*.54,2.38,1.93),t(at,.28,.114,.12,-.74+b*.296,5.56,1.42);for(const b of[-1,1]){for(let T=0;T<4;T++)t(at,.024,.91,.04,b*(1.2+T*.11),4.41,.96);i(It,.024,[b*.54,3.51,2.39],[b*.54,4.06,2.39]),i(It,.024,[b*.54,4.06,2.39],[b*.54,4.28,1.61]),i(at,.039,[b*.6,3.51,2.39],[b*.6,3.02,1.91])}t(dt,1.01,1.14,.14,0,4.05,1.675),t(It,.93,1.06,.14,0,4.05,1.68),t(u,.56,.32,.025,0,4.17,1.77),t(at,1.34,.12,1.06,0,3.46,2.01);for(let b=0;b<10;b++)t(at,.53,.044,.095,0,.43+b*.305,3.5-b*.145);d(-.75,6.35,-.48,.57),d(-1.43,6.76,.41,.53),i(at,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),i(dt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(dt,.71,.143,.17,.27,5.86,1.527);for(let b=0;b<6;b++)t(at,.043,.14,.038,.012+.099*b,5.86,1.621);for(const b of[-1,1]){t(dt,1.09,.072,.41,b*.7,5.412,1.778,0,0,-b*.149),t(at,1.113,.026,.408,b*.7,5.461,1.775,0,0,-b*.149),t(dt,.16,.78,.26,b*1.228,4.976,1.55,0,0,b*.21),t(l,.225,.62,.25,b*1.183,4.12,1.41);for(let T=0;T<7;T++)t(T%2===0?Vt:dt,.031,.55,.33,b*(.46+.132*T),5.691,.787);i(at,.021,[b*.18,5.56,1.652],[b*.14,4.68,1.659]),t(dt,.36,.22,.1,b*.69,4.303,1.68);for(let T=0;T<4;T++)t(at,.31,.017,.028,b*.69,4.227+T*.05,1.74)}const x=new jt({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const b of[-1,1]){const M=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([E,R])=>new be(b*E,R));o(new pc(new _h(M)),x,0,0,1.686);for(let E=0;E<4;E++){const R=M[E],P=M[(E+1)%4];i(dt,.055,[R.x,R.y,1.68],[P.x,P.y,1.68]),i(Vt,.016,[R.x,R.y,1.734],[P.x,P.y,1.734])}for(let E=0;E<4;E++)t(Vt,.035,.31,.043,b*(.71+.095*E),4.24,1.646);i(It,.024,[b*.46,4.59,1.78],[b*1.21,4.53,1.68]),t(Vt,.13,.44,.06,b*.49,4.04,1.764);for(const E of[3.69,4.39])t(at,.21,.09,.065,b*.45,E,1.8);i(dt,.045,[b*.44,3.34,2.42],[b*.44,.32,3.76]);for(const E of[-1.12,.86]){t(l,.43,.4,.52,b*1.91,4.55,E);for(const R of[-1,1])o(new Wt(.079,.145,.24,12),Vt,b*2.15,4.55+R*.11,E,0,0,b*lt/2),s(dt,.14,.01,b*2.276,4.55+R*.11,E,0,0,lt/2),o(new Wt(.065,.133,.24,12),dt,b*1.89,4.55+.31*R,E,0,0,R>0?lt:0)}for(let E=0;E<3;E++)t(E===1?dt:l,.49,.51,.19,b*1.26,1.77+E*.55,1.62),t(Vt,.54,.03,.22,b*1.26,1.54+E*.55,1.62)}for(let b=0;b<11;b++)t(Vt,.7,.021,.018,0,3.535,1.65+.084*b);t(dt,.34,.107,.049,0,3.782,1.77),i(at,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),o(new Wt(.55,.71,.31,24),dt,0,6.01,.74),s(at,.56,.065,0,6.195,.74),s(dt,.41,.067,0,6.206,.74);for(let b=0;b<24;b++){const T=b*lt/12;s(It,.021,.048,.497*Math.cos(T),6.24,.74+.497*Math.sin(T))}const v=[];for(let b=0;b<30;b++)v.push(Q(-3.76-.097*b,.016,5+.36*Math.sin(b*.41)));o(new Jr(new zs(v),54,.014,5),dt,0,0,0),o(new Wt(.28,.56,.17,12),It,-6.64,.11,4.78),s(l,.24,.34,-6.64,.36,4.78),s(at,.26,.057,-6.64,.55,4.78);for(let b=0;b<3;b++){const T=b*lt*2/3;i(dt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(T),.015,4.78+.63*Math.cos(T)])}const S=new ln(1.52,.94,32,6),w=S.attributes.position;for(let b=0;b<w.count;b++)w.setZ(b,.067*Math.sin(14*w.getX(b)+w.getY(b)*3)+.04*Math.cos(w.getX(b)*8));o(S,u,5.49,1.91,3),s(at,.022,2.48,4.72,1.24,3),t(at,1.57,.025,.025,5.49,2.39,3),t(It,.85,.08,.63,-3.8,.41,5,.7);for(let b=0;b<10;b++)for(let T=0;T<6;T++)t(11720427,.06,.04,.062,-4.16+.08*b,.61-.062*T,4.85+.074*T,.7);for(const b of[-1,1])i(at,.026,[-3.8+b*.34,0,5.29],[-3.8+b*.34,.46,4.93])}if(n.id==="a12"){for(let x=0;x<3;x++){const v=x*lt*2/3,S=Math.cos(v),w=Math.sin(v);s(It,.28,.09,8+S*1.9,.05,-7+w*1.9),i(It,.05,[8+1.9*S,.1,-7+1.9*w],[8,1.48,-7]),i(It,.038,[8+1.9*S,.1,-7+1.9*w],[8,.71,-7])}t(It,1.05,.58,.92,8,1.04,-7),s(It,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),t(h,1.97,.08,1.06,8,3.04,-7,.75)}if(n.id==="a14"){for(const p of[-1,1])s(dt,.26,.134,6.4+.48*p,.263,5,0,0,lt/2),s(at,.17,.14,6.4+.48*p,.263,5,0,0,lt/2),i(at,.022,[6.4+.41*p,.34,5],[6.4+.28*p,.89,6.28]);t(at,.58,.04,.04,6.4,.89,6.28),t(It,.94,.26,1.16,6.4,.52,5);for(let p=0;p<4;p++)s(Vt,.07,.72,6.08+p*.17,.91,4.57);t(l,.61,.34,.51,6.48,.79,5.11)}if(f||n.rover){const p=f?4:6.7,y=f?5.4:6.5,x=f?.58:.92,v=f?3:2;for(const S of[-1,1])for(let w=0;w<v;w++){const b=(w/(v-1)-.5)*(f?1.03:2.26),T=f?.165:.39;s(dt,T,.19,p+x*S,T,y+b,0,0,lt/2),s(f?l:Vt,T*.65,.2,p+x*S,T,y+b,0,0,lt/2);for(let M=0;M<18;M++){const E=M*lt/9;t(at,.205,.02,.024,p+x*S,T+T*Math.cos(E),y+b+T*Math.sin(E),E)}i(at,.032,[p+x*S,T,y+b],[p,.48,y+b*.61])}if(t(l,x*1.58,.36,f?1.38:2.65,p,.5,y),f){for(const w of[-1,1])t(h,.71,.038,1.28,p+.86*w,.72,y,0,0,.12*w),t(dt,.71,.025,1.29,p+.86*w,.687,y,0,0,.12*w);t(It,.85,.055,1.29,p,.71,y),t(u,.39,.23,.01,p,.5,y+.695),s(at,.038,.72,p,1.03,y+.38),t(It,.4,.16,.18,p,1.41,y+.38),t(dt,.47,.18,.123,p,1.416,y+.45);for(const w of[-1,1]){const b=p+.134*w;for(const[T,M,E]of[[.087,.53,at],[.073,.55,dt],[.047,.564,2707820],[.029,.57,dt]])s(E,T,.02,b,1.414,y+M,lt/2);t(Vt,.045,.39,1.42,p+.454*w,.51,y),t(It,.146,.104,.092,p+.332*w,.606,y+.713),s(dt,.035,.056,p+.332*w,.606,y+.78,lt/2);for(const T of[-.64,0,.64])t(at,.697,.046,.019,p+.86*w,.723,y+T,0,0,.12*w);for(const T of[.51,1.21])t(at,.017,.052,1.303,p+T*w,.718+(T-.86)*.12,y);for(let T=0;T<3;T++){const M=p+x*w,E=(T-1)*.515;i(It,.036,[M,.17,y+E],[p+.51*w,.42,y+E*.54]),i(Vt,.022,[M,.184,y+E],[p+.51*w,.39,y+E*.54-.18]),s(at,.062,.253,M,.165,y+E,0,0,lt/2);for(let R=0;R<8;R++){const P=R*lt/4;i(Vt,.009,[M+w*.106,.165,y+E],[M+w*.106,.165+.136*Math.sin(P),y+E+.136*Math.cos(P)])}}}for(let w=0;w<9;w++)s(w%3?at:dt,.048,.027,p,.784+w*.063,y+.38);const S=[Q(p-.13,.75,y+.25),Q(p-.059,.86,y+.42),Q(p-.071,1.2,y+.42),Q(p,1.376,y+.39)];o(new Jr(new zs(S),14,.013,6),dt,0,0,0),s(It,.155,.079,p,.77,y+.38),t(Vt,.42,.095,.31,p+.18,.781,y-.27);for(let w=0;w<8;w++)t(dt,.022,.021,.265,p+.028+w*.044,.836,y-.27);s(at,.011,.643,p+.326,1.053,y-.49),r(It,.03,.03,.03,p+.326,1.37,y-.49),d(p-.2,1.12,y-.37,.24)}else{for(const S of[-1,1])t(It,.55,.64,.1,p+S*.39,1,y-.34,-.21);d(p+.58,1.71,y+.9,.42),s(Vt,.023,2,p-.62,1.37,y+.94)}}const m=a();for(const p of m.children)p.castShadow=p.receiveShadow=!0;return m}function X_(n){const e=Kn();if(!n.china)for(let t=0;t<39;t++){const i=t/38,r=i<.47?i*10:4.7+(i-.47)*5,s=3.84+Math.sin(i*lt)*1.65+(t%2?.11:-.11)+Math.max(i-.48,0)*11,o=i<.47?-.33:-1.12;for(let a=0;a<9;a++)e.box(4802372,.023,.006,.119,r+(a-4)*.032*Math.cos(o),.006,s-(a-4)*.032*Math.sin(o),0,o)}if(n.rover||n.china){const t=n.china?4:6.7,i=n.china?5.4:6.5;if(n.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,o=s*lt,a=t*.5;for(const c of[-1,1]){const l=a+c*(n.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,a-l*Math.cos(o),.0045,i-.4+l*Math.sin(o),0,o)}}}return e.end()}function q_(n,e,t){const i=Array.from({length:37},()=>{const m=t()*lt*2,p=2+t()**2*28,y=22+p+t()*114;return[y*Math.sin(m),y*Math.cos(m),p]});if(e.custom){i.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let m=0;m<22;m++){const p=t()*2*lt,y=1.9+5*t(),x=13+y+t()*47;i.push([Math.sin(p)*x,Math.cos(p)*x,y])}}function r(m,p){const y=Math.hypot(m,p);if(!e.custom&&y<14)return 0;let x=.28*Math.sin(m*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(m*1.18-p*1.31);x+=e.relief*.47*Math.sin(m*.082)*Math.cos(p*.046);for(const[b,T,M]of i){const E=((m-b)**2+(p-T)**2)/(M*M);E<2.25&&(x+=M*(.075*Math.exp(-12*(E-1)**2)-.24*(1-zr(E,0,1))))}const v=Math.atan2(m,p),S=e.seed,w=1.7+.58*Math.sin(7*v+S)+.32*Math.cos(v*21)+.13*Math.cos(v*49+S)+.06*Math.cos(133*v);return x*(e.custom?zr(y,2,6):zr(y,14,32))+e.relief*w*3.7*zr(y,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const s=new ln(520,520,244,244).rotateX(-lt/2),o=s.attributes.position,a=[];for(let m=0;m<o.count;m++){const p=o.getX(m),y=o.getZ(m),x=r(p,y);o.setY(m,x),s.attributes.uv.setXY(m,p/8,y/8);const v=e.custom?0:Math.exp(-.087*(p*p+y*y)),S=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*y));a.push(S,S*.968,S*.95)}s.setAttribute("color",new Qe(a,3)),s.computeVertexNormals();const c=tn(768,768,(m,p,y)=>{const x=m.createImageData(p,y);for(let v=0;v<x.data.length;v+=4){const S=132+68*t()+31*t();x.data.set([S,S,S,255],v)}m.putImageData(x,0,0);for(let v=0;v<480;v++){const S=t()*p,w=t()*y,b=t()*74+7,T=m.createRadialGradient(S,w,0,S,w,b);T.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),T.addColorStop(1,"#88888800"),m.fillStyle=T,m.fillRect(S-b,w-b,2*b,2*b)}for(let v=0;v<14e3;v++){const S=t()*p,w=t()*y,b=.4+t()**8*5;m.fillStyle="#25252859",m.beginPath(),m.ellipse(S+b*.61,w,b*1.24,b*.68,-.3,0,2*lt),m.fill(),m.fillStyle="#e3dfda6b",m.beginPath(),m.arc(S,w,b*.71,0,2*lt),m.fill()}});c.wrapT=c.wrapS=Ki,c.anisotropy=4;const l=new jt({vertexColors:!0,map:c,bumpMap:c,bumpScale:.026,roughness:1});if(e.id==="a17"){const m=new Rt(new ea(1.2,29),new jt({map:c,color:11626561}));m.rotation.x=-lt/2,m.position.set(-5.6,.003,2.7),m.scale.y=.57,m.receiveShadow=!0,n.add(m)}const h=new Rt(s,l);h.receiveShadow=!0,n.add(h);const u=new Zr(1,2),d=u.attributes.position;for(let m=0;m<d.count;m++){const p=d.getX(m),y=d.getY(m),x=d.getZ(m),v=.86+.15*Math.sin(5*p+3*x)*Math.cos(7*y)+.084*Math.cos(11*x-3*y);d.setXYZ(m,p*v+.21*y,Math.min(.61,y*v),x*v)}u.computeVertexNormals();const f=new $i(u,new jt({map:c,bumpMap:c,bumpScale:.067,roughness:1}),2700),g=new Pt,_=new Ke;for(let m=0;m<f.count;m++){const p=t()*lt*2,y=1+t()**2*103,x=Math.cos(p)*y,v=Math.sin(p)*y,S=.018+t()**7*(y<11?.14:y<21?.42:1.56);g.position.set(x,r(x,v)-S*.18,v),g.scale.set(S*(1+t()*.88),S*.77,S),g.rotation.set(t(),t()*6,t()*.7),g.updateMatrix(),f.setMatrixAt(m,g.matrix),f.setColorAt(m,_.setScalar(.18+t()*.49))}return f.castShadow=f.receiveShadow=!0,n.add(f),r}function Y_(n,e,t,i){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Nt;n.add(o);const a=q_(o,t,s);t.custom||o.add(W_(t,s),X_(t));const c=new Wl(16774631,3.48);c.position.set(-33,17,13),c.castShadow=!0;const l=c.shadow;l.mapSize.setScalar(i?1024:2048),Object.assign(l.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),l.camera.updateProjectionMatrix(),l.bias=-15e-5,l.normalBias=.023,l.autoUpdate=!1,l.needsUpdate=!0,e.shadowMap.enabled=!0,o.add(c,c.target,new Sh(10859222,12893618,.39));const h=new Nt;n.add(h);const u=[];for(let w=0;w<3e3;w++)u.push(...Q().setFromSphericalCoords(2700,Math.acos(s()),s()*lt*2));const d=new bt;d.setAttribute("position",new Qe(u,3)),h.add(new uc(d,new Qo({color:8489121,size:1.1,sizeAttenuation:!1})));const f=Math.asin(Math.cos(t.lat*lt/180)*Math.cos(t.lon*lt/180));let g;if(f>0){const w=new yh().load("./maps/2k_earth_daymap.jpg");w.colorSpace=xn,g=new Rt(new Dn(28,48,32),new jt({map:w,emissiveMap:w,emissive:7638718})),g.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580),g.rotation.set(.46,-.74,-.3),h.add(g)}const _=Q(),m=Q(),p=t.custom?0:t.china?10.9:t.rover?17:14,y={site:t,group:o,sky:h,location:t,altitude:0,speed:0,descent:0,eye:_,reset:x,update:v,dispose:S};y.earthrise=w=>{if(!g)return;const b=-.04+.32*zr(w,0,9);g.position.set(-.24,Math.sin(b),-Math.cos(b)).setLength(1580),g.scale.setScalar(1.52)};function x(){g&&(g.scale.setScalar(1),g.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580)),y.descent=4,_.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,p+14),v(0,Q(),1)}function v(w,b,T){if(m.copy(_),b.lengthSq()&&(y.descent=0),y.descent){y.descent=Math.max(0,y.descent-w);const k=zr(y.descent,0,4);_.z=p+14*k,_.y=1.64+(t.custom?22:6.36)*k}else{if(y.guided&&b.lengthSq()===0){const G=zr(y.guided,4,10);_.z=p-(t.china?2.25:5.7)*G,_.x=t.china?1.8+1.06*G:1.74-1.96*G}_.addScaledVector(b,w*Ro(T*1.9,.06,18)/Math.max(1,b.length()));const k=Math.hypot(_.x,_.z);k>108&&(_.x*=108/k,_.z*=108/k);const V=t.china?1.46:2.41;if(!t.custom&&_.y<(t.china?3.2:6.6)&&Math.hypot(_.x,_.z)<V){const G=Math.atan2(_.z,_.x);_.x=Math.cos(G)*V,_.z=Math.sin(G)*V}_.y=Ro(_.y,a(_.x,_.z)+1.64,52)}const M=t.lat*lt/180,E=Math.hypot(_.x,_.z-p)/1737e3,R=Math.atan2(_.x,p-_.z),P=Math.asin(Ro(Math.sin(M)*Math.cos(E)+Math.cos(M)*Math.sin(E)*Math.cos(R),-1,1)),F=t.lon+Math.atan2(Math.sin(R)*Math.sin(E)*Math.cos(M),Math.cos(E)-Math.sin(M)*Math.sin(P))*180/lt;y.location={lat:P*180/lt,lon:(F+540)%360-180},y.altitude=_.y-a(_.x,_.z),y.speed=w?m.distanceTo(_)/w/1e3:0,o.position.copy(_).negate(),o.updateMatrixWorld(),l.updateMatrices(c)}function S(){const w=new Set;for(const b of[o,h])b.removeFromParent(),b.traverse(T=>{T.geometry?.dispose(),T.material&&w.add(T.material)});for(const b of w)b.map?.dispose(),b.dispose();l.dispose(),e.shadowMap.enabled=!1}return x(),y}function j_(){const n=[new N(-.97,.243,0),new N(.97,-.243,0),new N],e=[new N(.48,.43,.05),new N(.455,.435,-.05),new N(-.935,-.865,0)],t=new N;function i(u){for(let d=1;d<3;d++)for(let f=0;f<d;f++){t.subVectors(n[f],n[d]);const g=u/(t.lengthSq()*t.length());e[d].addScaledVector(t,g),e[f].addScaledVector(t,-g)}}function r(u){for(let d=0;d<3;d++)n[d].addScaledVector(e[d],u)}const s=1/128,o=s/(2-Math.cbrt(2)),a=s-2*o;let c=0,l=0;function h(u,d){for(c+=u;c>=s;)i(o/2),r(o),i((o+a)/2),r(a),i((o+a)/2),r(o),i(o/2),c-=s,++l%4===0&&d?.(n)}return{p:n,v:e,advance:h}}const dn={rate:1,time:0};let au=1;const Rn={get value(){return dn.rate||au},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(n){dn.rate=au=10**(Math.max(0,Math.min(1,n))*4-2)},nudge(n){this.set(this.fraction+n/400)},pause(){dn.rate=dn.rate?0:au}},Wo=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],Uu=Q(0,1,0),Wp=[];function _c(n,e,t){for(const[i,r]of n.entries()){const s=se[r],o=se[e].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/t[i]},Wp.push(s)}}_c(Wo,"sun",[45,67,98,130,178,242,311,402]);_c(["station","moon"],"earth",[1/0,32]);_c(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);_c(["titan"],"saturn",[65]);const Ch=["alpha","beta","proxima"].map(n=>se[n]),Ph=se.tris.p.clone().add(Q(0,38e5,-125e5)),Z_=se.tris.p.clone().sub(Ph),J_=se.tri.p.clone().sub(se.tris.p),td=j_(),K_=new An().setFromEuler(new pn(.82,-.22,.13)),Xp=()=>dn.time*.008;for(const n of Ch)n.trail={points:Array.from({length:72},()=>Q()),next:0,count:0};function qp(n,e){n.copy(e).applyQuaternion(K_).multiplyScalar(445e4).add(Ph)}function $_(n){for(let e=0;e<3;e++){const t=Ch[e].trail;qp(t.points[t.next],n[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function Yp(n){td.advance(n*2.6,$_);for(let e=0;e<3;e++)qp(Ch[e].p,td.p[e])}Yp(0);function Q_(n){const e=dn.time+=n*dn.rate;for(const t of Wp){const i=t.orbit;i.angle=e*i.omega,t.p.copy(i.offset).applyAxisAngle(Uu,i.angle).add(i.center)}se.tris.p.copy(Z_).applyAxisAngle(Uu,Xp()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(Ph),se.tri.p.copy(se.tris.p).add(J_),Yp(n*dn.rate)}const ks=new An().setFromEuler(new pn(.4,-.51,.3,"ZYX")),Yl=Q(0,0,1).applyQuaternion(ks),jl={m31:new pn(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new pn(-Math.acos(.127),0,-.1,"ZYX")},es={blueRing:["进入蓝色星环","m31",()=>Q(.19,-.57,.114).applyEuler(jl.m31).multiplyScalar(se.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>Q(-.25,-.71,.066).applyEuler(jl.opo0328a).multiplyScalar(se.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>Q(0,0,se.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>Q(0,0,se.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>Q(0,0,se.earth.r*1.36)],aurora:["极地极光","earth",()=>Q(0,0,se.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>Yl.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>Q(0,7.5,3.6).multiplyScalar(yn)],earthMoon:["地月公转","earth",()=>Q(0,89500,24e3)],rings:["穿入土星环","saturn",()=>Q(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*se.saturn.r).applyAxisAngle(Q(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>Q(-.21,.046,.085).multiplyScalar(se.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>Q(0,0,se.tris.r*9.5).applyAxisAngle(Uu,Xp())],pale:["回望暗淡蓝点","voyager",()=>Q(0,0,.008)],rise:["月面地出","moon",()=>Q(0,0,se.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>Q(0,0,se.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>Q(0,4.3,6.3).multiplyScalar(se.hole.r)],home:["返回舱外","station"]};for(const n of ji)es[n.id]=[n.name,"moon",()=>Q(0,0,se.moon.r*1.008)];for(const n of["sun","earth","moon","saturn","jupiter","tris"])es[n]=["近看"+se[n].name,n,()=>Q(0,0,se[n].r*1.055)];function Ga(n,e=t=>t.d){const t=(s,o,a)=>{const c=Math.max(0,Math.min(1,(s-o)/(a-o)));return 1-c*c*(3-2*c)};if(n===se.earth||n===se.moon){const s=n===se.earth,o=s?se.moon:se.earth;return 1-(s?.922:.72)*t(e(o),o.r*3.2,o.r*3.2+12500)}if(n!==se.sun)return 1;let i=0,r=1;for(const s of Wo){const o=se[s],a=t(e(o),Math.max(76e3,o.r*6),Math.max(76e4,o.r*18));a>i&&(i=a,r=Math.min(1,.015*Math.sqrt(yn*e(n))/n.r))}return 1-(1-r)*i}const jp=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings"],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。先停在远处，看看三颗恒星如何相互牵引。","它们交替靠近、分离。试着追踪其中一颗，猜猜它下一次转向。","suns",15],["tris","三体星","向下靠近三体星，寻找极地上空的实验场。","光网沿山脊延伸，观测者正在同步磁环。"],["tri","智子实验场","前方是质子展开实验。请留意中央的发光球。","抬头看，光网正在越过天顶，包裹整颗三体星。","lab",13],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。"],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm"],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Bt=jp.map(([n,,,e,t=!1,i=7],r)=>[n,gd(r,e),t,i]),Kr=jp.map(([,n,e])=>[tt(n),Di.startsWith("zh")?tt(e):tt("下一站 · ")+tt(n)]);function Zp(n){return n>Lt?Number((n/Lt).toPrecision(3))+" 光年/s":n>Go?Number((n/Go).toPrecision(3)).toLocaleString("en-US")+" c":n<1?(n*1e3).toFixed(1)+" m/s":Jn(n)+"/s"}const fo=Q(),ey=new An;function Jp(n,e){return fo.copy(n).normalize().applyQuaternion(ey.copy(e).invert()),{angle:Math.atan2(fo.x,fo.y),behind:fo.z>0,aligned:fo.z<-.988}}function Kp(n){return n.route?n.route.p<.5?"加速":"减速":n.speed?"推进":"悬停"}const $p=-Math.atan2(.62,1.62);function ty(n){const e=tn(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=wn;const t=e.image.getContext("2d"),i=new Nt;n.add(i);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Rt(new ln(1.12,.254),new Ct({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=$p,s.renderOrder=8090;const o=new Rt(new hc(.023,.07,4),new Ct({...r,color:16761451}));o.renderOrder=8091,i.add(s,o);let a="",c=0;return function(h,u,d,f,g,_,m,p,y){if(i.visible=u.active&&!u.menu&&(!!y||g>=0||!!p||u.source!=="controller"&&!!d.route),!i.visible)return;i.position.copy(u.head),i.quaternion.copy(u.orientation);const{angle:x,behind:v,aligned:S}=Jp(d.route?.sight||f.delta,u.orientation),b=f.id==="voyager"&&g>=0&&Bt[g][2]===!0?Ce.clamp(-f.delta.z*1e3-1.119+u.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(b/1.62),s.scale.setScalar((g>=0?1.22:1)*b/1.62),o.visible=!y&&!S&&g<0&&!p,o.rotation.z=-x,o.position.set(.53*Math.sin(x),.37*Math.cos(x),-1.35),h<c)return;c=h+(y?.progress!=null?.05:.16);const T=(Math.round(Math.atan2(u.look.x,-u.look.z)*180/Math.PI)+360)%360,M=y?y.title:p?"星际漫游  ·  旅程已中断":g>=0?"星际漫游   "+String(g+1).padStart(2,"0")+" / "+Bt.length+"     "+Kr[g][0]+"   ·   "+(_?"已暂停":d.route?"前往途中":"到站观景"):f.name+(v?" · 身后":"")+"    "+T+"°   "+(_?"暂停":Kp(d))+"  "+Zp(_?0:d.speed),E=y?.hint||p||(g>=0?_?u.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":m:d.route?"距目标 "+Jn(f.d):u.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),R=tt(M),P=m===E?E:tt(E),F=Math.round(448*(y?.progress||0)),k=R+P+F;if(k===a)return;a=k,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const V=t.measureText(P).width>944,G=V?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,G,1024,232-2*G,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(R,512,G+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",V){let K=Math.ceil(P.length/2);for(let X=K-3;X<=K+3;X++)if("。！？，、 ".includes(P[X])){K=X+1;break}"。！？，、".includes(P[K])&&K++,t.fillText(P.slice(0,K),512,127,952),t.fillText(P.slice(K),512,188,952)}else t.fillText(P,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,y?.progress!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-G,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-G,F,5)),e.needsUpdate=!0}}function ny(n){const e=2*Math.min(n,1-n);return e<=0?0:.5*Math.exp(2-2/e)}const Rs=n=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(n.kind),iy=Yl.clone().multiplyScalar(.00902),lu=ks.clone().invert();function nd(n,e,t,i,r){const s=e.x*e.x+e.y*e.y,o=n.x*e.x+n.y*e.y,a=n.x*n.x+n.y*n.y-t*t,c=o*o-s*a;if(c<0||s<1e-12&&a>0)return 1/0;let l=s<1e-12?-1/0:(-o-Math.sqrt(c))/s,h=s<1e-12?1/0:(-o+Math.sqrt(c))/s;if(Math.abs(e.z)<1e-9){if(n.z<i||n.z>r)return 1/0}else{const u=(i-n.z)/e.z,d=(r-n.z)/e.z;l=Math.max(l,Math.min(u,d)),h=Math.min(h,Math.max(u,d))}return l>=0&&l<=h?Math.max(0,l-5e-5):1/0}const ry=se.voyager.p.clone().sub(se.sun.p).setLength(17);class sy{stationLocal=Q();anchor=se.station;offset=Q(0,0,this.anchor.r*this.anchor.view);heading=Q(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(e){se.voyager.p.addScaledVector(ry,e),this.route||Q_(e),this.locate()}locate(){let e=1/0;for(const i of Yt){i.delta.subVectors(i.p,this.anchor.p).sub(this.offset),i.d=i.delta.length();let r=Rs(i)?i.d-i.r:i.d;i.id==="milky"&&i.d<i.r*.75||r<e&&(e=r,this.nearest=i)}const t=this.stationLocal.copy(se.station.delta).negate().applyQuaternion(lu);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==se.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===se.saturn){const i=se.saturn,r=Math.abs(i.delta.x*-.188+i.delta.y*.927+i.delta.z*.325)/i.r,s=Math.hypot(i.delta.x,i.delta.y,i.delta.z)/i.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*Ce.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const i=t?.custom?Q(0,0,e.r*1.008):es[t]?.[2]?.()??(t===!0?Q(0,5e-5,.00169):Q(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&i.applyAxisAngle(Q(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const M=t==="undock";M&&i.copy(Yl).multiplyScalar(.022);const E=this.stationLocal.clone(),R=E.distanceTo(Q(0,0,M?.022:.003));this.route={target:e,detail:t,end:i,from:E,dock:!0,yaw:Math.atan2(i.x,i.z),p:0,duration:Ce.clamp(R*92+2.5,3,7),length:R};return}const s=e.d,o=M=>Rs(M)||M===se.station&&e===M&&s>.026&&t!=="cabin",a=Math.max(s,i.length()),c=Math.min(a,Math.max(5e-4,this.nearest.d*.19)),l=e.delta.clone().add(i),h=l.clone().multiplyScalar(.5),u=Q(),d=(M,E)=>{const R=M.clone().normalize(),P=M.length();for(const F of Yt){if(!o(F))continue;const k=E?Q().subVectors(F.p,e.p).sub(i):F.delta.clone(),V=F.r*(F.id==="haumea"?1.4:1.002);if(k.addScaledVector(R,-Ce.clamp(k.dot(R),0,P)).length()<V*.999999)return!1}return!0},f=l.clone().normalize(),g=Q().crossVectors(f,Math.abs(f.y)<.9?Q(0,1,0):Q(1,0,0)).normalize();for(let M=0;M<256&&(u.subVectors(h,l),!(d(h,!1)&&d(u,!0)));M++){const E=a*.035*1.77**Math.floor(M/32);h.copy(l).multiplyScalar(.5).addScaledVector(g.clone().applyAxisAngle(f,M*2.4),E)}u.subVectors(h,l);const _=h.length(),m=u.length(),p=h.normalize(),y=u.normalize().negate();let x=Math.min(_,m)*.91;for(const M of Yt)if(o(M)){const E=M.delta.clone().addScaledVector(p,-_).length()-M.r*(M.id==="haumea"?1.4:1.002);x=Math.min(x,Math.max(0,E*.97))}const v=[0];for(let M=0;M<80;M++){const E=(M+.5)/80;v.push(v[M]+2*x/80*Q().lerpVectors(p,y,E).length())}const S=_-x,w=m-x,b=S+v[80]+w,T=Math.log10(1+b/Math.min(c,i.length()));this.route={detail:t,yaw:r,target:e,end:i,origin:this.anchor,from:this.offset.clone(),u:p,v:y,arc:v,cut:x,first:S,last:w,length:b,duration:Ce.clamp(3.1+T*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const i=ny(t.p),r=(t.p<.5?i:1-i)*t.length,s=(t.p>=.5?i:1-i)*t.length;if(t.dock){this.anchor=t.target;const a=Ce.smoothstep(t.p,0,1),c=t.detail==="undock",l=Ce.smoothstep(t.p,0,c?.32:.52),h=Math.hypot(t.from.x,t.from.y)>65e-5&&!c,u=Ce.lerp(t.from.z,c?.022:.003,a),d=h?Ce.lerp(Ce.lerp(t.from.z,Math.min(.013,t.from.z),l),.003,Ce.smoothstep(t.p,.52,1)):u;this.offset.set(t.from.x*(1-l),t.from.y*(1-l),d).applyQuaternion(ks),this.heading.copy(Yl).multiplyScalar(c?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const a=r-t.first;let c=0;for(;c<79&&t.arc[c+1]<a;)c++;const l=(c+(a-t.arc[c])/(t.arc[c+1]-t.arc[c]||1))/80;this.offset.addScaledVector(t.u,t.cut*l*(2-l)).addScaledVector(t.v,t.cut*l*l),this.heading.lerp(t.v,l).normalize()}const o=2*Math.min(t.p,1-t.p);if(this.speed=o>0?4*i*t.length/(t.duration*o*o):0,this.locate(),t.p===1)return this.route=null,this.speed=0,t.target}move(e,t,i){if(e.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(i?12:1)*Math.min(1,e.length()),s=e.normalize();this.heading.copy(s);let o=Math.min(r*t,Lt*2e7);for(const a of Yt){if(!Rs(a))continue;const c=a.delta.dot(s);if(c<=0)continue;const l=a.r*(a.id==="hole"?1.18:a.id==="haumea"?1.4:1.002),h=a.delta.lengthSq()-c*c;h<l*l&&(o=Math.min(o,Math.max(0,c-Math.sqrt(l*l-h))))}if(!this.cabin&&this.anchor===se.station){const a=iy.clone().sub(this.offset),c=a.dot(s);if(c>0&&this.stationLocal.z>.00902&&a.addScaledVector(s,-Math.min(o,c)).length()<75e-5)return this.offset.addScaledVector(s,Math.min(o,Math.max(0,c-75e-5))),this.speed=0,this.locate(),"board";const l=s.clone().applyQuaternion(lu);o=Math.min(o,nd(this.stationLocal,l,.0022,-.0137,.0058),nd(this.stationLocal,l,.00118,.0057,.00902))}if(this.offset.addScaledVector(s,o),this.cabin&&this.anchor===se.station){this.offset.applyQuaternion(lu),this.offset.x=Ce.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=Ce.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const a=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),l=(this.offset.z>.0054?62e-5:75e-5+6e-4*Ce.smoothstep(a,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);l<1&&(this.offset.x*=l,this.offset.y*=l),this.offset.applyQuaternion(ks)}this.speed=o/(t||1),this.locate()}}const oy=Math.sqrt(27)/2;function ay(n=768,e=512){const t=new Uint16Array(n*e*4),i=lp.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let a=0;a<n;a++){const c=2*a/(n-1)-1,l=oy*Math.exp(4*c*Math.abs(c));let h=0,u=1,d=4*Math.PI,f=0,g=0;for(let _=0;_<e;_++){const m=_*r;if(t[(_*n+a)*4]=i(h),!(m>=d))for(let p=0;p<4;p++){const y=1.5*h*h/l-h,x=h+s*u/2,v=u+s*y/2,S=1.5*x*x/l-x,w=h+s*v/2,b=u+s*S/2,T=1.5*w*w/l-w,M=h+s*b,E=u+s*T,R=1.5*M*M/l-M,P=h;h+=s*(u+2*v+2*b+E)/6,u+=s*(y+2*S+2*T+R)/6;const F=Math.atan2(h*Math.sqrt(Math.max(0,1-h/l)),u);for(;g<e&&g*Math.PI/2/(e-1)<=F;){const k=(g*Math.PI/2/(e-1)-f)/Math.max(1e-10,F-f);t[(g*n+a)*4+1]=i(m+s*(p+k)),g++}if(f=F,h<0||h>l){h=h<0?0:l,d=m+s*(p+(h-P)/Math.max(1e-10,Math.abs(u*s))*Math.sign(u));break}}}for(let _=0;_<e;_++)t[(_*n+a)*4+2]=i(d)}const o=new $o(t,n,e,Bn,$r);return o.minFilter=o.magFilter=wn,o.needsUpdate=!0,o}const ly=`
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
  }`,cy=`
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
`,Qp={transparent:!0,depthWrite:!1,blending:Ls},uy=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function hy(n,e){return new Tn({...Qp,side:Qt,forceSinglePass:!0,uniforms:{time:n},vertexShader:uy+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function fy(n,e){const t=hy(e,`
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
    `),i=new bt,r=[],s=[];for(const a of[-2,-1,1,2])for(let c=0;c<=800;c++){const l=r.length/3;for(let h=0;h<=3;h++){const u=l+h;c&&h&&s.push(u-5,u-4,u-1,u-1,u-4,u),r.push(c*Math.PI/400,h/3,a)}}i.setAttribute("position",new Qe(r,3)),i.setAttribute("polar",i.attributes.position),i.setIndex(s);const o=new Rt(i,t);return o.frustumCulled=!1,n.add(o),o}function dy(n,e){const t=new Uint8Array(262144);let i=295;for(let a=0;a<t.length;a++)t[a]=(i=Math.imul(i,1664525)+1013904223)>>>24;const r=new $o(t,256,256);r.wrapS=r.wrapT=Ki,r.magFilter=r.minFilter=wn,r.needsUpdate=!0;const s=new Tn({...Qp,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
    }`}),o=new $i(new nr(1,1,1),s,16);return o.frustumCulled=!1,n.add(o),o}function Iu(n){const e={value:1};return n.traverse(t=>{const i=t.material;!i||!i.depthTest||(i.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const si=Ce.smoothstep,cu=Q(),Ti=Q(),po=new Pt,id=new Ke;function Lh(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const uu=new Map;function py(n,e){const t=n*13+e;if(uu.has(t))return uu.get(t);const i=new Zr(1,n),r=i.attributes.position,s=Q(),o=Lh(71+e),a=[];for(let h=0;h<12;h++)a.push([Q().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const c=[];for(let h=0;h<r.count;h++){s.fromBufferAttribute(r,h);const{x:u,y:d,z:f}=s;let g=1+.097*Math.sin(4*u+3*f+e)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*f);g+=.028*Math.sin(12*u+4*f)*Math.cos(7*d+e)+.014*Math.cos(24*f+13*u);for(const[m,p]of a){const y=s.distanceTo(m)/p;y<1.28&&(g+=p*(.07*(1-si(Math.abs(y-1),0,.29))-.24*(1-si(y,.26,1))))}const _=Math.max(.26,.76+(g-1)*1.82+.08*Math.sin(22*d+10*f));c.push(_,_,_),r.setXYZ(h,...s.multiplyScalar(g))}i.setAttribute("color",new Qe(c,3)),i.deleteAttribute("normal");const l=L_(i,1e-4);return l.computeVertexNormals(),uu.set(t,l),l}function em(n,e,t,i){const r=[],s=new jt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:i,bumpScale:t?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const c=new $i(py(o,a),s,o===3?e:56);c.frustumCulled=!1,c.instanceMatrix.setUsage(Yr),n.add(c),r.push(c)}return{clear(){for(const o of r)o.count=0},draw(o,a,c,l,h,u,d){const f=r[o%3+(h>u*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const g=o*.75487766%1;po.position.set(a,c,l),po.quaternion.copy(d),po.scale.set(h*(.76+.36*g),h*(.55+.45*(o*.317%1)),h*.92),po.updateMatrix(),f.setMatrixAt(f.count,po.matrix),id.setHex(t?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),f.setColorAt(f.count++,id.multiplyScalar(.66+.38*g))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function tm(n){return new An().setFromEuler(new pn(n()*6,n()*6,n()*6))}function my(n,e,t,i){const r=Lh(129),s=new Nt,o=[],a=[],c=[],l=em(s,590,!0,i);for(let u=0;u<41e3;u++){const d=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const g=Q(f*Math.cos(d),f*Math.sin(d),(r()+r()-1)*.055);o.push(...g),a.push(.94,.87,.75),u<19200&&c.push({p:g,size:.0014+.013*r()**6,q:tm(r)})}const h=t(s,o,a,2.7);return n.add(s),()=>{Ti.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(cu.set(0,0,1),-.2).applyAxisAngle(cu.set(1,0,0),1.24);const u=Math.hypot(Ti.x,Ti.y),d=Math.hypot(Ti.z,Math.max(0,1.18-u,u-2.3)),f=1-si(d,.035,.45);if(s.visible=f>0,n.material.uniforms.strength.value=1-f*.98,!!s.visible){h.material.opacity=.84*f,s.rotation.z=dn.time*.006,Ti.applyAxisAngle(cu.set(0,0,1),-s.rotation.z),l.clear();for(let g=0;g<c.length;g++){const{p:_,size:m,q:p}=c[g],y=_.distanceToSquared(Ti);if(y>.48||y>m*m*42e3)continue;const x=Math.sqrt(y),v=f*(1-si(x,.36,.69))*si(x/m,1.05,2.6);v>.01&&l.draw(g,_.x,_.y,_.z,m*v,x,p)}l.flush()}}}const Nu=Th(2.1),nm=Th(3.28);function gy(n){const e=Math.hypot(n.x,n.z);return Math.hypot(n.y,Math.max(0,Nu-e,e-nm))}function vy(n,e,t){const i=Lh(837),r=[],s=[],o=new Nt;n.add(o);for(let f=0;f<16200;f++){const g=6.283*i(),_=(Nu+i()*(nm-Nu))/yn;r.push(Math.cos(g)*_,(i()+i()-1)*.103,Math.sin(g)*_),s.push(.83,.68,.53)}const a=e(o,r,s,2.85),c=Iu(o),l=[];function h(f,g){const _=new Nt,m=[],p=em(_,240,!1,t);for(let x=0;x<520;x++){const v=Q(i()*2-1,i()*2-1,i()*2-1);m.push({p:v,q:tm(i),r:.002+.039*i()**5})}n.add(_);const y=Math.min(1e3,1060/f);_.scale.setScalar(f*y),Iu(_).value=1/y,l[g]={group:_,field:p,seeds:m,radius:f}}const u=[18e5,9e4,4200,210,11],d=f=>f-2*Math.floor((f+1)*.5);return(f,g)=>{const _=se.sun,m=_.d/yn;if(o.visible=m<32,!o.visible){for(const x of l)x&&(x.group.visible=!1);return}const p=1260/Math.max(3,m);o.scale.setScalar(p),o.position.copy(_.delta).multiplyScalar(p/yn),c.value=yn/p;const y=gy(_.delta);a.material.opacity=(.14+.57*f+.66*(1-si(y,13e4,19e5)))*(1-si(m,17,32));for(let x=0;x<u.length;x++){const v=u[x],S=(1-si(y,1e5+v*.09,32e4+v*.47))*(1-si(g/v,.35,2.5))*(1-f);if(S<=0){l[x]&&(l[x].group.visible=!1);continue}l[x]||h(v,x);const{field:w,group:b,seeds:T}=l[x];b.visible=!0,Ti.copy(_.delta).divideScalar(v),w.clear();for(let M=0;M<T.length;M++){const{p:E,r:R,q:P}=T[M],F=d(Ti.x+E.x),k=d(Ti.y+E.y),V=d(Ti.z+E.z),G=F*F+k*k+V*V;if(G>1)continue;const K=Math.sqrt(G),X=(1-si(K,.63,1))*si(K/R,1.2,3.6),ue=x===u.length-1?1:.48;X>.02&&w.draw(M,F,k,V,R*X*S*ue,K,P)}w.flush()}}}const xy=new yh,hu=new Map,_y={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},Fu=new Map;function rd(n){for(const e of n||[])Fu.get(e)?.()}function ai(n){if(!hu.has(n)){const e=_y[n],t="./maps/"+n,i=e?new nn:xy.load(t);if(e){let r=!1,s=!1;const o=l=>{i.image&&i.dispose(),i.image=l,i.needsUpdate=!0},a=()=>{if(r=!0,!s)return;Fu.delete(i);const l=new Image;l.fetchPriority="low",l.onload=()=>o(l),l.src=t};Fu.set(i,a);const c=new Image;c.fetchPriority="high",c.onload=()=>{o(c),s=!0,r&&a()},c.onerror=()=>{s=!0,a()},c.src="./maps/preview/"+e+".webp"}i.colorSpace=xn,i.wrapS=Ki,i.anisotropy=4,hu.set(n,i)}return hu.get(n)}const Yn=n=>ai("2k_"+n+".jpg"),Vs=new Dn(1,112,72),sa=new ln(2,2),Ln={transparent:!0,depthWrite:!1,blending:Ls},Xo={value:0};function Xt(n,e,t){const i=new Rt(e,t);return n.add(i),i}const yy=`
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
}`;function Zi(n,e,t={}){return new Tn({uniforms:{time:Xo,...n},vertexShader:yy,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const im=tn(256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,i])=>e.addColorStop(t,"rgba(255,255,255,"+i+")")),n.fillStyle=e,n.fillRect(0,0,256,256)});function vr(n,e,t,i=1){const r=new ch(new ac({...Ln,map:im,color:e,opacity:i}));return r.scale.setScalar(t),n.add(r),r}function oa(n=837){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Zn(n,e,t,i){const r=new bt;r.setAttribute("position",new Qe(e,3)),r.setAttribute("color",new Qe(t,3));const s=new uc(r,new Qo({...Ln,vertexColors:!0,map:im,size:i,sizeAttenuation:!1}));return n.add(s),s}function My(n){n.background=new Ke(132368);const e=new Nt;n.add(e);const t=Xt(e,Vs,new Ct({map:Yn("stars_milky_way"),side:kt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const i=oa(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...Q().setFromSphericalCoords(4250,Math.acos(2*i()-1),i()*6.283));let a=.15+Math.pow(i(),6)*1.8;s.push(a*(.55+i()*.55),a*.85,a*(.65+i()*.8))}Zn(e,r,s,3.25),Zn(e,r.slice(0,651),s.slice(0,651),7);for(const[o,a,c,l,h,u,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=Xt(e,sa,Zi({pic:{value:ai(o+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Ln));f.position.set(a,c,l).setLength(3e3),f.lookAt(0,0,0),f.scale.set(h*3e3,u*3e3,1),f.renderOrder=-4}return e.renderOrder=-100,e.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),e}const rm=`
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
`,sd=.132;function Sy(n){const e=[];for(const o of Wo){const a=se[o].orbit,c=Math.hypot(a.offset.x,a.offset.z)/yn;for(let l=0;l<192;l++)for(const h of[l,l+1]){const u=h*Math.PI/96;e.push(c*Math.cos(u),a.offset.y/yn,c*Math.sin(u))}}const t=new bt;t.setAttribute("position",new Qe(e,3));const i=new cc(t,new Xs({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));n.add(i);const r=new Qi(.991,1.01,128),s=new Rt(r,new Ct({side:Qt,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,n.add(s),s}function by(n,e,t){const{id:i}=e,r=i==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;i==="tris"?o=Yn("mercury"):i==="jupiter"?o=ai("jupiter-opal.jpg"):r?o=t?Yn("earth_daymap"):ai("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(i)?o=ai(i+".webp"):o=Yn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[i]||i);const a=Zi({polarNight:{value:!1},nearby:{value:0},moon:{value:i==="moon"},tris:{value:i==="tris"},day:{value:o},night:{value:r?Yn("earth_nightmap"):null},clouds:{value:r?t?Yn("earth_clouds"):ai("clouds.webp"):null},tint:{value:new Ke(s[i]||16777215)},earth:{value:r},saturn:{value:i==="saturn"},jupiter:{value:i==="jupiter"}},`
    ${rm}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${cy}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=Ci,n.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const c=Xt(n,Vs,a);c.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[i]??.75,i==="jupiter"&&(c.rotation.x=-.205,c.scale.y=.935),i==="haumea"&&c.scale.set(1.38,.65,.84),r&&(c.rotation.x=1.03,Xt(n,Vs,Zi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Ln,side:kt})).scale.setScalar(1.021));let l;if(["saturn","uranus","haumea"].includes(i)){const _=i==="saturn",m=_?1.18:1.72,p=_?2.3:1.86,y=new Qi(m,p,240,1),x=y.attributes.position;for(let S=0;S<x.count;S++)y.attributes.uv.setXY(S,(Math.hypot(x.getX(S),x.getY(S))-m)/(p-m),.5);const v=Xt(n,y,Zi({rings:{value:ai("2k_saturn_ring_alpha.png")},strength:{value:_?1:.42}},`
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
      }`,{transparent:!0,side:Qt,depthWrite:!1}));v.rotation.x=-1.24,_&&(l=my(v,e,Zn,Yn("moon"))),n.rotation.z=i==="uranus"?1.33:.2}const h=i==="tris"?Py(n):null,u=r?fy(c,Xo):null,d=i==="jupiter"?.022:r?.014:i==="moon"?.003:.011;let f=c.rotation.x,g=c.rotation.y;n.userData.tick=()=>{if(a.uniforms.nearby.value=1-Ce.smoothstep(e.d/e.r,1.035,1.68),c.rotation.y=g+dn.time*d,c.rotation.x=f,u&&(u.visible=e.d/e.r<7,a.uniforms.polarNight.value=n.userData.focus?.[1]>.8),n.userData.focus){const[_,m]=n.userData.focus;if(c.rotation.set(Math.atan(Math.tan((m-.5)*Math.PI)*c.scale.y),(.25-_)*Math.PI*2,0),n.userData.approachFrom){const{rotation:p,path:y}=n.userData.approachFrom;y.p>=.43?n.userData.approachFrom=null:c.quaternion.slerp(p,1-Ce.smootherstep(y.p,0,.43))}(i==="mars"||i==="jupiter")&&(f=c.rotation.x,g=c.rotation.y-dn.time*d,n.userData.holdFocus||(n.userData.focus=null))}l?.(),h?.(Xo.value)}}let _i;function Ey(){if(_i)return _i;const n=oa(412),e=Float32Array.from({length:2048},()=>.09+.82*n()),t=new Uint8Array(256*256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let s=5,o=5;for(let a=(i>>3)-1;a<=(i>>3)+1;a++)for(let c=(r>>3)-1;c<=(r>>3)+1;c++){const l=((a&31)*32+(c&31))*2,h=(c+e[l]-r/8)**2+(a+e[l+1]-i/8)**2;o=Math.min(o,Math.max(s,h)),s=Math.min(s,h)}t[i*256+r]=255*Math.min(1,(Math.sqrt(o)-Math.sqrt(s))*2.8)}return _i=new $o(t,256,256,Ko),_i.generateMipmaps=!0,_i.wrapS=_i.wrapT=Ki,_i.minFilter=Xi,_i.magFilter=wn,_i.needsUpdate=!0,_i}function wy(n,e){const t=e.id==="sun",i={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;vr(n,i,6.8,1);const r=vr(n,16768940,19,.59),s=t?ai("sun-detail.jpg"):Yn("sun");t&&(s.anisotropy=1,s.wrapT=Uo,n.userData.maps=[s]);const o=Array.from({length:11},()=>new Ft),a=Xt(n,Vs,Zi({spots:{value:o},cells:{value:t?Ey():null},closeUp:{value:0},pic:{value:s},tint:{value:new Ke(i)},solar:{value:t}},`
    uniform sampler2D pic;
    ${rm}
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
    }`));if(!t){n.userData.tick=h=>{a.rotation.y=h*.005,r.visible=e.d>38*e.r};return}const c=Xt(n,sa,Zi({pic:{value:Yn("sun")}},`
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
    }`,Ln)),l=dy(n,Xo);n.userData.tick=h=>{for(let f=0;f<o.length;f++){const g=h*(.041+.025*(.37*f%1))+f*.287,_=Math.floor(g),m=f*5+_;o[f].set(f?(.15+f*.141+_*.381)%1:.25+.003*Math.sin(m),f?.49+.131*Math.sin(m):.503+.001*Math.cos(m),m,g-_)}const u=n.position.length()/n.scale.x,d=u<19;r.visible=!d,a.material.uniforms.closeUp.value=1-Ce.smoothstep(u,1.05,1.7),a.rotation.y=.14*Math.sin(dn.time*.026)+dn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(u*u)))),l.material.uniforms.samples.value=u<1.65?5:9,l.visible=d,l.rotation.y=a.rotation.y}}function Ty(n){const e={value:1},t=Xt(n,Vs,Zi({paths:{value:ay()},noise:{value:Yn("sun")},sky:{value:Yn("stars_milky_way")},origin:{value:n.position},unit:e},ly,{transparent:!0,side:kt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,n.userData.tick=()=>{e.value=n.scale.x;const i=Math.min(12.1*e.value,3200);t.scale.setScalar(i/e.value),t.position.copy(n.position).multiplyScalar((i/(12.1*e.value)-1)/e.value)}}function Ay(n){const e=new Nt,t=Q(),i={value:0},r=oa(97241),s=new Pt;n.add(e);function o(){for(const[a,c]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const l={pic:{value:ai(a+".jpg")},eye:{value:t},fade:i,tilt:{value:a==="m31"}},h=new Tn({...Ln,side:kt,uniforms:l,vertexShader:`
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
        }`}),u=new $i(sa,h,128);u.frustumCulled=!1;for(let d=0;d<u.count;d++){const f=d<25?320:d<65?880:2400,g=(d<25?.055:d<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(g,g*c*(.38+.62*r()),f),s.updateMatrix(),u.setMatrixAt(d,s.matrix),u.setColorAt(d,new Ke().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(u)}}return a=>{const c=se.sun,l=Math.log1p(c.d/2e9),h=Ce.smoothstep(l,.012,1.8);e.visible=h>0,e.visible&&(e.children.length||o(),t.copy(c.delta).multiplyScalar(-l*1.14/c.d),i.value=h*(.59+.14*a))}}function sm(n,e,t,i){const r=Math.min(1350,e.length/3),s=new Pp().copy(sa);s.instanceCount=r;const o=(c,l,h)=>s.setAttribute(c,new Vl(new Float32Array(l),h));o("center",e.slice(0,r*3),3),o("tint",t.slice(0,r*3),3),o("radius",Array.from({length:r},()=>24e-5+.001*i()**6),1);const a=Xt(n,s,new Tn({...Ln,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return a.frustumCulled=!1,a}function Ry(n,e,t,i){const r=e.id==="m31",s=new Nt;s.rotation.copy(jl[e.id]),n.add(s);const o=Xt(s,new Dn(1.38,36,22),new Tn({transparent:!0,depthWrite:!1,side:kt,uniforms:{survey:{value:t},blue:{value:r}},vertexShader:`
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
        float stepLen=max(0.,z-a)/8.;
        if(stepLen>0.){
          for(int i=0;i<8;i++){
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
      }`,blending:Gu,blendSrc:Wu,blendDst:Lo}));o.renderOrder=-2;const a=[],c=[],l=new Ke;for(let f=0;f<56e3;f++){const g=i()<(r?.13:.39),_=i()*Math.PI*2,m=i()+i()+i()-1.5,p=g?i()**1.6*(r?.29:.54):r?(i()<.63?.59:.85)+m*.118-.035*Math.sin(2*_+m+7.7):.24+i()*.73,y=(i()+i()+i()-1.5)*(g?.045+.69*p:r?.048:.027);a.push(Math.cos(_)*p,Math.sin(_)*p,y),l.setHex(g||!r?i()<.35?16764050:16774122:i()<.13?16169983:i()<.46?11919103:4750846),c.push(...l.multiplyScalar(.14+.85*i()**4))}const h=Zn(s,a,c,3.1),u=Zn(s,a.slice(0,11250),c.slice(0,11250),16),d=sm(s,a,c,i);n.userData.tick=()=>{const f=n.position.length()/n.scale.x,g=1-Ce.smoothstep(f,.56,2.9),_=Ce.smoothstep(1/f,.035,.36);h.material.opacity=(r?.43:.17)*_+.98*g,u.material.opacity=(r?.11:.028)*_+.125*g,u.material.size=15+36*g,d.visible=g>.01,d.material.uniforms.gain.value=g}}function Cy(n,e){const t=oa(369),i=[],r=[];if(e.id==="milky"){for(let f=0;f<54e3;f++){const g=t()**.84,_=f%4*Math.PI/2+(g-.52)*5.6+(t()+t()-1)*(.57+.22/g)+.085*Math.sin(48*g+f%4),m=(t()+t()-1)*(.046+.2*Math.exp(-12*g));i.push(g*Math.cos(_),g*Math.sin(_),m);const p=new Ke(g<.21?16768933:t()<.09?16742297:t()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+t()*.8))}Zn(n,i,r,3.3),Zn(n,i.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,vr(n,16766626,.79,1.45),vr(n,16772520,.24,1.3);const l=vr(n,16757061,.092,2);l.position.x=.52;const h=Xt(n,new $n(.026,.0024,6,36),new Ct({color:16760131}));h.position.x=.52;const u=tn(512,88,f=>{f.fillStyle="#ffdc88",f.font="bold 54px system-ui",f.textAlign="center",f.fillText(tt("太阳 · 猎户臂"),256,64,478)}),d=new ch(new ac({map:u,transparent:!0,depthWrite:!1}));n.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),n.rotation.x=-.79,n.userData.tick=()=>{const f=se.sun.d/Lt,g=Math.max(n.userData.approach||0,Ce.smoothstep(Math.log10(1+f),1.1,4.63));l.visible=h.visible=g>.34,d.visible=g>.52&&!n.userData.quiet;for(const _ of n.children)_.isPoints&&(_.material.opacity=(_.material.size>5?.19:1.7)*g);for(const _ of n.children)_.isSprite&&_!==d&&_!==l&&(_.visible=g>.12)};return}const s=ai(e.id+".jpg");if(jl[e.id])return Ry(n,e,s,t);const o=Xt(n,sa,Zi({mixPhoto:{value:1},pic:{value:s}},`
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
    }`,{...Ln,side:Qt})),a={heic0506a:.694,heic0602a:.782}[e.id];o.scale.set(1.32,1.32*a,1);const c=()=>{const l=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});l.canvas.width=l.canvas.height=256,l.drawImage(s.image,0,0,256,256);const h=l.getImageData(0,0,256,256).data;for(let _=0;_<196e3;_++){const m=t(),p=t(),y=4*((m*256|0)+(p*256|0)*256),x=Math.hypot(m-.5,p-.5);x>.47||t()<Math.max(0,(x-.3)*5.9)||h[y+1]<t()*265+15||(i.push((m-.5)*2.64,(.5-p)*2.64*a,(t()+t()-1)*.14),r.push(h[y]/255,h[y+1]/255,h[y+2]/220))}const u=Zn(n,i,r,3.2),d=Zn(n,i.slice(0,18e3),r.slice(0,18e3),20),f=Zn(n,i.slice(0,4200),r.slice(0,4200),7),g=sm(n,i,r,t);n.userData.tick=()=>{const _=1-Ce.smoothstep(n.position.length()/n.scale.x,.82,2.21);o.material.uniforms.mixPhoto.value=1-_,o.visible=_<1,u.material.opacity=.68+_*1.7,d.material.opacity=.045+.23*_,d.material.size=18+65*_,f.material.opacity=_*1.65,g.visible=_>.01,g.material.uniforms.gain.value=_}};s.image?c():s.onUpdate=()=>{s.onUpdate=null,c()}}function Py(n){const e={value:0},t={value:0},i=Xt(n,Vs,Zi({amount:e,exterior:t},`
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
    }`,{...Ln,side:Qt}));return i.material.forceSinglePass=!0,i.scale.setScalar(1.083),r=>{const s=se.tri.obj?.userData.start;i.visible=s!=null&&r>s+1.1,t.value=Ce.smoothstep(se.tris.d/se.tris.r,1.1,1.7),i.visible&&(e.value=Math.min(1,(r-s-1.1)/5.6))}}function Ly(n){const e=oa(417),t=vr(n,2581724,3,.46);t.position.z=-.9;const i=new $i(new Wt(.04,.115,1,5),new jt({color:2373208,metalness:.5}),320),r=new Pt,s=[],o=[];for(let S=0;S<320;S++){const w=(e()-.5)*9,b=-.85-e()*4,T=.24+e()**2*1.1;r.position.set(w,T*.5-.69,b),r.scale.set(.47,T,.47),r.updateMatrix(),i.setMatrixAt(S,r.matrix);for(let M=0;M<6;M++)s.push(w,T-.67-M*.031,b+.024),o.push(.05,.72,.98)}n.add(i),Zn(n,s,o,4);const a=new jt({color:1848393,metalness:.56,roughness:.31}),c=new Ct({color:4517604}),l=new Ct({color:16759654}),h=Xt(n,new Wt(1.51,1.68,.14,48),a);h.position.y=-.53;const u=[];for(let S=0;S<3;S++){const w=k_([6291444,16757856,12295679][S],S);w.position.set((S-1)*.79,-.46,S===1?-.68:.36),w.scale.setScalar(S===1?1.83:1.64),n.add(w),u.push(w)}for(let S=0;S<9;S++){const w=Xt(n,new $n(.22+.144*S,.003,5,88),S%4?c:l);w.rotation.x=1.571,w.position.y=-.454}const d=Xt(n,new Wt(.213,.34,.21,12),a);d.position.y=-.36;const f=Xt(n,new Wt(.018,.107,.51,32,1,!0),new Ct({...Ln,color:3604479,opacity:.19}));f.position.y=.003;const g=new Nt;n.add(g),g.position.set(0,.19,.26);for(let S=0;S<4;S++){const w=Xt(g,new $n(.19+S*.035,.004,6,72),S%2?c:l);w.rotation.set(S*1.18,.8+S*.66,0),Xt(w,new Dn(.018,10,8),l).position.x=.19+S*.035}const _=Xt(n,new Zr(.081,2),l);_.position.copy(g.position),vr(_,16748604,.85,1.5);const m=Xt(_,new Zr(.133,1),new Ct({...Ln,color:5700844,wireframe:!0})),p=[],y=[];for(let S=0;S<64;S++){const w=S*2.4;for(let b=0;b<32;b++)for(const T of[b,b+1]){const M=T/32,E=.018+M*M*(1.4+Math.sin(w)*.84);p.push(E*Math.cos(w+M*2),M*4.6,E*Math.sin(w+M*2)),y.push(.31+M*.29,.81,1)}}const x=new bt;x.setAttribute("position",new Qe(p,3)),x.setAttribute("color",new Qe(y,3));const v=new cc(x,new Xs({...Ln,vertexColors:!0}));n.add(v),v.position.set(0,.19,.26),n.userData.tick=S=>{const w=S-(n.userData.start??1/0),b=Ce.smoothstep(w,0,2.2);u.forEach((T,M)=>{T.rotation.y=(1-M)*.74+.018*Math.sin(S*.38+M),T.userData.animate(S,b)}),g.rotation.set(S*.51,S*.62,S*.19),g.scale.setScalar(1+Math.sin(b*Math.PI)*.69-b*.77),_.rotation.y=S*.5,m.rotation.x=S,_.position.y=.19+2*b*b,_.scale.setScalar(1-b*.975),v.visible=b>0,v.scale.setScalar(.02+.98*b),v.rotation.y=S*.42,v.material.opacity=(.16+.7*Math.sin(b*Math.PI))*b}}function Dy(n){const e=["alpha","beta","proxima"].map((i,r)=>{const s=se[i].trail.points.length+1,o=new bt,a=new Ke([16768141,16750675,16731447][r]),c=new Mn(new Float32Array(3*s),3).setUsage(Yr),l=[];for(let u=0;u<s;u++)l.push(...a.clone().multiplyScalar((1-u/s)**1.5));o.setAttribute("color",new Qe(l,3)),o.setAttribute("position",c);const h=new uh(o,new Xs({...Ln,vertexColors:!0,opacity:.87}));return h.frustumCulled=!1,n.add(h),{star:se[i],line:h,vertices:c}}),t=Q();return()=>{const i=se.tris.d<2e6;for(const{star:r,line:s,vertices:o}of e){if(s.visible=i,!i)continue;const{points:a,next:c,count:l}=r.trail;for(let h=0;h<=l;h++)t.copy(r.delta),h&&t.sub(r.p).add(a[(c-h+a.length)%a.length]),t.setLength(1250+14*Math.log1p(t.length())),o.setXYZ(h,t.x,t.y,t.z);o.needsUpdate=!0,s.geometry.setDrawRange(0,l+1)}}}function Uy(n,e,t,i=n){const r=My(n),s=Ay(n),o=Dy(n),a=new Wl(16773852,3.45);a.position.set(-4,6,4);const c=new Wl(8960767,2);c.position.set(3,-4,-1),n.add(new Sh(13492223,6257579,1.17),a,c,e);const l=z_(),h=Q();i.add(l);const u=N_(),d=Q(),f=new An;let g=0;e.add(u),u.scale.setScalar(.39);const _=[-1,1].map(D=>{const $=vr(u,4574975,.5,1);return $.position.set(D*.3,-.34,.26),$}),m=new bt,p=new Float32Array(1080);m.setAttribute("position",new Mn(p,3).setUsage(Yr));const y=new cc(m,new Xs({...Ln,color:10079999,opacity:.4}));y.frustumCulled=!1,n.add(y);const x=Q(0,0,-1),v=new Nt;n.add(v);const S=Sy(v),w=S.clone();S.geometry=new Qi(.954,1.046,128),n.add(w);let b=0,T=0,M=null;const E=Q(),R=Q(),P=vy(n,Zn,Yn("moon"));function F(D){const $=new Nt;if(D.id==="station"){const Se=I_(),Te=B_();Se.quaternion.copy(ks),Te.quaternion.setFromRotationMatrix(new St().lookAt(Q(0,0,1).applyQuaternion(ks),Q(),Q(0,1,0))),$.add(Se,Te),$.userData.tick=Ee=>{Te.visible=D.d<.11,Te.visible&&Te.userData.tick(Ee)}}else D.id==="voyager"?$.add(F_(ai("record.jpg"))):D.id==="tri"?Ly($):D.id==="hole"?Ty($):D.id==="horizon"?$.name="Observable horizon":D.id==="belt"?$.name="Main belt waypoint":D.section===4?Cy($,D):D.kind==="恒星"?wy($,D):by($,D,t);D.section<3&&($.userData.kmPerUnit=Iu($)),D.obj=$,n.add($)}const k=new Map;let V=!1;function G(D,$){let{d:Se,r:Te,id:Ee}=D;const Y=b>0&&(Wo.includes(Ee)||Ee==="moon"||Ee==="sun"),ee=M?.presentation&&M.target===se.tris&&(Ee==="alpha"||Ee==="beta"||Ee==="proxima"),ve=ee||M?.target===D||!(b>.02&&!Y&&D.section<3)&&!(Ee==="milky"&&se.sun.d<Lt*12)&&(Y||(Te/Se>.0012||D.kind==="恒星"&&Te/Se>14e-5)&&!(Ee==="milky"&&Se<Te*.06));if(D.section===4&&Ee!=="hole"&&Te/Se<.074&&M?.target!==D||!ve){D.obj&&(D.obj.visible=!1);return}D.obj||F(D);const de=D.obj;if(de.visible=!0,Te/Se>.06&&rd(de.userData.maps),de.userData.maps)for(const $e of de.userData.maps)k.set($e,$);const Ue=Math.min(1e3,(1250+14*Math.log1p(Se))/Math.max(Se,Te));de.position.copy(D.delta).multiplyScalar(Ue);const et=D.section<3?Ga(D):1;if(de.scale.setScalar(Ue*(Ee==="station"||Ee==="voyager"?.001:Te*et)),Ee==="moon"&&de.scale.multiplyScalar(1+.7*T),Y){const $e={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[Ee];de.scale.lerp(E.setScalar($e*v.scale.x),b),Ee==="moon"?(R.subVectors(D.p,se.earth.p),R.y=0,R.setLength(sd*v.scale.x).addScaledVector(S.position,v.scale.x).add(v.position)):R.copy(D.delta).multiplyScalar(v.scale.x/yn),de.position.lerp(R,b)}if(ee){const $e=Ce.smoothstep(M.p,.14,1),I=R.subVectors(D.p,se.tris.p);I.sub(M.end);const it=1250+14*Math.log1p(I.length());de.position.copy(I).setLength(it),de.scale.setScalar(it*Te*$e/I.length()),de.visible=$e>0}else if(M?.target===D&&M.presentation){const{direction:$e,start:I,end:it}=M.presentation,_e=Ce.smoothstep(M.p,0,1),he=Ce.lerp(I,it,_e*(.26+.74*_e)),ye=Math.min(Se,Math.max(Te,Te/he)),Je=Math.min(1e3*ye,1250+14*Math.log1p(ye));de.position.copy($e).multiplyScalar(Je),de.scale.setScalar(Je*he*(Ee==="station"||Ee==="voyager"?.001/Te:1))}else if(M?.target===D&&M.disc){const $e=M.disc,I=Ce.smoothstep(M.p,0,1),it=Math.log($e.initial/Se)/$e.logDistance,_e=Number.isFinite(it)&&Math.abs($e.logDistance)>.2?Ce.clamp(it,0,1):I;$e.last=Math.max($e.last,.72*_e+.28*I),de.scale.setScalar(de.position.length()*$e.start*Math.exp($e.logAngle*$e.last))}if(M?.target===D&&M.sight&&!M.presentation&&!b){const $e=de.position.length();de.position.copy(M.sight).multiplyScalar($e)}ee&&!de.visible||(de.userData.kmPerUnit&&(de.userData.kmPerUnit.value=Se/Math.max(1e-9,de.position.length()),D.angularRadius=de.scale.x*(Ee==="station"?Te*1e3:1)/de.position.length()),de.userData.approach=M?.target===D&&M.presentation?Ce.smoothstep(M.p,.08,.46):0,de.userData.quiet=V,de.userData.tick?.($))}let K=0,X;function ue(D,$,Se){if(Se){if(Se.diagram=b,Se.moonBoost=T,!Se.dock&&$!=="system"&&D.id!=="belt"&&D.id!=="horizon"&&D.d>Se.end.length()*5){const Te=Y=>Q().subVectors(Y.p,D.p).sub(Se.end).length(),Ee=D.r*Ga(D,Te)/Se.end.length();Se.presentation={direction:Se.sight||Se.end.clone().normalize().negate(),start:Math.min(Ee,D.r/D.d),end:Ee}}if(D.section<3&&(Wo.includes(D.id)||D.id==="moon"||D.id==="sun")&&$!=="system"){const Te=ee=>Q().subVectors(ee.p,D.p).sub(Se.end).length(),Ee=D.obj?.visible&&D.angularRadius||Ga(D)*D.r/D.d,Y=Ga(D,Te)*D.r/Se.end.length();Se.disc={initial:D.d,start:Ee,logAngle:Math.log(Y/Ee),logDistance:Math.log(D.d/Se.end.length()),last:0}}}X&&(X.userData.focus=null),D.obj||F(D),X=D.obj,D.id==="moon"&&(X.userData.approachFrom=Se?.landing?{rotation:D.obj.children[0].quaternion.clone(),path:Se}:null),X.userData.holdFocus=Se?.guided||!!$,X.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[$]??{jupiter:[.647,.373],mars:[.284,.45]}[D.id],rd(D.obj.userData.maps)}function Me(D,$,Se,Te,Ee){l.visible=!e.userData.hideBody&&!D.menu&&(D.active||!e.userData.suit),l.visible&&l.userData.pose(D.active?D.head:e.position,D.active?D.look:e.getWorldDirection(h),D.active?$:null,Se,D.active?D.suitRotation:null,Te,Ee)}return{draw:G,prepare:ue,pose:Me,update(D,$,Se,Te,Ee,Y,ee,ve=0,de=null){M=de,V=$.active&&$.source==="controller";const Ue=de?d.set(0,0,-1).applyQuaternion($.active?$.suitRotation:e.quaternion):ee;if(Me($,Se,Ee,Te,Ue),y.visible=Y>.012,y.visible){K=(K+Te*(.14+Y*1.46))%1,y.quaternion.setFromUnitVectors(x,de?.sight||ee),y.material.opacity=Y*($.active?.37:.68);for(let he=0;he<180;he++){const ye=he*2.4,Je=(he*.61803+K)%1,Le=1.4+he*.3781%1*4.5;for(let Xe=0;Xe<2;Xe++){const Mt=he*6+Xe*3;p[Mt]=Math.cos(ye)*Le,p[Mt+1]=Math.sin(ye)*Le,p[Mt+2]=Je*19-15+Xe*(.04+Y*1.85)}}m.attributes.position.needsUpdate=!0}for(const[he,ye]of k)D-ye>(t?4:12)&&(he.dispose(),k.delete(he));Xo.value=D;const et=se.sun.d/yn;o(),s(Y),r.visible=!0;const $e=se.sun.d>Lt*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Ce.smoothstep(se.sun.d/Lt,1e3,38e3)),r.userData.far!==$e){r.userData.far=$e,r.children[0].visible=!$e;for(const he of r.children.slice(1))he.isPoints?he.material.opacity=$e?.32:1:he.visible=!$e}if(b=Ce.smoothstep(Math.abs(se.sun.delta.y)/yn,.32,2.9)*(1-Ce.smoothstep(et,16,38)),b>0)for(const he of Yt)he.section===2&&(b*=Ce.smoothstep(he.d/he.r,10,90));const I=se.earth,it=se.moon.orbit.offset;if(T=Ce.smoothstep(I.d,48e3,79e3)*(1-Ce.smoothstep(I.d,25e4,42e4))*Ce.smoothstep(Math.abs(I.delta.y),29e3,7e4),M){const he=Ce.smoothstep(M.p,0,1);b=M.diagram*(1-he)+(M.detail==="system"?he:0),T=M.moonBoost*(1-he)+(M.detail==="earthMoon"?he:0)}if(w.visible=T>.01,w.visible){const he=(1250+14*Math.log1p(I.d))/I.d;w.position.copy(I.delta),w.position.y+=it.y,w.position.multiplyScalar(he),w.scale.setScalar(Math.hypot(it.x,it.z)*he)}P(b,ve),v.visible=b>.01,v.visible&&(v.scale.setScalar(1260/Math.max(et,3)),S.position.subVectors(se.earth.p,se.sun.p).divideScalar(yn),S.position.y+=se.moon.orbit.offset.y/yn,S.scale.setScalar(sd),v.position.copy(se.sun.delta).multiplyScalar(v.scale.x/yn));const _e=Math.min(1,e.aspect/1.26);if(u.position.set(-1.42*e.aspect,-.85+.026*Math.sin(D*1.4),-3.6),u.scale.setScalar(.39*_e*(M?.landing?1-Ce.smoothstep(M.p,.28,.56):1)),u.visible=!$.active&&e.userData.suit&&!e.userData.cabin&&!M?.landing?.transfer,u.visible){g=Ce.damp(g,Ee,6,Te),d.copy(Ue).applyQuaternion(f.copy(e.quaternion).invert());const he=Ee*d.x;u.rotation.x=Ce.damp(u.rotation.x,-.35-g*.46+Ee*d.y*.49,6,Te),u.rotation.y=Ce.damp(u.rotation.y,.6-.9*he,6,Te),u.rotation.z=Ce.damp(u.rotation.z,-.32-.38*he+.045*Math.sin(D*.97),6,Te),_.forEach(ye=>{ye.scale.set(.38,.52+g*.82,1),ye.material.opacity=.72+g*.95})}}}}const Iy=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((n,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>n+"-"+t));function Ny(){const n=new Nt,e=new Dn(1,10,8),t=new jt({roughness:.68}),i=[0,1].map(()=>{const f=new $i(e,t,32);return f.frustumCulled=!1,f.userData.wrist=new N,f.userData.toward=new N,f.instanceMatrix.setUsage(Yr),n.add(f),f}),r=new Ke,s=new Pt,o=new N(0,1,0),a=new N,c=a.clone(),l=a.clone(),h=a.clone(),u=a.clone();function d(f,g,_,m,p){for(const x of i)x.visible=!1;for(const x of m||_){let b=function(T,M,E,R){s.scale.set(M,E,R),s.updateMatrix(),S.setMatrixAt(w,s.matrix),S.setColorAt(w++,r.setHex(T))};var y=b;const v=m?x.s:x;if(!m&&!v.hand)continue;const S=i[v.handedness==="left"?0:1];let w=0;if(v.hand){const T=R=>{const P=v.hand.get(R);return P&&f.getJointPose(P,g)?.transform.position},M=T("wrist"),E=T("middle-finger-phalanx-proximal");if(!M||!E)continue;h.copy(M),u.subVectors(E,h).normalize();for(const R of Iy){a.copy(h);for(let P=0;P<R.length;P++){const F=T(R[P]);if(!F)break;c.copy(F);const k=P<2?.019:.0115;s.position.lerpVectors(a,c,.5),s.quaternion.setFromUnitVectors(o,l.subVectors(c,a).normalize()),b(P===R.length-1?6385798:14936559,k,a.distanceTo(c)*.5+.009,k),a.copy(c)}}}else{const T=v.gripSpace&&f.getPose(v.gripSpace,g)?.transform;if(!T)continue;s.position.copy(T.position),s.quaternion.copy(T.orientation),b(14476780,.05,.065,.052),u.set(0,.6,-.8).applyQuaternion(s.quaternion),h.copy(s.position).addScaledVector(u,-.066);const M=v.handedness==="left"?-1:1;for(let E=0;E<4;E++)s.position.set(.009*M,.045-E*.027,-.039+.004*E).applyQuaternion(s.quaternion).add(T.position),b(15134453,.041,.014,.025);s.position.set(-.036*M,.034,-.011).applyQuaternion(s.quaternion).add(T.position),b(13029853,.023,.032,.044)}p&&h.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(o,u),s.position.copy(h).addScaledVector(u,.019),b(15265268,.047,.048,.047),s.position.copy(h),b(6583948,.052,.021,.052),S.userData.wrist.copy(h),S.userData.toward.copy(u),S.count=w,S.visible=!0,S.instanceMatrix.needsUpdate=S.instanceColor.needsUpdate=!0)}}return{group:n,draw:d}}const Wa=new N,Es=new N,fu=new An;function Fy(n,e,t,i=0){if(fu.copy(n.quaternion).invert(),Es.subVectors(e,n.position).applyQuaternion(fu),Wa.copy(t).applyQuaternion(fu),Wa.z>=-.001||Es.z<=0)return 1/0;const r=-Es.z/Wa.z;return Es.addScaledVector(Wa,r),Math.abs(Es.x)<=n.scale.x/2+i&&Math.abs(Es.y)<=n.scale.y/2+i?r:1/0}function zy(n){const e=new n.Vector3,t=new n.Vector3,i=new n.Vector3,r=new n.Vector3;let s=null,o=null,a=-1/0,c=-1/0;function l(){s=o=null,a=c=-1/0}function h(u,d,f,g,_){let m=!1,p=!1,y=!1,x=!1;for(const v of g){if(!v.hand)continue;const S=X=>{const ue=v.hand.get(X);return ue&&d.getJointPose(ue,f)?.transform.position},w=S("wrist"),b=S("index-finger-phalanx-proximal"),T=b||S("middle-finger-phalanx-proximal")||w,M=v.handedness==="left",E=(M?o:s)!=null;if(!T){M?x=!0:v.handedness==="right"&&(y=!0);continue}const R=Math.hypot(T.x-_.x,T.z-_.z),P=_.y-T.y,F=R>=.16&&P<=(R>.3?.55:.36)+(E?.05:0);if(M){p=F;continue}if(v.handedness!=="right")continue;const k=S("index-finger-phalanx-intermediate"),V=b||k,G=S("index-finger-tip")||S("index-finger-phalanx-distal");if(!G||!V){y=!0;continue}e.subVectors(G,V);const K=e.length();if(K>(b?.034:.017)&&K<.15){if(e.normalize(),b&&k){if(r.subVectors(k,b).normalize().dot(e)<.79||r.subVectors(G,k).normalize().dot(e)<.79)continue}else if(w&&i.subVectors(V,w).normalize().dot(e)<-.12&&e.y>-.55)continue;if(!F){const X=Math.max(R,w?Math.hypot(w.x-_.x,w.z-_.z):0);if(P>.91||X<(E?.095:.13)||e.y>(E?-.39:-.53)||K<(b?.048:.025))continue}s==null||u-a>110?t.copy(e):t.lerp(e,.48).normalize(),m=!0}}return m?(a=u,s??=u,p?(o??=u,c=u):(!x||u-c>110)&&(o=null),u-s<180?null:{direction:t,boost:p&&o!=null&&u-o>=180}):((!y||u-a>110)&&l(),null)}return{sample:h,reset:l,get pointing(){return s!=null}}}function om(n){return n.targetRayMode==="tracked-pointer"&&!n.hand&&(n.gamepad||n.gripSpace)&&!n.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function Oy(){const n=new Map;let e=null;function t(){n.clear(),e=null}function i(r,s,o,a,c=null,l=null){const h=[];for(const f of n.keys())a.includes(f)||n.delete(f);for(const f of a){if(!om(f))continue;const g=s.getPose(f.targetRaySpace,o)?.transform;if(!g){n.delete(f);continue}const _=f.gripSpace&&s.getPose(f.gripSpace,o)?.transform||g,{position:m,orientation:p}=_;let y=n.get(f);y||(y={p:m,q:p,last:-1/0},n.set(f,y));const x=Math.hypot(m.x-y.p.x,m.y-y.p.y,m.z-y.p.z),v=Math.abs(p.x*y.q.x+p.y*y.q.y+p.z*y.q.z+p.w*y.q.w),S=l&&m.y>l.y-.49&&Math.hypot(m.x-l.x,m.z-l.z)>.12,w=r-y.last<2800||f===e&&S,b=w?x>.008||v<.9998:x>.035||v<.996,T=f.gamepad?.buttons||[],M=f.gamepad?.axes||[],E=f===c||T.some(P=>P.pressed||P.value>.15),R=E||T.some(P=>P.touched)||M.some(P=>Math.abs(P)>.18);if((b||R)&&(y.last=r,y.p=m,y.q=p),w||b||R){const P=T[0]?.pressed||f===c?5:T[5]?.pressed?4:f===e?3:E?2:1;h.push({s:f,ray:g,buttons:T,axes:M,priority:P})}}let u=null;for(const f of h)(!u||f.priority>u.priority||f.priority===u.priority&&f.s===e)&&(u=f);const d=e!==(u?.s??null);return e=u?.s??null,{pointer:u,active:h,changed:d}}return{sample:i,reset:t}}const By=1e3,ky=.87,Vy=.045,Hy=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],Gy=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function Wy(n,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let i;try{i=Hy.map(T=>{const M=e.hand.get(T);return M?n.getJointPose?.(M,t)?.transform.position:null})}catch{return null}if(!i.every(Gy))return null;const[r,s,o,a,c,l]=i,h=o.x-a.x,u=o.y-a.y,d=o.z-a.z,f=s.x-r.x,g=s.y-r.y,_=s.z-r.z,m=Math.hypot(h,u,d),p=Math.hypot(f,g,_);if(m<.025||m>.16||p<.025||p>.19)return null;const y=u*_-d*g,x=d*f-h*_,v=h*g-u*f,S=Math.hypot(y,x,v);if(S<m*p*.45)return null;const w=x/S*(e.handedness==="left"?-1:1),b=(T,M)=>{const E=T.x-M.x,R=T.y-M.y,P=T.z-M.z;return(E*f+R*g+P*_)/p>=p*.48};return{normalY:w,openFingers:b(c,s)&&b(l,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function Xy(){let n=null,e=null,t=0,i=null;const r=()=>{n=null,e=null,i=null,t=0};function s(o,a,c,l,h){let u=null,d=null,f=!1,g=!1;const _=h.position,m=h.matrix,p=-(m?.[8]??0),y=-(m?.[10]??1),x=Math.hypot(p,y);for(const S of l){const w=Wy(a,S,c);if(!w)continue;f=!0;const{point:b,normalY:T,openFingers:M}=w,E=b.x-_.x,R=b.z-_.z,P=b.y-_.y,F=x<.2||(E*p+R*y)/x>.15,k=M&&T>=ky&&P>=-.48&&P<=.24&&F&&Math.hypot(E,R)<1.05;if(S.handedness===i&&!k&&(i=null),!!k){if(S.handedness===i){g=!0;continue}(!u||S===n)&&(u=S,d=b)}}if(!u)return n=null,e=null,{tracked:f,held:g,progress:0,anchor:null,open:!1};(n!==u||!e||o<t||Math.hypot(d.x-e.x,d.y-e.y,d.z-e.z)>Vy)&&(n=u,e=d,t=o);const v=Math.max(0,Math.min(1,(o-t)/By));return v===1?(i=u.handedness,n=null,e=null,{tracked:f,progress:v,anchor:d,open:!0}):{tracked:f,progress:v,anchor:d,open:!1}}return{reset:r,sample:s}}function od(){let n=null,e=0,t=!1;return(i,r,s=!1)=>{(n!==i||r<e)&&(n=i,e=r,t=!1);const o=n==null?0:Math.min(1,(r-e)/1e3),a=n!=null&&!t&&(s||o===1);return a&&(t=!0),{progress:o,fire:a}}}function du(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function qy(n,e,t,i){const r=d=>{const f=e.hand.get(d);return f&&n.getJointPose(f,t)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),c=r("pinky-finger-metacarpal"),l=r("wrist"),h=r("middle-finger-phalanx-proximal"),u=l&&h?du(l,h):a&&c?du(a,c):0;return!!(s&&o&&u>.025&&du(s,o)/u<(i?.46:.28))}const yi=n=>tt(n.split("|")[0]),Mi=Math.PI*2,ad=n=>Math.abs(n)>.18?n:0;function Yy(n,e,t,i,r){const[s,o,a]=r.colors,c=new n.Group,l=new n.PerspectiveCamera(60,1,.045,i.far);l.layers.mask=i.layers.mask,c.add(l),r.gloves&&c.add(r.gloves.group),c.renderOrder=1e4;const h=()=>new n.Vector3,u=h(),d=h(),f=h(),g=h(),_=h();let m;const p=new n.Quaternion,y=new n.Vector3(0,1,0),x=new n.Quaternion,v=h().set(1,0,0),S=r.aimPitch??0,w=new n.Quaternion().setFromAxisAngle(v,S),b={position:u,orientation:new n.Quaternion},T=S*.6,M=1.25*Math.tan(S-T),E=new n.Quaternion().setFromAxisAngle(v,T),R={orientation:new n.Quaternion};let P=-1/0,F=!1,k=!1;const V=Xy(),G=od(),K=od(),X=new Map,ue=Oy();let Me=null;const D={head:h(),look:h(),suitRotation:new n.Quaternion,roomYaw:0,roomLook:h(),stickFlight:!1,orientation:new n.Quaternion,rayOrigin:h(),rayDirection:h(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:q,draw:j};D.openMenu=()=>{m&&B(m)};let $,Se=!1,Te=0,Ee=!0,Y=!1,ee=!1,ve=!1,de=!1,Ue=!1,et=-1,$e=-1/0,I,it,_e,he=null,ye;const Je=document.createElement("button");Je.type="button",Je.className="pico-enter";const Le=yi("进入全空间|Enter VR");Je.textContent=Le,r.entryParent||(Je.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),Je.title=yi("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),Je.setAttribute("aria-label",Le+" · "+Je.title),Je.onpointerdown=U=>U.stopPropagation(),Je.onclick=async U=>{if(U.stopPropagation(),Se||$)return;Se=!0,Je.textContent=yi("连接中…|Connecting…");let H;try{if(H=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),$=H,$.supportedFrameRates?.includes(90)&&$.updateTargetFrameRate?.(90).catch(()=>{}),I=e.xr.enabled,it=e.autoClear,$.addEventListener("end",L,{once:!0}),$.addEventListener("visibilitychange",_t),$.addEventListener("selectstart",A),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.resolution??.72),await e.xr.setSession($),e.xr.setFoveation?.(.65),$!==H)return;_e=e.xr.getReferenceSpace(),_e.addEventListener?.("reset",_t),Ee=!0,D.roomYaw=D.turn=D.pitch=0,Te=0,t.add(c),D.active=!0,Je.style.display="none",r.enter?.()}catch(J){console.warn("PICO XR",J),H&&await H.end().catch(()=>{}),Je.style.display="block",Je.textContent=yi("重试全空间|Retry VR")}finally{Se=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(U=>{U&&(r.entryParent||document.body).append(Je)}).catch(()=>{});const Xe=zy(n);function Mt(){Xe.reset(),P=-1/0,F=!1,X.clear(),D.x=D.y=D.drive=D.steer=D.thrust=0,D.action=D.pressed=D.grip=!1,ee=!0,D.primaryHeld=Y=Ue=de=!1,he=null,G(null,0),K(null,0),V.reset()}function _t(){ue.reset(),Me=null,Mt(),Ee=!0,D.menu=!1,D.source="head",r.release?.()}function L(){$.removeEventListener("visibilitychange",_t),$.removeEventListener("selectstart",A),_e?.removeEventListener?.("reset",_t),_e=$=null,D.active=!1,_t(),c.removeFromParent(),e.xr.enabled=I,e.autoClear=it,Je.textContent=Le,Je.style.display="block",r.leave?.()}function A(U){const H=U.inputSource;if(!(!D.active||!_e||$.visibilityState!=="visible")){if(om(H)){Me=H;return}H.hand||D.source==="controller"||(he=U.frame.getPose(H.targetRaySpace,_e)?.transform,de=!0)}}function W(U,H,J){const O=new n.Mesh(U,new n.MeshBasicMaterial({color:H,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:n.DoubleSide}));return O.frustumCulled=!1,O.renderOrder=1e4+J,c.add(O),O}function te(U,H,J,O,ne){const xe=document.createElement("canvas");xe.width=U,xe.height=H;const Ye=W(new n.PlaneGeometry(J,O),16777215,ne),ze=new n.CanvasTexture(xe);return ze.colorSpace=n.SRGBColorSpace,ze.generateMipmaps=!1,ze.minFilter=n.LinearFilter,Ye.material.map=ze,{m:Ye,c:xe.getContext("2d"),map:ze}}function oe(U,H,J,O,ne){U.add(H),H.position.set(J,O,ne)}const Z=new n.Group,Oe=new n.Group;c.add(Z,Oe),Z.renderOrder=Oe.renderOrder=1e4;const me=W(new n.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);me.rotation.x=Math.PI/2,oe(Z,me,0,0,0);const Ve=W(new n.TorusGeometry(.083,.004,6,48),o,2);oe(Z,Ve,0,0,.024);const He=te(256,256,.145,.145,3);oe(Z,He.m,0,0,.027);const ce=!!r.atlas,ge=ce?912:640,Be=ce?560:0,ke=1152+Be,Ae=ke*1.08/1152,rt=ge*1.08/1152,z=te(ke,ge,Ae,rt,1);oe(Oe,z.m,0,0,0);const ae=te(192,192,.058,.058,9),pe=new n.Line(new n.BufferGeometry().setFromPoints([h(),h()]),new n.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));pe.frustumCulled=!1,pe.renderOrder=10008,c.add(pe);const Ne=h(),le=h();D.placeCursor=U=>{if(ae.m.position.copy(Ne).addScaledVector(le,U),ae.m.scale.setScalar(Math.max(.55,U*.53)),pe.visible){const H=pe.geometry.attributes.position;H.setXYZ(0,...Ne),H.setXYZ(1,...ae.m.position),H.needsUpdate=!0}};const re=te(192,192,.14,.14,10),Fe=te(192,192,.068,.068,8);Z.visible=Oe.visible=ae.m.visible=re.m.visible=Fe.m.visible=!1;function nt(U,H){const J=U.c;J.translate(H/2,H/2),J.scale(H/100,H/100),J.lineJoin=J.lineCap="round",J.lineWidth=4,J.strokeStyle=a,J.shadowColor=o,J.shadowBlur=14,J.stroke(new Path2D(r.icon)),U.map.needsUpdate=!0}nt(He,256),nt(Fe,192);function Et(U,H){const J=Math.round(H*60);if(U.last===J)return;U.last=J;const O=U.c;O.clearRect(0,0,192,192),O.beginPath(),O.arc(96,96,76,0,Mi),O.strokeStyle=s,O.lineWidth=18,O.stroke(),O.strokeStyle=a,O.lineWidth=U===ae?11:5,O.stroke(),O.beginPath(),O.arc(96,96,76,-Math.PI/2,Mi*H-Math.PI/2),O.strokeStyle=o,O.lineWidth=14,O.stroke(),U===ae&&(O.beginPath(),O.arc(96,96,22,0,Mi),O.fillStyle=a,O.fill(),O.strokeStyle=s,O.lineWidth=5,O.stroke()),U.map.needsUpdate=!0}const gt=ce?9:3,Zt=[...r.actions,...Array(gt-3).fill(["",()=>{}]),["回正|Recenter",()=>{D.roomYaw=D.turn=D.pitch=0,Ee=!0,or()}],["收起|Close",or],["退出全空间|Exit VR",()=>$?.end()]].map(([U,H],J)=>({text:yi(U),run:H,x:Be+36+J%3*364,y:ce?[106,246,520,660][Math.floor(J/3)]:J<3?116:372,w:352,h:ce?122:136})),js=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:gt+2,x:626,y:741,w:460,h:106}];let gi="",vi=!1,ir=!1,Ii=!1;const Gn=Be+212,rr=728,sr=Be+176,ts=91;function Zs(U){const H=r.page?.();if(H)for(const[we,[Ie,We]]of H.actions.entries())Zt[we].text=Ie,Zt[we].run=We;vi=!!H?.chart,ir=H?.slider!=null;const J=String(H?.chart?.image.naturalWidth)+U+D.source+(H?.object?.id??"")+(H?.range??"")+(H?.title??"")+(H?.hint??"")+Zt.map(we=>we.text).join();if(gi===J)return;gi=J;const O=z.c;O.clearRect(0,0,ke,ge);function ne(we,Ie,We,Ge,ot,Pe,mt){O.beginPath(),O.roundRect(we,Ie,We,Ge,ot),O.fillStyle=Pe,O.fill(),O.lineWidth=4,O.strokeStyle=mt,O.stroke()}function xe(we,Ie,We,Ge,ot,Pe){O.fillStyle=ot,O.font="600 "+Ge+"px system-ui,sans-serif",O.textAlign="center",O.textBaseline="middle",O.fillText(tt(we),Ie,We,Pe)}if(ne(6,6,ke-12,ge-12,r.sides===4?12:58,s,o),H?.choice){xe(H.title,ke/2,102,62,a,1310);const we=D.source==="controller";xe(we?"指向选项，按扳机确认":"用视野下方的圆点对准选项，停留一秒或捏合确认",ke/2,171,34,o,1320);for(const[Ie,We]of js.entries()){const Ge=We.x+We.w/2,ot=U===We.id;if(ne(We.x,We.y,We.w,We.h,38,ot?"#123f50":"#0b2438",ot?a:"#2e7885"),Ie===2){xe("退出全空间",Ge,794,37,ot?a:o,400);continue}const Pe=361,mt=O.createRadialGradient(Ge-29,Pe-34,0,Ge,Pe,69);if(mt.addColorStop(0,"#e4fffa"),mt.addColorStop(.34,Ie?"#7aa5ff":o),mt.addColorStop(1,"#08152e"),O.fillStyle=mt,O.beginPath(),O.arc(Ge,Pe,65,0,Mi),O.fill(),O.strokeStyle=Ie?"#93bdff":o,O.lineWidth=4,O.beginPath(),O.ellipse(Ge,Pe,135,38,-.31,0,Mi),O.stroke(),Ie)O.beginPath(),O.moveTo(Ge-5,Pe+13),O.lineTo(Ge+37,Pe-33),O.lineTo(Ge+19,Pe+28),O.lineTo(Ge+10,Pe+8),O.fillStyle=a,O.fill();else for(const ut of[.2,2.4,4.2])O.beginPath(),O.arc(Ge+128*Math.cos(ut)+12*Math.sin(ut),Pe-41*Math.cos(ut)+36*Math.sin(ut),10,0,Mi),O.fillStyle=a,O.fill();xe(Zt[Ie].text,Ge,504,59,a,606),xe(H.choice[Ie],Ge,595,36,o,608)}z.map.needsUpdate=!0;return}if(xe(H?.title||yi(r.title),Be+576,61,46,a,1e3),ce){ne(28,28,525,ge-56,34,"#102d40","#245062");const we=H.object;xe(H.article?"目标档案":"当前位置",290,87,32,o,438);const Ie=H.color,We=O.createRadialGradient(256,173,7,293,224,109);We.addColorStop(0,"#ffffff"),We.addColorStop(.33,Ie),We.addColorStop(1,"#061522"),O.fillStyle=We,O.beginPath(),O.arc(290,219,90,0,Mi),O.fill(),O.strokeStyle=o,O.lineWidth=3,O.beginPath(),O.ellipse(290,219,163,47,-.34,0,Mi),O.stroke(),xe(we.name,290,366,55,a,468),xe(we.kind+"   ·   "+H.range,290,429,32,o,466),O.textAlign="left",O.textBaseline="middle",O.fillStyle=a,O.font="34px system-ui,sans-serif";let Ge="",ot=508;for(const Pe of tt(we.info))O.measureText(Ge+Pe).width>446&&(O.fillText(Ge,70,ot),Ge="",ot+=49),Ge+=Pe;O.fillText(Ge,70,ot),xe(D.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,o,452)}if(H?.chart){const{image:we,sites:Ie,point:We}=H.chart;we.naturalWidth&&O.drawImage(we,sr,ts,800,400);for(const Ge of[...Ie,We])O.beginPath(),O.arc(sr+400+Ge.lon*800/360,ts+200-Ge.lat*400/180,Ge===We?15:6,0,Mi),O.fillStyle=o,O.strokeStyle="#ffcc68",O.lineWidth=5,Ge===We?O.stroke():O.fill()}if(ir){for(const[Ie,We]of[[0,Be+36],[2,Be+980]])ne(We,106,136,122,28,Ie===U?o:s,o),xe(Zt[Ie].text,We+68,167,55,Ie===U?s:a,110);ne(Gn,146,rr,9,5,"#244d61","#244d61");const we=H.slider*rr;O.fillStyle=o,O.fillRect(Gn,146,we,9),O.beginPath(),O.arc(Gn+we,150,U===1?21:16,0,Mi),O.fill();for(const[Ie,We]of["0.01×","0.1×","1×","10×","100×"].entries())xe(We,Gn+Ie*rr/4,205,27,a,105)}for(const[we,Ie]of Zt.entries()){if(ir&&we<3||vi&&we<6||!Ie.text)continue;ne(Ie.x,Ie.y,Ie.w,Ie.h,r.sides===4?8:36,we===U?o:s,we===U?a:o);const We=Ie.text.split(`
`);xe(We[0],Ie.x+Ie.w/2,Ie.y+Ie.h/2-(We[1]?21:0),41,we===U?s:a,320),We[1]&&xe(We[1],Ie.x+Ie.w/2,Ie.y+Ie.h/2+25,28,we===U?s:o,329)}const Ye={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[D.source];vi||xe(yi(Ye)+"  ·  "+yi(D.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),Be+543,ge/2,33,o,300),vi||xe(yi("移出 1 秒收起|Aim away 1 s to hide"),Be+901,ge/2,29,o,358);const ze=tt(H?.hint)||yi(D.source==="controller"&&r.controllerHint||r.hint);if(H?.article)xe("选择「飞往目标」启航   ·   从星图选择其他目的地",Be+576,ge-72,31,o,1030);else if(ze.length<=34)xe(ze,Be+576,ge-72,31,a,1050);else{const we=Math.ceil(ze.length/2);xe(ze.slice(0,we),Be+576,ge-92,29,a,1050),xe(ze.slice(we),Be+576,ge-52,29,a,1050)}z.map.needsUpdate=!0}const Js=new n.Quaternion,ns=h(),is=h();function la(U,H){if(Js.copy(U.quaternion).invert(),ns.copy(H.position).sub(U.position).applyQuaternion(Js),is.set(0,0,-1).applyQuaternion(H.orientation).applyQuaternion(Js),is.z>=-.001||ns.z<=0)return-2;if(f.copy(ns).addScaledVector(is,-ns.z/is.z),U===Z)return f.lengthSq()<.098**2?6:-2;const J=(f.x/Ae+.5)*ke,O=(.5-f.y/rt)*ge;if(J<0||O<0||J>ke||O>ge)return-2;if(k){if(Math.hypot(f.x,f.y-M)<.052)return-1;k=!1}return r.choosing?.()?js.find(ne=>J>=ne.x&&J<=ne.x+ne.w&&O>=ne.y&&O<=ne.y+ne.h)?.id??-1:ir&&(Ii||O>=106&&O<=228)?(D.fraction=Math.max(0,Math.min(1,(J-Gn)/rr)),Ii||J>=Gn-32&&J<=Gn+rr+32?1:J>=Be+36&&J<=Be+172?0:J>=Be+980&&J<=Be+1116?2:-1):vi&&O<512?(D.mapX=(J-sr)/800,D.mapY=(O-ts)/400,D.mapX>=0&&D.mapX<=1&&D.mapY>=0&&D.mapY<=1?0:-1):Zt.findIndex(ne=>ne.text&&J>=ne.x&&J<=ne.x+ne.w&&O>=ne.y&&O<=ne.y+ne.h)}function Ks(U,H,J,O,ne){U.quaternion.copy(H.orientation),U.position.set(J,O,ne).applyQuaternion(U.quaternion).add(u)}function or(){D.menu=!1,Ii=!1,ee=!0,G(null,0),K(null,0),et=-1}function C(U,H){k=!H,R.orientation.copy(U.orientation),H||R.orientation.multiply(E),Ks(Oe,R,0,0,-1.25)}function B(U,H=D.source==="controller"){or(),D.menu=!0,r.menuOpen?.(),C(U,H),r.release?.()}function q(U,H=e.xr.getFrame()){if(!D.active||!H||!_e)return!1;const J=H.getViewerPose(_e)?.transform;if(!J||$.visibilityState!=="visible")return _t(),!1;u.copy(J.position),D.roomLook.set(0,0,-1).applyQuaternion(J.orientation),m=J,D.dt=Te?Math.min(.05,Math.max(0,(U-Te)/1e3)):0,(U-Te>550||Te>U)&&(Mt(),r.release?.()),Te=U,Ee&&(g.copy(u),Ks(Z,J,.87,-.56,-1.26),Z.quaternion.setFromUnitVectors(d.set(0,0,1),f.subVectors(u,Z.position).normalize()),Ee=!1);const O=Array.from($.inputSources),{pointer:ne,active:xe,changed:Ye}=ue.sample(U,H,_e,O,Me,u);r.gloves?.draw(H,_e,O,ne?xe:null,u);const ze=!!ne&&Me===ne.s;Me=null,Ye&&(Mt(),ee=!ne,r.release?.());let we={},Ie,We=!1,Ge=!1,ot=!1,Pe=!1,mt=!1,ut=!1,cn=!1,xi=0,un=0,ar=0,Dt=0;const hn=r.choosing?.();hn&&!D.menu?(B(J,!!ne),Zs(-1)):Ye&&D.menu&&C(J,!!ne);const mn=D.menu?Oe:Z;if(ne){Pe=!!ne.buttons[0]?.pressed||ze,mt=!!ne.buttons[5]?.pressed;for(const{s:fn,buttons:Er,axes:eo}of xe)if(cn||=!!Er[3]?.pressed,ot||=!!Er[4]?.pressed,ut||=!!Er[1]?.pressed,eo.length>=2){const qh=ad(eo[eo.length-2]),Yh=-ad(eo[eo.length-1]);fn.handedness==="right"?(ar=qh,Dt=Yh):(xi=qh,un=Yh)}}else for(const fn of O)if(fn.hand){const Er=qy(H,fn,_e,X.get(fn));X.set(fn,Er),fn.handedness==="left"?Ge||=Er:We||=Er}else fn.targetRayMode==="gaze"&&(Ie=H.getPose(fn.targetRaySpace,_e)?.transform);const on=!ne&&!D.menu&&!We&&!Ge&&!he&&!r.guided?.();on||Xe.reset();const Jt=on&&Xe.sample(U,H,_e,O,u),$s=Xe.pointing&&r.practising?.(),Wn=!ne&&U<P;Ge||We||$s||Wn||Jt?.boost?V.reset():ne||(we=V.sample(U,H,_e,O,J));const rs=Ge||We||mt||Pe||de,Sm=rs&&!Y,bm=(Ge||mt)&&!D.primaryHeld;D.primaryHeld=Ge||mt,Y=rs,!rs&&!ut&&!xi&&!un&&(ee=!1);const ca=ot&&!Ue;Ue=ot;const Vh=Ie||J;b.position=Vh.position,b.orientation.copy(Vh.orientation).multiply(w);const Qs=ne?.ray||he||b;D.source=ne?"controller":he?"select":Ie?"gaze":"head",rs||(Ii=!1);const ua=!D.menu&&!ne&&la(Z,Qs)>=0;!D.menu&&!ua&&!he&&!ne&&(F=!1);const Em=ua&&!F&&!Wn&&!Xe.pointing&&!we.anchor&&!rs,Ni=D.menu?la(Oe,Qs):Em?6:-2,Tc=Ni!==-2,Hh=(Sm||de)&&(!ee||Ye&&!!ne);he=null,de=!1;const Ac=G(!ne&&Ni>=0?D.source+Ni:null,U,Hh);hn&&(ca||we.open)?B(J,!!ne):ca&&!hn?D.menu?or():B(J):D.menu?!hn&&K(Tc?null:"away",U).fire?or():Ii&&Ni===1?Zt[1].run():Ni>=0&&(ne?Hh:Ac.fire)&&(Ii=ir&&Ni===1&&rs,r.feedback?.(),$e=U,Zt[Ni].run(),Ni<gt&&r.dismiss?.()&&or(),ee=!0):we.open?B(J):Ac.fire&&(F=!0,B(Ie||J));const ha=mn===(D.menu?Oe:Z)&&Tc;if(et=ha?Ni:-1,Z.visible=!D.menu&&!ne,Oe.visible=D.menu,Ve.scale.setScalar(1+.05*Math.sin(U*.003)),He.m.position.z=.031+.006*Math.sin(U*.003),D.menu&&(Zs(et),Ks(Fe.m,J,0,0,-1.16),Fe.m.rotateZ(.14*Math.sin(U*.004)),Fe.m.scale.setScalar(1+.1*Math.sin(U*.005)+(U-$e<230?.2:0))),Fe.m.visible=D.menu&&!!ne&&!vi,D.trackingLabel=!D.menu&&!ua&&!we.anchor&&!ca,pe.visible=!!ne,Ne.copy(Qs.position),le.set(0,0,-1).applyQuaternion(Qs.orientation),ae.m.visible=ha||D.menu||!!ne,ae.m.visible){const fn=ha?f.applyQuaternion(mn.quaternion).add(mn.position).distanceTo(Qs.position):D.menu?1.24:3;D.placeCursor(fn),ae.m.quaternion.copy(J.orientation),Et(ae,ha?Ac.progress:0)}re.m.visible=!D.menu&&!!we.anchor,re.m.visible&&(re.m.position.copy(we.anchor),re.m.position.y+=.055,re.m.quaternion.copy(J.orientation),Et(re,we.progress));const Fi=!D.menu&&!ee&&!Tc&&!we.anchor&&!we.held&&!ca;D.quick=Fi&&cn&&!ve,ve=cn;const Gh=fn=>Math.sign(fn)*Math.pow(Math.max(0,(Math.abs(fn)-.18)/.82),1.45);if(Fi&&ne){const fn=Math.min(D.dt,.03333333333333333);D.turn-=Gh(ar)*fn*.79,D.pitch=n.MathUtils.clamp(D.pitch+Gh(Dt)*fn*.62,-1.48,1.48)}i.getWorldDirection(_);const wm=Math.atan2(-_.x,-_.z)+D.turn;p.setFromAxisAngle(y,wm).multiply(x.setFromAxisAngle(v,D.pitch)),D.suitRotation.copy(p),p.multiply(x.setFromAxisAngle(y,-D.roomYaw)),c.quaternion.copy(p),c.position.copy(i.position).sub(f.copy(g).applyQuaternion(p)),D.orientation.copy(J.orientation).premultiply(p),D.head.copy(u).applyQuaternion(p).add(c.position),D.look.set(0,0,-1).applyQuaternion(D.orientation),D.rayOrigin.copy(Ne).applyQuaternion(p).add(c.position),D.rayDirection.copy(le).applyQuaternion(p),d.copy(le),D.aim=Math.atan2(d.x,-d.z)-D.turn,D.aim=Math.atan2(Math.sin(D.aim),Math.cos(D.aim)),D.elevation=d.y,D.action=Fi&&!Wn&&(Ge||mt||D.source==="select"),D.pressed=!Pe&&Fi&&!ua&&!Wn&&(bm||D.source==="select"),we.held&&Xe.reset(),Fi&&Jt&&(P=U+320,D.rayDirection.copy(Jt.direction).applyQuaternion(p)),D.grip=Fi&&(ut||!!Jt?.boost),D.stickFlight=Fi&&!!ne&&!Pe,D.steer=Fi&&!Pe?xi:0,D.thrust=Fi?Pe||Jt?1:un:0;const Wh=Math.cos(D.aim),Xh=Math.sin(D.aim);return D.x=D.steer*Wh+D.thrust*Xh,D.y=D.thrust*Wh-D.steer*Xh,D.drive=D.steer||(D.thrust?Math.sign(D.aim)*Math.min(1,Math.max(0,Math.abs(D.aim)-.09)*1.6):0),ye=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(D),!0}function j(){if(!D.active)return;if(c.updateMatrixWorld(!0),e.getRenderTarget()!==ye&&e.setRenderTarget(ye),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,l);return}const U=e.xr,H=U.cameraAutoUpdate;U.updateCamera(l);for(const J of U.getCamera().cameras){const{near:O,far:ne,projectionMatrix:xe}=J;xe.elements[10]=O/(ne-O),xe.elements[14]=O*ne/(ne-O),J.projectionMatrixInverse.copy(xe).invert()}U.cameraAutoUpdate=!1;try{e.render(t,l)}finally{U.cameraAutoUpdate=H}}return D}const ie=n=>document.getElementById(n);document.documentElement.lang=Di;document.title=tt(document.title);Kl(ie("hud"));Kl(ie("panel"));Kl(ie("startup"));if(!Di.startsWith("zh")){for(const n of Yt){const e=Bt.findIndex(([t])=>t===n.id);n.info=jh[n.id]||Bt[e][1]}for(const n of ji)n.info=jh[n.id]||Bt.find(e=>e[2]===n.id)[1]}const De=new sy,yc=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Li=new Op({logarithmicDepthBuffer:!0,antialias:!yc,powerPreference:"high-performance",alpha:!1});document.body.prepend(Li.domElement);const qo=Li.domElement,Cn=new dp,pt=new zn(60,1,.036,6e3);pt.rotation.order="YXZ";pt.userData.suit=!0;let Qa=Math.min(devicePixelRatio,yc?1:1.6);function Mc(){Li.xr.isPresenting||(Li.setPixelRatio(Qa),Li.setSize(innerWidth,innerHeight),pt.aspect=innerWidth/innerHeight,pt.fov=pt.aspect<1?82:60,pt.updateProjectionMatrix())}Mc();window.addEventListener("resize",Mc);const Mr=new Nt;Cn.add(Mr);const el=Uy(Mr,pt,yc,Cn);Cn.background=Mr.background;let qe=null,zt=null,zu=-1;const jy=ty(Cn);let Vr=!0,Or=null,Sc=!1,Ri,Zl=!1,st=se.station,ii=0;const Zy={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},bc=n=>Zy[n.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][n.section],Ei=new Set;function Hs(){Ei.clear(),Or=null,Sc=!1}window.addEventListener("blur",Hs);document.addEventListener("visibilitychange",Hs);function Hr(n){const e=ie("power");e.value=String(n),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),De.throttle=10**e.value,De.locate(),ie("factor").textContent="×"+Number(De.throttle.toPrecision(2))}ie("less").onclick=()=>Hr(Number(ie("power").value)-.5);ie("more").onclick=()=>Hr(Number(ie("power").value)+.5);ie("power").oninput=n=>Hr(n.target.value);qo.onwheel=n=>Hr(Number(ie("power").value)-Math.sign(n.deltaY)*.18);qo.onpointerdown=n=>{if(!ie("panel").hidden){Ui();return}Or=[n.clientX,n.clientY],qo.setPointerCapture(n.pointerId)};qo.onpointermove=n=>{Or&&(pt.rotation.y-=(n.clientX-Or[0])*.004,pt.rotation.x=Ce.clamp(pt.rotation.x-(n.clientY-Or[1])*.004,-1.57079,1.57079),Or=[n.clientX,n.clientY])};qo.onlostpointercapture=()=>Or=null;ie("fly").onpointerdown=n=>{Sc=!0,n.currentTarget.setPointerCapture(n.pointerId)};ie("fly").onlostpointercapture=()=>Sc=!1;window.onkeydown=n=>{if(n.code==="Escape"){Ui(),hi();return}n.target.id==="orbitRate"||n.repeat||(n.code==="KeyR"&&ie("panel").hidden&&fm(),n.code==="KeyM"&&(ie("panel").hidden?aa():Ui()),n.code==="KeyH"&&(ie("hud").hidden=!ie("hud").hidden),n.code==="KeyF"&&(Zl=!Zl,gm()),n.code==="KeyV"&&am(),n.code==="Space"&&(hi(),n.preventDefault()),n.code==="Home"&&Qn(se.station),ie("panel").hidden&&Ei.add(n.code))};window.onkeyup=n=>Ei.delete(n.code);const Dh=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",Uh={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function Ys(n,e,t,i=!1){const r=document.createElement("button");r.id=n,r.title=tt(e),r.setAttribute("aria-label",tt(e)),r.innerHTML=Dh(Uh[n]),r.onclick=t,r.classList.toggle("active",i),ie("tools").append(r)}function am(){pt.userData.suit=!pt.userData.suit,ie("suit").classList.toggle("active",pt.userData.suit)}function lm(){Vr=!Vr,ie("labels").classList.toggle("active",Vr)}Ys("labels","天体标注",lm,!0);Ys("suit","切换第一 / 第三人称 (V)",am,!0);Ys("sound","背景音乐与音效",cm,!0);Ys("settings","飞行设置",()=>{er(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const n=document.createElement("select");n.id="languages",n.setAttribute("aria-label","Language");for(const[i,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())n.add(new Option(r,Vu[i]));n.value=Di,n.onchange=()=>{try{localStorage.setItem("picopako.language",n.value)}catch{}const i=new URL(location.href);i.searchParams.set("lang",n.value),location.replace(i)},ie("content").prepend(n);const e=ie("orbitRate");function t(){e.value=Rn.fraction,e.style.setProperty("--level",e.value*100+"%"),ie("rateValue").value=(dn.rate?"":tt("暂停")+" · ")+Rn.label,e.setAttribute("aria-valuetext",ie("rateValue").value),ie("freeze").textContent=tt(dn.rate?"暂停运转":"继续运转")}e.oninput=()=>{Rn.set(+e.value),t()},ie("freeze").onclick=()=>{Rn.pause(),t()},ie("normalRate").onclick=()=>{Rn.set(.5),t()},ie("slower").onclick=()=>{Rn.nudge(-1),t()},ie("faster").onclick=()=>{Rn.nudge(1),t()},t(),ie("body").onclick=()=>{pt.userData.hideBody=!pt.userData.hideBody,Ui()}});Ys("help","操作指南",Qy);Ys("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Cs("当前浏览器不支持全屏")));ie("atlas").innerHTML=Dh(Uh.map)+tt("星图导航");ie("atlas").onclick=aa;ie("here").onclick=()=>qe?er("<small>"+qe.site.coords+"</small><h2>"+qe.site.name+"</h2><p>"+qe.site.info+"</p>"+Ih(Zo(st))):Fh(st);ie("stop").onclick=hi;ie("close").onclick=Ui;let kn,Br=!0;function Ec(){!Br||!window.AudioContext||(kn||(kn=G_()),kn.enable(!0))}function cm(){Br=!Br,Br?Ec():kn?.enable(!1),ie("sound").classList.toggle("active",Br)}window.addEventListener("pointerdown",n=>{n.target.closest("#sound")||Ec()},{capture:!0,once:!0});window.addEventListener("keydown",Ec,{once:!0});document.addEventListener("visibilitychange",()=>kn?.enable(!document.hidden&&Br));document.addEventListener("click",n=>{n.target.closest("button")&&kn?.cue("click")});function er(n){Hs(),ie("panel").hidden=!1,ie("content").innerHTML=n,Kl(ie("content")),ie("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>Yo(e.dataset.stop)}function Ui(){ie("panel").hidden=!0}function Yo(n){if(n==="landing")return Ky();if(n==="rise"&&qe?.site.id==="ce3"){ui(Bt.findIndex(i=>i[2]==="rise"));return}if(n==="reset"){Ui(),qe.reset(),pt.rotation.set(0,0,0),fe.roomYaw=fe.turn=fe.pitch=0;return}const[,e,t]=es[n];Qn(se[e],t?n:!1)}function Ih(n){return'<div class="quick">'+n.map(e=>'<button data-stop="'+e+'">'+es[e][0]+"</button>").join("")+"</div>"}let Ai=xc(14,36);const pu=new Image;function Jy(){return pu.src||(pu.src="./maps/2k_moon.jpg"),{image:pu,point:Ai,sites:ji}}function um(){Ai=xc(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function Ky(){er('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+ji.map((t,i)=>'<button data-pin="'+i+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(qe?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+ji.map((t,i)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(qe?Rh(qe.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=aa;const n=document.querySelector(".lunarMap");function e(){n.style.setProperty("--u",50+Ai.lon/3.6+"%"),n.style.setProperty("--v",50-Ai.lat/1.8+"%"),ie("coordinates").textContent=tt("选址　"+Ai.coords)}e(),n.onclick=t=>{if(t.target!==n)return;const i=n.getBoundingClientRect();Ai=xc(90-180*(t.clientY-i.top)/i.height,360*(t.clientX-i.left)/i.width-180),e()},ie("randomPoint").onclick=()=>{um(),e()},ie("choosePoint").onclick=()=>Co(Ai),ji.forEach((t,i)=>{document.querySelector('[data-pin="'+i+'"]').onclick=()=>Co(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Co(t)})}function Co(n){Qn(se.moon,n.custom?n:n.id)}let jn=null,mu=!1;const Fn=new Rt(new Dn(460,32,20),new Ct({color:66317,transparent:!0,side:kt,depthWrite:!1}));Fn.renderOrder=92;function $y(n,e,t){const i=new Nt;Cn.add(i,Fn);const r=n?Y_(i,Li,n,yc):H_(i,e),s=e==="pale"?140:680,o=Mr.children.filter(g=>g.isLight).map(g=>[g,g.intensity]);function a(g){const _=new Set;return g.traverse(m=>{m.isGroup&&(m.renderOrder=100),m.material&&(m.material.transparent=!0,_.add(m.material))}),_}const c=n&&a(i);if(!n)for(const g of i.children)g.renderOrder=100;let l,h;t&&(l=new Nt,l.add(t.group,t.sky),Cn.add(l),h=a(l));function u(){t&&(t.dispose(),l.removeFromParent(),t=h=l=null,Li.shadowMap.enabled=!0)}function d(g){if(n){const m=t?1-Ce.smootherstep(g,.13,.35):0;if(t){const w=Ce.smoothstep(g,0,.41);l.position.set(0,-44*w,-82*w);for(const b of h)b.opacity=m;m||u()}const p=Ce.smootherstep(g,.47,.74);i.visible=p>0;const y=1-Ce.smoothstep(g,.42,1),x=-44*y**2,v=-110*y**2,S=De.route;if(S?.landing){const w=S.duration*(g-S.landing.last);if(w>0){const b=Math.hypot(x-i.position.y,v-i.position.z)/w/1e3;De.speed=Ce.lerp(De.speed,b,p)}S.landing.last=g,S.landing.altitude=r.altitude-x}i.position.set(0,x,v);for(const[w,b]of o)w.intensity=b*(1-p-m);for(const w of c)w.opacity=p;Fn.material.opacity=m+Ce.smoothstep(g,.53,.74),Fn.visible=p+m>0,Fn.scale.setScalar(11),Fn.material.depthFunc=Do,Fn.material.depthWrite=!0;return}const _=Ce.smoothstep(g,.37,1);i.visible=_>0,i.position.z=-s*(1-_)**2,Fn.material.opacity=Ce.smoothstep(g,.43,.82),r.update(0),e==="pale"&&(ie("aim").hidden=!0)}function f(g){if(u(),n){Fn.visible=!0,Fn.scale.setScalar(1),Fn.material.depthFunc=xr,Fn.material.depthWrite=!1;for(const _ of c)_.transparent=!1,_.opacity=1;i.traverse(_=>{_.isGroup&&(_.renderOrder=0)})}for(const[_,m]of o)_.intensity=m;return g?r.dispose():Cn.add(...i.children.slice()),Cn.remove(i,Fn),jn=null,ie("aim").hidden=!1,r}return d(0),{approach:d,finish:f,site:n}}function Nh(n=!1){jn?.finish(!0),!(!qe&&!zt)&&(zt?.dispose(),zt=null,zu=-1,ie("aim").hidden=!1,n||qe?.dispose(),qe=null,Mr.visible=!0,Cn.background=Mr.background,Ws="")}function aa(){let n='<small>STAR ATLAS</small><h2>星图导航</h2><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+Ih(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[e,t]of Xl.entries()){n+="<h3>"+t+"</h3>";for(const i of Yt.filter(r=>r.section===e))n+='<button class="row" data-id="'+i.id+'"><i class="orb" style="--dot:'+bc(i)+'"></i>'+i.name+"<span>"+Jn(i.d)+"</span> ›</button>"}er(n),ie("guidebook").onclick=hm;for(const e of document.querySelectorAll(".row"))e.onclick=()=>Fh(se[e.dataset.id])}function Fh(n){er('<button class="back">‹ 星图导航</button><small>'+n.kind+"</small><h2>"+n.name+"</h2><p>"+n.info+"</p>"+Ih(Zo(n))+"<h3>距目标中心</h3>"+Jn(n.d)+(Rs(n)?"<h3>参考半径</h3>"+Jn(n.r):"")+'<button id="go" class="primary">'+Dh(Uh.map)+"飞往"+n.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=aa,ie("go").onclick=()=>Qn(n),ie("look").onclick=()=>{hi(),Nh(),Ui(),Ri=n,pt.lookAt(n.delta),Vr=!0,ie("labels").classList.add("active")}}function Qy(){if(!Di.startsWith("zh")){er('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看</p><h3>手势</h3><p>悬停后翻掌一秒开星图 · 食指向下可下降 · 双手抬起加速 · 左捏选取</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),ie("home").onclick=()=>Qn(se.station);return}er(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」、按下摇杆或空手左捏可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),ie("home").onclick=()=>Qn(se.station)}let ld;function Cs(n){ie("message").textContent=tt(n),ie("message").hidden=!1,clearTimeout(ld),ld=setTimeout(()=>ie("message").hidden=!0,4e3)}let vt=-1,Vn=!1,Ps=0,$t=0,Lr=0,di=!1,jo=0;const Xa=Math.ceil(Bt.length/5);try{const n=localStorage.getItem("starflight.route8");$t=Number(n)||0,di=n!=null&&!!Bt[$t]}catch{}(!Number.isInteger($t)||!Bt[$t])&&($t=0);function e2(n){$t=n;try{localStorage.setItem("starflight.route8",String(n))}catch{}}function ui(n){Ui(),vt=n-1,wc()}function hm(){er("<small>STARFLIGHT   /   "+Bt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+($t+1)+" 站 · "+Kr[$t][0]+"</button>"+Kr.map(([n],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+n+"<span>›</span></button>").join("")),ie("resumeTour").onclick=()=>ui($t);for(const n of document.querySelectorAll("[data-leg]"))n.onclick=()=>ui(+n.dataset.leg)}function zh(){ie("tour").textContent=tt(di?"继续漫游 · "+($t+1):"自动漫游")}function fm(){if(vt>=0){Gs();return}if(di){ui($t);return}st===se.station&&!De.cabin&&!De.route&&Yo("cabin")}zh();function dm(){vt>=0&&(di=!0,jo=ii+6,qe&&(qe.guided=0)),zh(),vt=-1,Vn=!1,Ps=0,ie("journey").hidden=!0,ie("tour").hidden=!1}function Gs(){Vn=!Vn,ie("pause").textContent=tt(Vn?"继续":"暂停")}function wc(){if(vt+1===Bt.length){hi(),di=!1,$t=0,jo=0,zh(),zt?.mode==="horizon"&&(Bh=ii+5);try{localStorage.removeItem("starflight.route8")}catch{}return}Vn&&Gs();const[n,e,t]=Bt[++vt];e2(vt),di=!1,jo=0;const i=se[n];ie("journey").hidden=!1,ie("tour").hidden=!0,ie("stage").textContent=vt+1+" / "+Bt.length+"　"+Kr[vt][0],ie("caption").textContent=Kr[vt][1],ie("skip").textContent=tt(vt===Bt.length-1?"完成":"下一站"),ie("pause").textContent=tt("暂停"),Ps=0,t==="rise"&&qe?.site.id==="ce3"&&!De.route?(ie("caption").textContent=e,qe.guided=0,qe.rise=0,qe.earthrise(0),Ps=Bt[vt][3],ie("special").replaceChildren(),Ws=""):vt===0&&st===i&&i.d<.08&&!De.route&&!De.cabin?(ie("special").replaceChildren(),Ws="",Ri=i,Ps=6,ie("caption").textContent=e):Qn(i,t,!0)}ie("tour").onclick=()=>ui(di?$t:0);ie("legs").onclick=hm;ie("pause").onclick=Gs;ie("leaveTour").onclick=hi;ie("skip").onclick=wc;function hi(){jn?.finish(!0),dm(),De.route=null,De.speed=0,ie("path").hidden=!0}const qa=n=>Math.atan2(Math.sin(n),Math.cos(n)),gu=n=>Math.atan2(-n.x,-n.z),vu=n=>Math.atan2(n.y,Math.hypot(n.x,n.z));function t2(n){const e=n.end.clone().normalize().negate(),t=n.dock||!n.target.d?e:n.target.delta,i=fe.active?fe.roomYaw:0,r=fe.active?qa(gu(fe.roomLook)-i):0,s=fe.active?vu(fe.roomLook):0,o=pt.rotation.y+(fe.active?fe.turn:0),a=fe.active?fe.pitch:pt.rotation.x,c=gu(t),l=vu(t),h=gu(e),u=vu(e),d=qa(h-o-r),f=u-s-a,g=qa(c-o-r-d*.5);n.turn={yaw:o,pitch:a,room:i,recenter:r,tilt:s,dy:d,dp:f,start:c,lift:l,bend:g,sweep:qa(h-c),rise:u-l},n.dock||(n.sight=t.clone().normalize()),n.duration=Math.max(n.duration,3.3+Math.abs(d)*1.37),fe.active&&(pt.rotation.y=o,fe.turn=0)}function n2(n){const e=n.turn,t=Ce.smootherstep(n.p,0,.46),i=e.start+e.sweep*t,r=e.lift+e.rise*t;n.sight?.set(-Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r));const s=.38*t*(1-t),o=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let a=e.pitch+(e.dp+(n.target===se.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(n.landing){const c=Ce.smoothstep(n.p,.34,.64),l=Ce.smoothstep(n.p,.64,1);a+=c*Ce.lerp(-.26,n.landing.pitch,l)}pt.rotation.set(fe.active?0:a,o,0),fe.active&&(fe.roomYaw=e.room+e.recenter*t,fe.pitch=a)}function Qn(n,e=!1,t=!1){t||dm(),n===se.voyager&&Gp();const i=e?.custom?e:ji.find(h=>h.id===(e==="rise"?"ce3":e)),r=i&&qe;Nh(!!r),Ui(),Hs(),Ri=n,kn?.cue("launch");const s=De.cabin&&e!=="cabin",o=e==="cabin"&&(n.d>=.15||De.stationLocal.z<.00902&&!De.cabin),a=s||o?[n,e,t]:null;a&&(n=se.station,e=s?"undock":!1),De.goto(n,e);const c=De.route;c.next=a,c.guided=t,De.speed=0,t2(c);const l=a?null:i;(l||e==="pale"||n===se.horizon)&&(jn=$y(l,e==="pale"?"pale":"horizon",r),c.duration=Math.max(l?8.4:5.8,c.duration),l&&(c.landing={pitch:e==="rise"?.08:l.custom?-.31:l.china?-.063:.045,start:r?.9:Math.min(.99,n.r/n.d),last:0,transfer:r?Rh(r.location,l).km:0})),el.prepare(n,e,De.route),l&&(n.obj.userData.focus=[.5+l.lon/360,.5+l.lat/180]),ie("path").hidden=t,ie("target").textContent=tt("飞往 "+(l?.name||n.name)),ie("special").replaceChildren(),Ws=""}function Ou(n){if(n.id==="tri"){const e=n.obj.userData;e.start=e.start==null?ii:null,Cs(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(n.id==="voyager"){if(fe.active){Qn(n,!0);return}er('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),ie("zoom").onclick=()=>Qn(n,!0),ie("ping").onclick=()=>mm(ie("answer"))}}let pm="";function mm(n){const e=i=>{pm=i,n?n.textContent=tt(i):Cs(i)};e("上行信号已发送 · 等待模拟回波…");const t=Jn(se.voyager.d);kn?.cue("ping"),setTimeout(()=>e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),1450)}let Bu="",Ws="";function gm(){const n=st,e=qe?.site;if(De.route?.landing&&De.route.p>=.65?(ie("region").textContent=tt(se.moon.name),ie("place").textContent=tt(jn.site.name),ie("meta").textContent=tt("高度 "+De.route.landing.altitude.toFixed(1)+" m")):e?(ie("region").textContent=tt(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),ie("place").textContent=tt(e.name),ie("meta").textContent=tt(e.coords+" · 高度 "+qe.altitude.toFixed(1)+" m"+(Zl?" · "+Bu:""))):(ie("region").textContent=tt(Xl[n.section]+"  /  "+n.kind),ie("place").textContent=tt(De.cabin?"天和核心舱":n.name),ie("meta").textContent=tt((n.id==="station"?"轨道高度 "+Jn(se.earth.d-se.earth.r):Rs(n)?"距表面 "+Jn(Math.max(0,n.d-n.r)):"距中心 "+Jn(n.d))+(Zl?" · "+Bu:""))),!De.route){const i=vt<0&&!De.speed?e?.id||(De.cabin?"home":n.id):"";if(Ws!==i){if(Ws=i,ie("special").replaceChildren(),i)for(const r of Zo(n)){const s=document.createElement("button");s.textContent=tt(e&&r==="landing"?"月面路标":es[r][0]),s.onclick=()=>Yo(r),ie("special").append(s)}if(i==="voyager"||i==="tri"){const r=document.createElement("button");if(r.textContent=tt(i==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>Ou(n),ie("special").append(r),i==="tri"){const s=document.createElement("button");s.textContent=tt("从轨道看"),s.onclick=()=>Yo("outside"),ie("special").append(s)}}}}}let Gt="main",Oh=0,ku=!1,wi=null,xu=0,Dr=0;const Si=n=>()=>{Gt=n},cd=n=>()=>{Oh=Yt.indexOf(n),Gt="info"},Ht=n=>()=>{ku=!0,n()},en=n=>n==="landing"?["月面着陆",Si("landing")]:[es[n][0],Ht(()=>Yo(n))],Zo=n=>({station:[De.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:qe?["landing","reset","orbit",...qe.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[n.id]||[];let Po=!1,qt=-1,Wi=0,Bh=0;function ud(n){Po=!1,n?vt<0?ui(0):Vn&&Gs():(hi(),jo=0,qt=0,Wi=0)}const vm=.24;function i2(n){if(qt<0||qt>=2||fe.menu)return;Wi=fe.thrust>0&&(fe.source!=="controller"||!fe.stickFlight)&&(!qt||fe.grip)?Wi+n:Math.max(0,Wi-n),Wi>=vm&&(qt++,Wi=0,kn?.cue("arrive"))}const kh="这里可以循环飞行。要离开，请从星图选择目的地。";function xm(){if(qt<0)return zt?.mode==="horizon"&&ii<Bh?{title:st.name,hint:kh}:null;const e=fe.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(qt+1)+" / 3",hint:e[qt],progress:qt<2?Wi/vm:null}}function r2(){const n=Yt[Oh],e=f=>Array.from({length:9},(g,_)=>f[_]||["",()=>{}]),t=["主菜单",Si("main")],i=["星图导航",Si("groups")],r=["操作帮助",Si("help")],s=["飞行设置",Si("settings")],o=qe?en("orbit"):["本站介绍",cd(st)],a=st.id==="tri"?[["展开 / 收回",Ht(()=>Ou(st))],en("outside")]:st.id==="voyager"?[["近看唱片",Ht(()=>Ou(st))],["模拟通信",()=>mm()],en("pale")]:Zo(st).map(en),c=fe.source==="controller",l=c?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看":"悬停后翻掌一秒开星图 · 食指向下可下降 · 双手抬起加速 · 左捏选取",h=(f,g,_,m=!1)=>{const p=m?n:qe?.site||st;return{title:f,hint:g,actions:e(_),article:m,object:p,color:bc(p.coords?se.moon:p),range:p.coords||Jn(p.d)}};if(Po)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",Ht(()=>ud(!0))],["自由活动",Ht(()=>ud(!1))]])};if(Gt==="practice"||Gt==="graduated"){const f=Gt==="graduated",g=()=>{qt=-1,Wi=0};return h(f?"教学完成":"飞行教学",f?"从星图选择目的地，点「飞往目标」即可出发。":xm().hint,[[f?"开始探索":"继续练习",Ht(()=>{f&&g()})],f?["星图导航",()=>{g(),Gt="groups"}]:["跳过教学",Ht(g)],["重新练习",Ht(()=>{qt=0,Wi=0})]])}const u=["自动漫游",()=>{Lr=Math.floor($t/5),Gt="journey"}],d=di?["继续漫游 · "+($t+1),Ht(()=>ui($t))]:u;if(Gt==="journey"){const f=Lr*5,_=Kr.slice(f,f+5).map(([m],p)=>[f+p+1+" · "+m,Ht(()=>ui(f+p))]);for(;_.length<5;)_.push(["",()=>{}]);return h("星际漫游  /  行程目录   "+(Lr+1)+" / "+Xa,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[di||$t?"继续第 "+($t+1)+" 站":"从天宫出发",Ht(()=>ui($t))],..._,["上一页",()=>Lr=(Lr+Xa-1)%Xa],t,["下一页",()=>Lr=(Lr+1)%Xa]])}if(Gt==="chart"){const f=Jy();return{...h("自由选址  /  "+Ai.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Ai=xc(90-fe.mapY*180,fe.mapX*360-180)}],null,null,null,null,null,["在此着陆",Ht(()=>Co(Ai))],["随机选址",um],["月面路标",Si("landing")]]),chart:f}}if(Gt==="landing")return h(qe?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...ji.map(f=>[f.name+(qe?`
`+Rh(qe.location,f).text:""),Ht(()=>Co(f))]),["自由选址",Si("chart")]]);if(Gt==="groups")return h("星图导航   /   "+Yt.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...Xl.map((f,g)=>[f,()=>{xu=g,Dr=0,Gt="catalog"}]),en("system"),en("galaxy"),en("core"),t]);if(Gt==="catalog"){const f=Yt.filter(g=>g.section===xu);return h(Xl[xu]+"  /  "+(1+Dr/6)+" · "+Math.ceil(f.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(f.slice(Dr,Dr+6).map(g=>[g.name,cd(g)])).slice(0,6),i,f.length>6?[Dr?"上一页":"下一页",()=>{Dr=Dr?0:6}]:r,t])}return Gt==="info"?h(n.name+"  /  "+n.kind+"  ·  "+Jn(n.d),n.info,[["飞往目标",Ht(()=>Qn(n))],i,t,...n===st?a:Zo(n).map(en)],!0):Gt==="settings"?{...h("自转与公转   "+(dn.rate?"":"暂停 · ")+Rn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Rn.nudge(-1)],["滑杆",()=>Rn.set(fe.fraction)],["+",()=>Rn.nudge(1)],[dn.rate?"暂停运转":"继续运转",()=>Rn.pause()],["恢复 1×",()=>Rn.set(.5)],t,["推力 ÷ 10",()=>Hr(Number(ie("power").value)-1)],["背包 ×"+Number(De.throttle.toPrecision(2))+`
重置为 1×`,()=>Hr(0)],["推力 × 10",()=>Hr(Number(ie("power").value)+1)]]),slider:Rn.fraction}:Gt==="help"?h("操作帮助  /  "+(c?"手柄":"手势"),l+"。从星图选地点看介绍，抵达后再开面板进入近景。",[i,u,s,[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody],[Vr?"关闭标注":"开启标注",lm],t,[Br?"关闭声音":"开启声音",cm],en("rings"),en("lab")]):zt?.mode==="horizon"?h(st.name,kh,[i,u,s,o,r,vt>=0?[Vn?"继续":"暂停",Ht(Gs)]:[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody]]):Gt==="leave"&&vt>=0?h("自由飞行","确认退出漫游？",[["继续漫游",Si("main")],null,null,null,null,null,["自由飞行",Ht(hi)]]):vt>=0?h("自动漫游  "+(vt+1)+" / "+Bt.length,Bt[vt][1],[[Vn?"继续":"暂停",Ht(Gs)],[vt===Bt.length-1?"完成":"下一站",Ht(wc)],["自由飞行",c?Ht(hi):Si("leave")],["行程目录",u[1]],["重游本站",Ht(()=>ui(vt))],s,i,o,r]):qe?h("月面漫游  /  "+qe.site.kind+" · "+(qe.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+l,[i,["月面路标",Si("landing")],en("orbit"),en("reset"),r,s,d,u,qe.site.id==="ce3"?en("rise"):en("system")]):h("星图导航  /  "+(De.cabin?"天和核心舱":st.name),st.id==="voyager"&&pm||l,[i,o,r,a[0]||en("system"),a[1]||en("galaxy"),st.id==="milky"?en("arm"):st.id==="moon"?en("earthMoon"):en("landing"),De.route?["停止航行",Ht(hi)]:d,s,[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody]])}const tl=Ny(),fe=Yy(C_,Li,Cn,pt,{aimPitch:$p,entryParent:document.querySelector("header"),practising:()=>qt===0||qt===1,title:"星海漫游",atlas:!0,gloves:tl,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",aa],["速度",()=>{}],["互动",()=>{}]],choosing:()=>Po,guided:()=>qt===2||vt>=0&&zt?.mode!=="horizon",page:r2,feedback:()=>kn?.cue("click"),menuOpen:()=>{Gt=qt===2?"graduated":qt>=0?"practice":"main",qt===2&&(qt=-1)},dismiss:()=>{const n=ku;return ku=!1,n},enter:()=>{Ec(),Ui(),Hs(),Po=!0,Gt="main",ie("hud").hidden=!0},leave:()=>{Po=!1,qt=-1,ie("hud").hidden=!1,Mc()},release:Hs,resolution:.81}),_m=[];for(let n=-12;n<=12;n++){const e=document.createElement("i");n%3===0&&(e.className="major"),ie("ticks").append(e),_m.push(e)}for(const n of Yt){const e=document.createElement("button");e.style.setProperty("--dot",bc(n)),e.innerHTML="<i></i>"+tt(n.name)+"<small></small>",e.onclick=()=>Fh(n),e.hidden=!0,n.tag=e,ie("markers").append(e)}function s2(n){const e=tn(512,104,i=>{i.fillStyle="#05121ecc",i.beginPath(),i.roundRect(0,0,512,104,32),i.fill(),i.fillStyle=bc(n),i.beginPath(),i.arc(47,52,12,0,Math.PI*2),i.fill(),i.fillStyle="white",i.font="600 57px system-ui",i.textBaseline="middle",i.fillText(tt(n.name),84,52,411)}),t=new Rt(new ln(1,1),new Ct({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,Cn.add(t),n.sprite=t}const mo=Q(),Nn=Q(),Ur=[],hd=new An;function fd(){const n=wi;Ur.length=0,wi=null;let e=1/0,t=1/0;for(const r of Yt)r.wasShown=r.show,r.show=!1;const i=fe.active&&fe.source==="controller";if(!zt&&!qe&&i&&fe.trackingLabel&&!De.cabin){for(const r of Yt){if(!r.obj?.visible||r.id==="milky"&&se.sun.d<Lt*18e3)continue;Nn.subVectors(r.obj.position,fe.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),o=Nn.dot(fe.rayDirection),a=Nn.lengthSq()-o*o;if(o<=0||a>s*s)continue;const c=o-Math.sqrt(s*s-a),l=c*r.d/r.obj.position.length();c>0&&l<t&&(wi=r,e=c,t=l)}wi&&(e=Math.min(3,e))}if(vt<0&&!zt&&!qe&&!i&&Vr&&!De.cabin&&!De.speed&&!De.route&&se.voyager.d>.0025){const r=se.sun.d>Lt*14e3,s=r?[Ri,st,se.hole,...Yt]:[Ri,st,se.moon,se.sun,se.earth,...Yt];hd.copy(pt.quaternion).invert();for(const o of s)if(!(!o||o.show||!o.d||Ur.length>=3)&&!(r&&o.id==="sun")&&!(o===st&&o.d/o.r<1.45)&&!(st===se.station&&o!==st&&o.r/o.d<.04)&&!((st.id==="tri"||st.id==="voyager")&&o!==st)&&!(o===st&&st.id==="tri")&&!(Math.abs(se.sun.delta.y)>14e5&&se.sun.d<8e7&&o!==se.sun)&&!(o!==st&&o!==Ri&&(r&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>Lt*1e3&&st.section<4&&!r||o.section===3&&o.id!=="voyager"&&se.sun.d<$a*60||o.section===2&&o.kind==="卫星"&&o.d>$a*.3||o.d>$a*6&&o.r/o.d<1e-6&&st.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(Nn.copy(o.delta).normalize(),!Yt.some(a=>a!==o&&Rs(a)&&a.obj?.visible&&a.d<o.d&&a.delta.dot(Nn)>a.d*Math.sqrt(Math.max(0,1-(a.angularRadius??a.r/a.d)**2)))))if(fe.active){if(o!==Ri&&o!==st&&Nn.dot(fe.rayDirection)<.98||(o===st&&(Nn.y+=.37),Nn.normalize(),fe.menu||Nn.dot(fe.look)<(o.wasShown?.28:.37))||Ur.some(l=>l.dot(Nn)>(o.wasShown?.976:.97)))continue;o.sprite||s2(o);const a=o.sprite;a.position.copy(Nn).multiplyScalar(3).add(fe.head),a.lookAt(fe.head);const c=Fy(a,fe.rayOrigin,fe.rayDirection,o===n?.009:0);fe.trackingLabel&&c<e&&(wi=o,e=c),o.show=!0,Ur.push(Nn.clone())}else{if(mo.copy(Nn).applyQuaternion(hd),mo.z>=0)continue;mo.applyMatrix4(pt.projectionMatrix);let a=innerWidth*(.5+mo.x*.5)+21,c=innerHeight*(.5-mo.y*.5)-48;(o===st||o.d<o.r*5)&&(a+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const l=innerWidth<690?113:184;if(a<26||c<88||a>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(a=Math.min(a,innerWidth-l),Ur.some(d=>Math.abs(d.x-a)<202&&Math.abs(d.y-c)<55))||Ur.length>=(innerWidth<690?3:6))continue;Ur.push({x:a,y:c}),o.show=!0,o.tag.style.transform="translate("+a.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=o.tag.lastChild,u=tt(Jn(o.d));h.textContent!==u&&(h.textContent=u)}}wi&&fe.placeCursor(e);for(const r of Yt)r.sprite&&(r.sprite.visible=fe.active&&r.show,r.sprite.material.color.setHex(r===wi?8781789:16777215)),fe.active||(r.tag.hidden=!r.show)}let dd=0,pd=0,md=0,_u=0,Ya=0,yu=0;const bn=Q(),o2=Q(1,0,0);function ym(){const n=De.speed;ie("speed").textContent=tt(Zp(Vn?0:n));const e=Ri||st,{angle:t,behind:i,aligned:r}=Jp(De.route?.sight||e.delta,pt.quaternion),s=ie("pointer");s.hidden=!!jn||!!zt||!!qe||r||!Vr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=tt(e.name+(i?" · 身后":""))),ie("state").textContent=tt(qe?.descent?"着陆中":Vn?"暂停":!De.route&&!n&&st.id==="voyager"?"跟飞":Kp(De));const o=(-pt.rotation.y*180/Math.PI%360+360)%360;ie("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",_m.forEach((a,c)=>a.style.left=50+(c-12-o%15/5)*5+"%"),De.route&&(document.querySelector("progress").value=De.route.p),gm()}function Mm(n,e){if(fe.active&&!fe.begin(n,e))return;const t=Math.min(.05,Math.max(0,(n-dd)/1e3));if(dd=n,ii+=t,Ya++,n-_u>=1200){const l=Ya*1e3/(n-_u);Bu=Math.round(l)+" FPS",!fe.active&&l<49&&Ya>10&&Qa>.8&&!document.hidden?++yu>=2&&(Qa=Math.max(.8,Qa*.85),Mc(),yu=0):yu=0,_u=n,Ya=0}if(fe.active)fe.stickFlight?bn.set(fe.steer,0,-fe.thrust).applyQuaternion(fe.suitRotation):bn.copy(fe.rayDirection).multiplyScalar(fe.thrust),fd(),vt>=0&&zt?.mode!=="horizon"&&fe.source!=="controller"&&bn.setScalar(0),i2(t),qt>=0?(fe.pressed&&fe.source==="controller"&&fe.openMenu(),qt===2||fe.menu?bn.setScalar(0):bn.multiplyScalar(.16)):fe.quick||fe.pressed&&fe.source!=="controller"&&di&&!wi?(fm(),bn.setScalar(0)):fe.pressed&&(wi||fe.source==="controller")&&(Oh=Yt.indexOf(wi||st),bn.setScalar(0),fe.openMenu(),Gt=qe?"main":"info");else{const l=h=>Number(Ei.has("Key"+h));bn.set(l("D")-l("A"),0,l("S")-l("W")-Number(Sc)).applyQuaternion(pt.quaternion),bn.y+=l("E")-l("Q")}mu&&(bn.lengthSq()?bn.setScalar(0):mu=!1);const i=zt?.mode==="horizon";bn.lengthSq()&&!i&&((De.route||vt>=0)&&hi(),zt&&Nh());const r=!fe.menu&&!Vn&&ie("panel").hidden&&(fe.active||!document.hidden),s=fe.active?fe.menu&&Gt==="settings":!ie("panel").hidden&&!!ie("orbitRate");if(!qe&&!zt&&(r||s&&!Vn&&!De.route)&&De.tick(t),r&&vt>=0&&!De.route&&(Ps-=t)<=0&&wc(),De.route&&r){const l=De.route,h=l.detail,u=De.cruise(t);if(l.landing?.transfer&&(De.speed=l.landing.transfer*6*l.p*(1-l.p)/l.duration),n2(l),jn?.approach(l.p),u&&l.next){Qn(...l.next),fe.active&&fe.draw();return}if(u){kn?.cue("arrive"),st=u,Ri=u,vt>=0&&(ie("caption").textContent=Bt[vt][1],Ps=Bt[vt][3],u===se.tri&&(u.obj.userData.start=ii)),ie("path").hidden=!0,(h==="pale"||u===se.horizon)&&(zt=jn.finish(!1),ie("aim").hidden=!0,Mr.visible=!1,Cn.background=new Ke(66317));const d=h?.custom?h:ji.find(f=>f.id===(h==="rise"?"ce3":h));d&&(qe=jn.finish(!1),Mr.visible=!1,Cn.background=new Ke(66054),h==="rise"&&(qe.descent=0,qe.eye.set(2.86,1.64,8.65),qe.rise=0,qe.earthrise(0)),!fe.active&&vt<0&&Cs(d.custom?"自由着陆 · 选择月面路标前往历史任务现场":d.kind+" · "+d.year+" 年任务现场"))}}else if(qe){const l=qe.descent;r&&vt>=0&&qe.rise==null&&(qe.guided=(qe.guided||0)+t),r&&qe.rise!=null&&qe.earthrise(qe.rise+=t),r&&qe.update(t,bn,De.throttle*(fe.grip||Ei.has("ShiftLeft")||Ei.has("ShiftRight")?4:1)),l&&!qe.descent&&qe.altitude<1.7&&kn?.cue("touchdown"),De.speed=qe.speed}else if(i){const l=fe.grip||Ei.has("ShiftLeft")||Ei.has("ShiftRight");De.speed=r?zt.fly(bn,t,De.throttle*(l?4:1)):0}else r&&De.move(bn,t,fe.grip||Ei.has("ShiftLeft")||Ei.has("ShiftRight"))==="board"&&(mu=!0,Qn(se.station,"cabin"));if(zt){const l=zt.update(r?t:0);if(zt.mode==="horizon"&&l!==zu){zu=l;const h=l<0?Bt.at(-1)[1]:gd(Bt.length+l,V_[l]);vt>=0?ie("caption").textContent=h:l<0&&!zt.helpShown?(zt.helpShown=!0,Bh=ii+5,fe.active||Cs(kh)):l>=0&&!fe.active&&Cs(h)}}!qe&&!zt&&!De.route&&De.speed>0&&st.d>st.r*5&&st!==De.nearest&&(st=De.nearest);const o=Number(r&&De.speed>0),a=!r||De.route?.dock?0:De.route?Math.sin(De.route.p*Math.PI)**2*(jn?1-Ce.smoothstep(De.route.p,.32,.67):1):o*(.26+.74*Math.min(1,Math.log1p(De.speed/Go)*.25));if(kn?.update(a,Ce.smoothstep(se.hole.r/se.hole.d,.012,.22)),tl.group.visible=!pt.userData.hideBody&&!fe.menu,pt.userData.cabin=De.cabin,!qe&&!zt){el.update(ii,fe,tl.group,t,o,a,De.heading,De.speed,De.route);for(const l of Yt)el.draw(l,ii);if(jn?.site){const{p:l,landing:h}=De.route,u=se.moon.obj,d=Ce.lerp(h.start,.992,Ce.smootherstep(l,0,.72)),f=Ce.smootherstep(l,.27,.65)+(h.transfer?1-Ce.smootherstep(l,.21,.44):0);u.position.setLength(2700).applyAxisAngle(o2,-(Math.asin(d)+.08)*f),u.scale.setScalar(2700*d)}jn&&De.route?.detail==="pale"&&(se.voyager.obj.position.y-=10*Ce.smoothstep(De.route.p,.12,.74))}else el.pose(fe,tl.group,o,t);!fe.active&&n-pd>45&&(fd(),pd=n),!fe.active&&n-md>90&&(ym(),md=n);const c=di&&ii<jo&&!De.route?(fe.source==="controller"?"按下摇杆继续":"左手捏合继续")+" · "+Kr[$t][0]:"";jy(ii,fe,De,Ri||st,vt,Vn,ie("caption").textContent,c,xm()),fe.active?fe.draw():Li.render(Cn,pt)}ym();Mm(performance.now());ie("startup").hidden=!0;ie("hud").hidden=!1;Li.setAnimationLoop(Mm);
