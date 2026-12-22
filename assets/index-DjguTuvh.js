(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Hm={万:"萬",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},$u=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function Gm(n){for(const e of n){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if($u.includes(t))return t}return"en"}function Wm(){let n;try{n=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return Gm([new URLSearchParams(globalThis.location?.search).get("lang"),n,...e].filter(Boolean))}const ki=Wm(),ll=$u.indexOf(ki)-2,$r=new Map;function rc(n){for(const e of n.trim().split(`
`)){const[t,...i]=e.split("|");if(i.length!==6)throw Error("Translation columns: "+t);$r.set(t,i[ll]||i[0])}}rc(`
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
`);rc(`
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
右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航|Right pinch + drag to turn. Left pinch gold tags to fly. Palm up or gaze at emblem 1 s for map.|Pellizca y arrastra con la derecha para girar. Izquierda en oro para viajar. Palma arriba o mira el emblema 1 s.|Pincez et glissez à droite pour tourner. Pince gauche sur un repère doré pour voler. Paume ou regard sur l’emblème 1 s.|Rechts kneifen und ziehen zum Drehen. Links goldene Ziele wählen. Handfläche hoch oder 1 s aufs Symbol schauen.|右手でつまんで視点移動、左手で金色の目印を選択。手のひらを上にするかマークを1秒注視。|오른손으로 집어 끌면 회전, 왼손으로 금색 표식을 집으면 이동. 손바닥을 펴거나 문양을 1초 응시하세요.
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
`);const Xm=`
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
`).map(n=>n.split("|"));function Ld(n,e){return ll<0?et(e):Xm[n][ll]}rc(`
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
`);for(const[n,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))$r.set(n,$r.get(e));rc(`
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
`);const qm={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[n,e]of Object.entries(qm))$r.set(n,e);const cf=Object.fromEntries(`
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
`).map(n=>{const[e,...t]=n.split("|");return[e,t[ll]]})),Ym=new RegExp([...$r.keys()].sort((n,e)=>e.length-n.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function et(n){return!n||ki==="zh-CN"||!/[一-鿿]/u.test(n)?n:ki==="zh-TW"?n.replace(/[一-鿿]/gu,e=>Hm[e]||e):$r.get(n)??n.replace(Ym,e=>$r.get(e))}function sc(n){if(ki==="zh-CN")return;const e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=et(t.nodeValue)}for(const t of["aria-label","alt"])for(const i of n.querySelectorAll("["+t+"]"))i.setAttribute(t,et(i.getAttribute(t)))}const oc="180",Dd=0,Lu=1,Id=2,Qu=1,Ud=2,Ri=3,tr=0,Zt=1,Kt=2,Ni=0,Jr=1,nr=2,Du=3,Iu=4,eh=5,vr=100,Nd=101,Fd=102,zd=103,Od=104,Bd=200,th=201,kd=202,Vd=203,cl=204,Fo=205,Hd=206,Gd=207,Wd=208,Xd=209,qd=210,Yd=211,jd=212,Zd=213,Jd=214,ul=0,zo=1,hl=2,Sr=3,fl=4,dl=5,pl=6,ml=7,nh=0,Kd=1,$d=2,Qi=0,Qd=1,ep=2,tp=3,np=4,ip=5,rp=6,sp=7,ih=300,Qr=301,es=302,gl=303,vl=304,na=306,ir=1e3,xr=1001,Oo=1002,Bn=1003,op=1004,So=1005,In=1006,el=1007,$i=1008,vi=1009,rh=1010,sh=1011,zs=1012,ac=1013,br=1014,di=1015,as=1016,lc=1017,cc=1018,Os=1020,oh=35902,ah=35899,lh=1021,ch=1022,qn=1023,Bs=1026,ks=1027,ia=1028,uc=1029,uh=1030,hc=1031,fc=1033,wo=33776,To=33777,Ao=33778,Ro=33779,xl=35840,_l=35841,yl=35842,Ml=35843,Sl=36196,bl=37492,El=37496,wl=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Ll=37814,Dl=37815,Il=37816,Ul=37817,Nl=37818,Fl=37819,zl=37820,Ol=37821,Bl=36492,kl=36494,Vl=36495,Hl=36283,Gl=36284,Wl=36285,Xl=36286,ap=3200,lp=3201,hh=0,cp=1,Zi="",En="srgb",ts="srgb-linear",Bo="linear",Nt="srgb",Wr=7680,Uu=519,up=512,hp=513,fp=514,fh=515,dp=516,pp=517,mp=518,gp=519,ql=35044,Er=35048,Nu="300 es",pi=2e3,ko=2001;class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uf=1234567;const Co=Math.PI/180,Vo=180/Math.PI;function Fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function dh(n,e){return(n%e+e)%e}function jm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Zm(n,e,t){return n!==e?(t-n)/(e-n):0}function Po(n,e,t){return(1-t)*n+t*e}function Jm(n,e,t,i){return Po(n,e,1-Math.exp(-t*i))}function Km(n,e=1){return e-Math.abs(dh(n,e*2)-e)}function $m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t0(n,e){return n+Math.random()*(e-n)}function n0(n){return n*(.5-Math.random())}function i0(n){n!==void 0&&(uf=n);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r0(n){return n*Co}function s0(n){return n*Vo}function o0(n){return(n&n-1)===0&&n!==0}function a0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function c0(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),h=s((i-e)/2),x=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function hi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ee={DEG2RAD:Co,RAD2DEG:Vo,generateUUID:Fi,clamp:yt,euclideanModulo:dh,mapLinear:jm,inverseLerp:Zm,lerp:Po,damp:Jm,pingpong:Km,smoothstep:$m,smootherstep:Qm,randInt:e0,randFloat:t0,randFloatSpread:n0,seededRandom:i0,degToRad:r0,radToDeg:s0,isPowerOfTwo:o0,ceilPowerOfTwo:a0,floorPowerOfTwo:l0,setQuaternionFromProperEuler:c0,normalize:Ft,denormalize:hi};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],h=s[o+1],x=s[o+2],M=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=x,e[t+3]=M;return}if(f!==M||l!==d||c!==h||u!==x){let g=1-a;const p=l*d+c*h+u*x+f*M,_=p>=0?1:-1,m=1-p*p;if(m>Number.EPSILON){const S=Math.sqrt(m),E=Math.atan2(S,p*_);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}const v=a*_;if(l=l*g+d*v,c=c*g+h*v,u=u*g+x*v,f=f*g+M*v,g===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*h-c*d,e[t+1]=l*x+u*d+c*f-a*h,e[t+2]=c*x+u*h+a*d-l*f,e[t+3]=u*x-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),h=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*x,this._y=c*h*f-d*u*x,this._z=c*u*x+d*h*f,this._w=c*u*f-d*h*x;break;case"YXZ":this._x=d*u*f+c*h*x,this._y=c*h*f-d*u*x,this._z=c*u*x-d*h*f,this._w=c*u*f+d*h*x;break;case"ZXY":this._x=d*u*f-c*h*x,this._y=c*h*f+d*u*x,this._z=c*u*x+d*h*f,this._w=c*u*f-d*h*x;break;case"ZYX":this._x=d*u*f-c*h*x,this._y=c*h*f+d*u*x,this._z=c*u*x-d*h*f,this._w=c*u*f+d*h*x;break;case"YZX":this._x=d*u*f+c*h*x,this._y=c*h*f+d*u*x,this._z=c*u*x-d*h*f,this._w=c*u*f-d*h*x;break;case"XZY":this._x=d*u*f-c*h*x,this._y=c*h*f-d*u*x,this._z=c*u*x+d*h*f,this._w=c*u*f+d*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oc=new z,hf=new Fn;class vt{constructor(e,t,i,r,s,o,a,l,c){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],x=i[8],M=r[0],g=r[3],p=r[6],_=r[1],m=r[4],v=r[7],S=r[2],E=r[5],w=r[8];return s[0]=o*M+a*_+l*S,s[3]=o*g+a*m+l*E,s[6]=o*p+a*v+l*w,s[1]=c*M+u*_+f*S,s[4]=c*g+u*m+f*E,s[7]=c*p+u*v+f*w,s[2]=d*M+h*_+x*S,s[5]=d*g+h*m+x*E,s[8]=d*p+h*v+x*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,x=t*f+i*d+r*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=d*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=h*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bc=new vt;function vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){const n=Ho("canvas");return n.style.display="block",n}const ff={};function Go(n){n in ff||(ff[n]=!0,console.warn(n))}function u0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const df=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){const n={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Nt&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(r.r=Is(r.r),r.g=Is(r.g),r.b=Is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?Bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ts]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}const At=h0();function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fs;class _p{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=Ho("canvas")),fs.width=e.width,fs.height=e.height;const r=fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ho("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let f0=0;class dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(kc(r[o].image)):s.push(kc(r[o]))}else s=kc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_p.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let d0=0;const Vc=new z;class cn extends ls{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=xr,r=xr,s=In,o=$i,a=qn,l=vi,c=cn.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Fi(),this.name="",this.source=new dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ih;cn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,i=0,r=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],x=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(c+1)/2,v=(h+1)/2,S=(p+1)/2,E=(u+d)/4,w=(f+M)/4,R=(x+g)/4;return m>v&&m>S?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=E/i,s=w/i):v>S?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=R/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=w/s,r=R/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(f-M)/_,this.z=(d-u)/_,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yp extends ls{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new cn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new dc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends yp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ph extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mp extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),_a.subVectors(this.max,ao),ds.subVectors(e.a,ao),ps.subVectors(e.b,ao),ms.subVectors(e.c,ao),ur.subVectors(ps,ds),hr.subVectors(ms,ps),Nr.subVectors(ds,ms);let t=[0,-ur.z,ur.y,0,-hr.z,hr.y,0,-Nr.z,Nr.y,ur.z,0,-ur.x,hr.z,0,-hr.x,Nr.z,0,-Nr.x,-ur.y,ur.x,0,-hr.y,hr.x,0,-Nr.y,Nr.x,0];return!Hc(t,ds,ps,ms,_a)||(t=[1,0,0,0,1,0,0,0,1],!Hc(t,ds,ps,ms,_a))?!1:(ya.crossVectors(ur,hr),t=[ya.x,ya.y,ya.z],Hc(t,ds,ps,ms,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wi=[new z,new z,new z,new z,new z,new z,new z,new z],oi=new z,xa=new Rr,ds=new z,ps=new z,ms=new z,ur=new z,hr=new z,Nr=new z,ao=new z,_a=new z,ya=new z,Fr=new z;function Hc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Fr.fromArray(n,s);const a=r.x*Math.abs(Fr.x)+r.y*Math.abs(Fr.y)+r.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),u=i.dot(Fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const p0=new Rr,lo=new z,Gc=new z;class Cr{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):p0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);const t=lo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Gc)),this.expandByPoint(lo.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Xi=new z,Wc=new z,Ma=new z,fr=new z,Xc=new z,Sa=new z,qc=new z;class pc{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(Wc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=fr.dot(this.direction),l=-fr.dot(Ma),c=fr.lengthSq(),u=Math.abs(1-o*o);let f,d,h,x;if(u>0)if(f=o*l-a,d=o*a-l,x=s*u,f>=0)if(d>=-x)if(d<=x){const M=1/u;f*=M,d*=M,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Wc).addScaledVector(Ma,d),h}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);const i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,r,s){Xc.subVectors(t,e),Sa.subVectors(i,e),qc.crossVectors(Xc,Sa);let o=this.direction.dot(qc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fr.subVectors(this.origin,e);const l=a*this.direction.dot(Sa.crossVectors(fr,Sa));if(l<0)return null;const c=a*this.direction.dot(Xc.cross(fr));if(c<0||l+c>o)return null;const u=-a*fr.dot(qc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,r,s,o,a,l,c,u,f,d,h,x,M,g){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,h,x,M,g)}set(e,t,i,r,s,o,a,l,c,u,f,d,h,x,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/gs.setFromMatrixColumn(e,0).length(),s=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,x=a*u,M=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+x*c,t[5]=d-M*c,t[9]=-a*l,t[2]=M-d*c,t[6]=x+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,x=c*u,M=c*f;t[0]=d+M*a,t[4]=x*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-x,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,x=c*u,M=c*f;t[0]=d-M*a,t[4]=-o*f,t[8]=x+h*a,t[1]=h+x*a,t[5]=o*u,t[9]=M-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,x=a*u,M=a*f;t[0]=l*u,t[4]=x*c-h,t[8]=d*c+M,t[1]=l*f,t[5]=M*c+d,t[9]=h*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=M-d*f,t[8]=x*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+x,t[10]=d-M*f}else if(e.order==="XZY"){const d=o*l,h=o*c,x=a*l,M=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+M,t[5]=o*u,t[9]=h*f-x,t[2]=x*f-h,t[6]=a*u,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,i){const r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),dr.crossVectors(i,kn),dr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),dr.crossVectors(i,kn)),dr.normalize(),ba.crossVectors(kn,dr),r[0]=dr.x,r[4]=ba.x,r[8]=kn.x,r[1]=dr.y,r[5]=ba.y,r[9]=kn.y,r[2]=dr.z,r[6]=ba.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],x=i[2],M=i[6],g=i[10],p=i[14],_=i[3],m=i[7],v=i[11],S=i[15],E=r[0],w=r[4],R=r[8],y=r[12],b=r[1],T=r[5],C=r[9],D=r[13],O=r[2],L=r[6],F=r[10],X=r[14],B=r[3],$=r[7],oe=r[11],G=r[15];return s[0]=o*E+a*b+l*O+c*B,s[4]=o*w+a*T+l*L+c*$,s[8]=o*R+a*C+l*F+c*oe,s[12]=o*y+a*D+l*X+c*G,s[1]=u*E+f*b+d*O+h*B,s[5]=u*w+f*T+d*L+h*$,s[9]=u*R+f*C+d*F+h*oe,s[13]=u*y+f*D+d*X+h*G,s[2]=x*E+M*b+g*O+p*B,s[6]=x*w+M*T+g*L+p*$,s[10]=x*R+M*C+g*F+p*oe,s[14]=x*y+M*D+g*X+p*G,s[3]=_*E+m*b+v*O+S*B,s[7]=_*w+m*T+v*L+S*$,s[11]=_*R+m*C+v*F+S*oe,s[15]=_*y+m*D+v*X+S*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],x=e[3],M=e[7],g=e[11],p=e[15];return x*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*h-i*l*h)+M*(+t*l*h-t*c*d+s*o*d-r*o*h+r*c*u-s*l*u)+g*(+t*c*f-t*a*h-s*o*f+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],x=e[12],M=e[13],g=e[14],p=e[15],_=f*g*c-M*d*c+M*l*h-a*g*h-f*l*p+a*d*p,m=x*d*c-u*g*c-x*l*h+o*g*h+u*l*p-o*d*p,v=u*M*c-x*f*c+x*a*h-o*M*h-u*a*p+o*f*p,S=x*f*l-u*M*l-x*a*d+o*M*d+u*a*g-o*f*g,E=t*_+i*m+r*v+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=_*w,e[1]=(M*d*s-f*g*s-M*r*h+i*g*h+f*r*p-i*d*p)*w,e[2]=(a*g*s-M*l*s+M*r*c-i*g*c-a*r*p+i*l*p)*w,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*h-i*l*h)*w,e[4]=m*w,e[5]=(u*g*s-x*d*s+x*r*h-t*g*h-u*r*p+t*d*p)*w,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*p-t*l*p)*w,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*h+t*l*h)*w,e[8]=v*w,e[9]=(x*f*s-u*M*s-x*i*h+t*M*h+u*i*p-t*f*p)*w,e[10]=(o*M*s-x*a*s+x*i*c-t*M*c-o*i*p+t*a*p)*w,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*h-t*a*h)*w,e[12]=S*w,e[13]=(u*M*r-x*f*r+x*i*d-t*M*d-u*i*g+t*f*g)*w,e[14]=(x*a*r-o*M*r-x*i*l+t*M*l+o*i*g-t*a*g)*w,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,x=s*f,M=o*u,g=o*f,p=a*f,_=l*c,m=l*u,v=l*f,S=i.x,E=i.y,w=i.z;return r[0]=(1-(M+p))*S,r[1]=(h+v)*S,r[2]=(x-m)*S,r[3]=0,r[4]=(h-v)*E,r[5]=(1-(d+p))*E,r[6]=(g+_)*E,r[7]=0,r[8]=(x+m)*w,r[9]=(g-_)*w,r[10]=(1-(d+M))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=gs.set(r[0],r[1],r[2]).length();const o=gs.set(r[4],r[5],r[6]).length(),a=gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ai.copy(this);const c=1/s,u=1/o,f=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,t.setFromRotationMatrix(ai),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=pi,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r);let x,M;if(l)x=s/(o-s),M=o*s/(o-s);else if(a===pi)x=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ko)x=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=pi,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r);let x,M;if(l)x=1/(o-s),M=o/(o-s);else if(a===pi)x=-2/(o-s),M=-(o+s)/(o-s);else if(a===ko)x=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const gs=new z,ai=new It,m0=new z(0,0,0),g0=new z(1,1,1),dr=new z,ba=new z,kn=new z,mf=new It,gf=new Fn;class _n{constructor(e=0,t=0,i=0,r=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let v0=0;const vf=new z,vs=new Fn,qi=new It,Ea=new z,co=new z,x0=new z,_0=new Fn,xf=new z(1,0,0),_f=new z(0,1,0),yf=new z(0,0,1),Mf={type:"added"},y0={type:"removed"},xs={type:"childadded",child:null},Yc={type:"childremoved",child:null};class Vt extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new z,t=new _n,i=new Fn,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new vt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ea.copy(e):Ea.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(co,Ea,this.up):qi.lookAt(Ea,co,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),vs.setFromRotationMatrix(qi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,x0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Vt.DEFAULT_UP=new z(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new z,Yi=new z,jc=new z,ji=new z,_s=new z,ys=new z,Sf=new z,Zc=new z,Jc=new z,Kc=new z,$c=new qt,Qc=new qt,eu=new qt;class Xn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),li.subVectors(e,t),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){li.subVectors(r,t),Yi.subVectors(i,t),jc.subVectors(e,t);const o=li.dot(li),a=li.dot(Yi),l=li.dot(jc),c=Yi.dot(Yi),u=Yi.dot(jc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-h-x,x,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return $c.setScalar(0),Qc.setScalar(0),eu.setScalar(0),$c.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,i),eu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($c,s.x),o.addScaledVector(Qc,s.y),o.addScaledVector(eu,s.z),o}static isFrontFacing(e,t,i,r){return li.subVectors(i,t),Yi.subVectors(e,t),li.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),li.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Xn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;_s.subVectors(r,i),ys.subVectors(s,i),Zc.subVectors(e,i);const l=_s.dot(Zc),c=ys.dot(Zc);if(l<=0&&c<=0)return t.copy(i);Jc.subVectors(e,r);const u=_s.dot(Jc),f=ys.dot(Jc);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(_s,o);Kc.subVectors(e,s);const h=_s.dot(Kc),x=ys.dot(Kc);if(x>=0&&h<=x)return t.copy(s);const M=h*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(ys,a);const g=u*x-h*f;if(g<=0&&f-u>=0&&h-x>=0)return Sf.subVectors(s,r),a=(f-u)/(f-u+(h-x)),t.copy(r).addScaledVector(Sf,a);const p=1/(g+M+d);return o=M*p,a=d*p,t.copy(i).addScaledVector(_s,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},wa={h:0,s:0,l:0};function tu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=dh(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=tu(o,s,e+1/3),this.g=tu(o,s,e),this.b=tu(o,s,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=En){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const i=Sp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return At.workingToColorSpace(bn.copy(this),e),Math.round(yt(bn.r*255,0,255))*65536+Math.round(yt(bn.g*255,0,255))*256+Math.round(yt(bn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(bn.copy(this),t);const i=bn.r,r=bn.g,s=bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=En){At.workingToColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,r=bn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(wa);const i=Po(pr.h,wa.h,t),r=Po(pr.s,wa.s,t),s=Po(pr.l,wa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new tt;tt.NAMES=Sp;let M0=0;class or extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Jr,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=Fo,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cl&&(i.blendSrc=this.blendSrc),this.blendDst!==Fo&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lt extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ji=S0();function S0(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function b0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=yt(n,-65504,65504),Ji.floatView[0]=n;const e=Ji.uint32View[0],t=e>>23&511;return Ji.baseTable[t]+((e&8388607)>>Ji.shiftTable[t])}function E0(n){const e=n>>10;return Ji.uint32View[0]=Ji.mantissaTable[Ji.offsetTable[e]+(n&1023)]+Ji.exponentTable[e],Ji.floatView[0]}class bp{static toHalfFloat(e){return b0(e)}static fromHalfFloat(e){return E0(e)}}const sn=new z,Ta=new Ce;let w0=0;class xn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ql,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ql&&(e.usage=this.usage),e}}class gh extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vh extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let T0=0;const Jn=new It,nu=new Vt,Ms=new z,Vn=new Rr,uo=new Rr,mn=new z;class Ct extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?vh:gh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new vt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Vn.min,uo.min),Vn.expandByPoint(mn),mn.addVectors(Vn.max,uo.max),Vn.expandByPoint(mn)):(Vn.expandByPoint(uo.min),Vn.expandByPoint(uo.max))}Vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(e,c),mn.add(Ms)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new z,l[R]=new z;const c=new z,u=new z,f=new z,d=new Ce,h=new Ce,x=new Ce,M=new z,g=new z;function p(R,y,b){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,y),x.fromBufferAttribute(s,b),u.sub(c),f.sub(c),h.sub(d),x.sub(d);const T=1/(h.x*x.y-x.x*h.y);isFinite(T)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-h.y).multiplyScalar(T),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-x.x).multiplyScalar(T),a[R].add(M),a[y].add(M),a[b].add(M),l[R].add(g),l[y].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,y=_.length;R<y;++R){const b=_[R],T=b.start,C=b.count;for(let D=T,O=T+C;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const m=new z,v=new z,S=new z,E=new z;function w(R){S.fromBufferAttribute(r,R),E.copy(S);const y=a[R];m.copy(y),m.sub(S.multiplyScalar(S.dot(y))).normalize(),v.crossVectors(E,y);const T=v.dot(l[R])<0?-1:1;o.setXYZW(R,m.x,m.y,m.z,T)}for(let R=0,y=_.length;R<y;++R){const b=_[R],T=b.start,C=b.count;for(let D=T,O=T+C;D<O;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){const x=e.getX(d+0),M=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,x=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?h=l[M]*a.data.stride+a.offset:h=l[M]*u;for(let p=0;p<u;p++)d[x++]=c[h++]}return new xn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new It,zr=new pc,Aa=new Cr,Ef=new z,Ra=new z,Ca=new z,Pa=new z,iu=new z,La=new z,wf=new z,Da=new z;class St extends Vt{constructor(e=new Ct,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(iu.fromBufferAttribute(f,e),o?La.addScaledVector(iu,u):La.addScaledVector(iu.sub(t),u))}t.add(La)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),zr.copy(e.ray).recast(e.near),!(Aa.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Aa,Ef)===null||zr.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(bf.copy(s).invert(),zr.copy(e.ray).applyMatrix4(bf),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){const g=d[x],p=o[g.materialIndex],_=Math.max(g.start,h.start),m=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let v=_,S=m;v<S;v+=3){const E=a.getX(v),w=a.getX(v+1),R=a.getX(v+2);r=Ia(this,p,e,i,c,u,f,E,w,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,h.start),M=Math.min(a.count,h.start+h.count);for(let g=x,p=M;g<p;g+=3){const _=a.getX(g),m=a.getX(g+1),v=a.getX(g+2);r=Ia(this,o,e,i,c,u,f,_,m,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){const g=d[x],p=o[g.materialIndex],_=Math.max(g.start,h.start),m=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let v=_,S=m;v<S;v+=3){const E=v,w=v+1,R=v+2;r=Ia(this,p,e,i,c,u,f,E,w,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let g=x,p=M;g<p;g+=3){const _=g,m=g+1,v=g+2;r=Ia(this,o,e,i,c,u,f,_,m,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function A0(n,e,t,i,r,s,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===tr,a),l===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:n}}function Ia(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ra),n.getVertexPosition(l,Ca),n.getVertexPosition(c,Pa);const u=A0(n,e,t,i,Ra,Ca,Pa,wf);if(u){const f=new z;Xn.getBarycoord(wf,Ra,Ca,Pa,f),r&&(u.uv=Xn.getInterpolatedAttribute(r,a,l,c,f,new Ce)),s&&(u.uv1=Xn.getInterpolatedAttribute(s,a,l,c,f,new Ce)),o&&(u.normal=Xn.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new z,materialIndex:0};Xn.getNormal(Ra,Ca,Pa,d.normal),u.face=d,u.barycoord=f}return u}class Vi extends Ct{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function x(M,g,p,_,m,v,S,E,w,R,y){const b=v/w,T=S/R,C=v/2,D=S/2,O=E/2,L=w+1,F=R+1;let X=0,B=0;const $=new z;for(let oe=0;oe<F;oe++){const G=oe*T-D;for(let I=0;I<L;I++){const K=I*b-C;$[M]=K*_,$[g]=G*m,$[p]=O,c.push($.x,$.y,$.z),$[M]=0,$[g]=0,$[p]=E>0?1:-1,u.push($.x,$.y,$.z),f.push(I/w),f.push(1-oe/R),X+=1}}for(let oe=0;oe<R;oe++)for(let G=0;G<w;G++){const I=d+G+L*oe,K=d+G+L*(oe+1),he=d+(G+1)+L*(oe+1),ue=d+(G+1)+L*oe;l.push(I,K,ue),l.push(K,he,ue),B+=6}a.addGroup(h,B,y),h+=B,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const i=Vs(n[t]);for(const r in i)e[r]=i[r]}return e}function R0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ep(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const wp={clone:Vs,merge:Ln};var C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class xh extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mr=new z,Tf=new Ce,Af=new Ce;class Wn extends xh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ss=-90,bs=1;class Tp extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wn(Ss,bs,e,t);r.layers=this.layers,this.add(r);const s=new Wn(Ss,bs,e,t);s.layers=this.layers,this.add(s);const o=new Wn(Ss,bs,e,t);o.layers=this.layers,this.add(o);const a=new Wn(Ss,bs,e,t);a.layers=this.layers,this.add(a);const l=new Wn(Ss,bs,e,t);l.layers=this.layers,this.add(l);const c=new Wn(Ss,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class _h extends cn{constructor(e=[],t=Qr,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ap extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _h(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Ni});s.uniforms.tEquirect.value=t;const o=new St(r,s),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=In),new Tp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Ot extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L0={type:"move"};class tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,x=.005;c.inputState.pinching&&d>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Rp extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new z;class Wo{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mc extends or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const ho=new z,ws=new z,Ts=new z,As=new Ce,fo=new Ce,Pp=new It,Ua=new z,po=new z,Na=new z,Rf=new Ce,ru=new Ce,Cf=new Ce;class yh extends Vt{constructor(e=new mc){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cp(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Wo(i,3,0,!1)),Es.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=Es,this.material=e,this.center=new Ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),Pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Fa(Ua.set(-.5,-.5,0),Ts,o,ws,r,s),Fa(po.set(.5,-.5,0),Ts,o,ws,r,s),Fa(Na.set(.5,.5,0),Ts,o,ws,r,s),Rf.set(0,0),ru.set(1,0),Cf.set(1,1);let a=e.ray.intersectTriangle(Ua,po,Na,!1,ho);if(a===null&&(Fa(po.set(-.5,.5,0),Ts,o,ws,r,s),ru.set(0,1),a=e.ray.intersectTriangle(Ua,Na,po,!1,ho),a===null))return;const l=e.ray.origin.distanceTo(ho);l<e.near||l>e.far||t.push({distance:l,point:ho.clone(),uv:Xn.getInterpolation(ho,Ua,po,Na,Rf,ru,Cf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Fa(n,e,t,i,r,s){As.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(fo.x=s*As.x-r*As.y,fo.y=r*As.x+s*As.y):fo.copy(As),n.copy(e),n.x+=fo.x,n.y+=fo.y,n.applyMatrix4(Pp)}class ra extends cn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Bn,u=Bn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yl extends xn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new It,Pf=new It,za=[],Lf=new Rr,D0=new It,mo=new St,go=new Cr;class rr extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,D0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),Lf.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Lf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),go.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),e.ray.intersectsSphere(go)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rs),Pf.multiplyMatrices(i,Rs),mo.matrixWorld=Pf,mo.raycast(e,za);for(let o=0,a=za.length;o<a;o++){const l=za[o];l.instanceId=s,l.object=this,t.push(l)}za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(r*this.count),r,this.count,ia,di));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const su=new z,I0=new z,U0=new vt;class gr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=su.subVectors(i,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||U0.getNormalMatrix(e),r=this.coplanarPoint(su).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Or=new Cr,N0=new Ce(.5,.5),Oa=new z;class gc{constructor(e=new gr,t=new gr,i=new gr,r=new gr,s=new gr,o=new gr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],x=s[8],M=s[9],g=s[10],p=s[11],_=s[12],m=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,h-u,p-x,S-_).normalize(),r[1].setComponents(c+o,h+u,p+x,S+_).normalize(),r[2].setComponents(c+a,h+f,p+M,S+m).normalize(),r[3].setComponents(c-a,h-f,p-M,S-m).normalize(),i)r[4].setComponents(l,d,g,v).normalize(),r[5].setComponents(c-l,h-d,p-g,S-v).normalize();else if(r[4].setComponents(c-l,h-d,p-g,S-v).normalize(),t===pi)r[5].setComponents(c+l,h+d,p+g,S+v).normalize();else if(t===ko)r[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);const t=N0.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Oa.x=r.normal.x>0?e.max.x:e.min.x,Oa.y=r.normal.y>0?e.max.y:e.min.y,Oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cs extends or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jl=new z,Zl=new z,Df=new It,vo=new pc,Ba=new Cr,ou=new z,If=new z;class vc extends Vt{constructor(e=new Ct,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)jl.fromBufferAttribute(t,r-1),Zl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=jl.distanceTo(Zl);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),Ba.radius+=s,e.ray.intersectsSphere(Ba)===!1)return;Df.copy(r).invert(),vo.copy(e.ray).applyMatrix4(Df);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let M=h,g=x-1;M<g;M+=c){const p=u.getX(M),_=u.getX(M+1),m=ka(this,e,vo,l,p,_,M);m&&t.push(m)}if(this.isLineLoop){const M=u.getX(x-1),g=u.getX(h),p=ka(this,e,vo,l,M,g,x-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let M=h,g=x-1;M<g;M+=c){const p=ka(this,e,vo,l,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=ka(this,e,vo,l,x-1,h,x-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ka(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(jl.fromBufferAttribute(a,r),Zl.fromBufferAttribute(a,s),t.distanceSqToSegment(jl,Zl,ou,If)>i)return;ou.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ou);if(!(c<e.near||c>e.far))return{distance:c,point:If.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Uf=new z,Nf=new z;class xc extends vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Uf.fromBufferAttribute(t,r),Nf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Uf.distanceTo(Nf);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hs extends or{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ff=new It,Fu=new pc,Va=new Cr,Ha=new z;class Xo extends Vt{constructor(e=new Ct,t=new Hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),Va.radius+=s,e.ray.intersectsSphere(Va)===!1)return;Ff.copy(r).invert(),Fu.copy(e.ray).applyMatrix4(Ff);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let x=d,M=h;x<M;x++){const g=c.getX(x);Ha.fromBufferAttribute(f,g),zf(Ha,g,l,r,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let x=d,M=h;x<M;x++)Ha.fromBufferAttribute(f,x),zf(Ha,x,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zf(n,e,t,i,r,s,o){const a=Fu.distanceSqToPoint(n);if(a<t){const l=new z;Fu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Lp extends cn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mh extends cn{constructor(e,t,i=br,r,s,o,a=Bn,l=Bn,c,u=Bs,f=1){if(u!==Bs&&u!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sh extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sa extends Ct{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new z,u=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tn extends Ct{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],h=[];let x=0;const M=[],g=i/2;let p=0;_(),o===!1&&(e>0&&m(!0),t>0&&m(!1)),this.setIndex(u),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(h,2));function _(){const v=new z,S=new z;let E=0;const w=(t-e)/i;for(let R=0;R<=s;R++){const y=[],b=R/s,T=b*(t-e)+e;for(let C=0;C<=r;C++){const D=C/r,O=D*l+a,L=Math.sin(O),F=Math.cos(O);S.x=T*L,S.y=-b*i+g,S.z=T*F,f.push(S.x,S.y,S.z),v.set(L,w,F).normalize(),d.push(v.x,v.y,v.z),h.push(D,1-b),y.push(x++)}M.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const b=M[y][R],T=M[y+1][R],C=M[y+1][R+1],D=M[y][R+1];(e>0||y!==0)&&(u.push(b,T,D),E+=3),(t>0||y!==s-1)&&(u.push(T,C,D),E+=3)}c.addGroup(p,E,0),p+=E}function m(v){const S=x,E=new Ce,w=new z;let R=0;const y=v===!0?e:t,b=v===!0?1:-1;for(let C=1;C<=r;C++)f.push(0,g*b,0),d.push(0,b,0),h.push(.5,.5),x++;const T=x;for(let C=0;C<=r;C++){const O=C/r*l+a,L=Math.cos(O),F=Math.sin(O);w.x=y*F,w.y=g*b,w.z=y*L,f.push(w.x,w.y,w.z),d.push(0,b,0),E.x=L*.5+.5,E.y=F*.5*b+.5,h.push(E.x,E.y),x++}for(let C=0;C<r;C++){const D=S+C,O=T+C;v===!0?u.push(O,O+1,D):u.push(O+1,O,D),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _c extends tn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new _c(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends Ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const m=new z,v=new z,S=new z;for(let E=0;E<t.length;E+=3)h(t[E+0],m),h(t[E+1],v),h(t[E+2],S),l(m,v,S,_)}function l(_,m,v,S){const E=S+1,w=[];for(let R=0;R<=E;R++){w[R]=[];const y=_.clone().lerp(v,R/E),b=m.clone().lerp(v,R/E),T=E-R;for(let C=0;C<=T;C++)C===0&&R===E?w[R][C]=y:w[R][C]=y.clone().lerp(b,C/T)}for(let R=0;R<E;R++)for(let y=0;y<2*(E-R)-1;y++){const b=Math.floor(y/2);y%2===0?(d(w[R][b+1]),d(w[R+1][b]),d(w[R][b])):(d(w[R][b+1]),d(w[R+1][b+1]),d(w[R+1][b]))}}function c(_){const m=new z;for(let v=0;v<s.length;v+=3)m.x=s[v+0],m.y=s[v+1],m.z=s[v+2],m.normalize().multiplyScalar(_),s[v+0]=m.x,s[v+1]=m.y,s[v+2]=m.z}function u(){const _=new z;for(let m=0;m<s.length;m+=3){_.x=s[m+0],_.y=s[m+1],_.z=s[m+2];const v=g(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;o.push(v,1-S)}x(),f()}function f(){for(let _=0;_<o.length;_+=6){const m=o[_+0],v=o[_+2],S=o[_+4],E=Math.max(m,v,S),w=Math.min(m,v,S);E>.9&&w<.1&&(m<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function h(_,m){const v=_*3;m.x=e[v+0],m.y=e[v+1],m.z=e[v+2]}function x(){const _=new z,m=new z,v=new z,S=new z,E=new Ce,w=new Ce,R=new Ce;for(let y=0,b=0;y<s.length;y+=9,b+=6){_.set(s[y+0],s[y+1],s[y+2]),m.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),E.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),S.copy(_).add(m).add(v).divideScalar(3);const T=g(S);M(E,b+0,_,T),M(w,b+2,m,T),M(R,b+4,v,T)}}function M(_,m,v,S){S<0&&_.x===1&&(o[m]=_.x-1),v.x===0&&v.z===0&&(o[m]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.vertices,e.indices,e.radius,e.details)}}class Mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],d=i[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new It;for(let h=0;h<=e;h++){const x=h/e;r[h]=this.getTangentAt(x,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(yt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,x))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(yt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],h*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class yc extends Mi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Dp extends yc{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Ga=new z,au=new bh,lu=new bh,cu=new bh;class Gs extends Mi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ga.subVectors(r[0],r[1]).add(r[0]),c=Ga);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(f),h),M=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),au.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,M,g),lu.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,M,g),cu.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,M,g)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),lu.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),cu.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(au.calc(l),lu.calc(l),cu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Of(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function F0(n,e){const t=1-n;return t*t*e}function z0(n,e){return 2*(1-n)*n*e}function O0(n,e){return n*n*e}function Lo(n,e,t,i){return F0(n,e)+z0(n,t)+O0(n,i)}function B0(n,e){const t=1-n;return t*t*t*e}function k0(n,e){const t=1-n;return 3*t*t*n*e}function V0(n,e){return 3*(1-n)*n*n*e}function H0(n,e){return n*n*n*e}function Do(n,e,t,i,r){return B0(n,e)+k0(n,t)+V0(n,i)+H0(n,r)}class Eh extends Mi{constructor(e=new Ce,t=new Ce,i=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ce){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Do(e,r.x,s.x,o.x,a.x),Do(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ip extends Mi{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Do(e,r.x,s.x,o.x,a.x),Do(e,r.y,s.y,o.y,a.y),Do(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wh extends Mi{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Up extends Mi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Th extends Mi{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Lo(e,r.x,s.x,o.x),Lo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ah extends Mi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Lo(e,r.x,s.x,o.x),Lo(e,r.y,s.y,o.y),Lo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Of(a,l.x,c.x,u.x,f.x),Of(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}}var zu=Object.freeze({__proto__:null,ArcCurve:Dp,CatmullRomCurve3:Gs,CubicBezierCurve:Eh,CubicBezierCurve3:Ip,EllipseCurve:yc,LineCurve:wh,LineCurve3:Up,QuadraticBezierCurve:Th,QuadraticBezierCurve3:Ah,SplineCurve:Rh});class Np extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new zu[r.type]().fromJSON(r))}return this}}class Ou extends Np{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new wh(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Th(this.currentPoint.clone(),new Ce(e,t),new Ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Eh(this.currentPoint.clone(),new Ce(e,t),new Ce(i,r),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Rh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new yc(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ch extends Ou{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ou().fromJSON(r))}return this}}function G0(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Fp(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=j0(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){const h=n[d],x=n[d+1];h<a&&(a=h),x<l&&(l=x),h>u&&(u=h),x>f&&(f=x)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return qo(s,o,t,a,l,c,0),o}function Fp(n,e,t,i,r){let s;if(r===sg(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Bf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Bf(o/i|0,n[o],n[o+1],s);return s&&Ws(s,s.next)&&(jo(s),s=s.next),s}function ns(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ws(t,t.next)||Yt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qo(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Q0(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?X0(n,i,r,s):W0(n)){e.push(l.i,n.i,c.i),jo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=q0(ns(n),e),qo(n,e,t,i,r,s,2)):o===2&&Y0(n,e,t,i,r,s):qo(ns(n),e,t,i,r,s,1);break}}}function W0(n){const e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c);let x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=h&&bo(r,a,s,l,o,c,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function X0(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Yt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),x=Math.min(u,f,d),M=Math.max(a,l,c),g=Math.max(u,f,d),p=Bu(h,x,e,t,i),_=Bu(M,g,e,t,i);let m=n.prevZ,v=n.nextZ;for(;m&&m.z>=p&&v&&v.z<=_;){if(m.x>=h&&m.x<=M&&m.y>=x&&m.y<=g&&m!==r&&m!==o&&bo(a,u,l,f,c,d,m.x,m.y)&&Yt(m.prev,m,m.next)>=0||(m=m.prevZ,v.x>=h&&v.x<=M&&v.y>=x&&v.y<=g&&v!==r&&v!==o&&bo(a,u,l,f,c,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;m&&m.z>=p;){if(m.x>=h&&m.x<=M&&m.y>=x&&m.y<=g&&m!==r&&m!==o&&bo(a,u,l,f,c,d,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;v&&v.z<=_;){if(v.x>=h&&v.x<=M&&v.y>=x&&v.y<=g&&v!==r&&v!==o&&bo(a,u,l,f,c,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function q0(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ws(i,r)&&Op(i,t,t.next,r)&&Yo(i,r)&&Yo(r,i)&&(e.push(i.i,t.i,r.i),jo(t),jo(t.next),t=n=r),t=t.next}while(t!==n);return ns(t)}function Y0(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let l=Bp(o,a);o=ns(o,o.next),l=ns(l,l.next),qo(o,e,t,i,r,s,0),qo(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function j0(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Fp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(tg(c))}r.sort(Z0);for(let s=0;s<r.length;s++)t=J0(r[s],t);return t}function Z0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function J0(n,e){const t=K0(n,e);if(!t)return e;const i=Bp(t,n);return ns(i,i.next),ns(t,t.next)}function K0(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Ws(n,t))return t;do{if(Ws(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&zp(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Yo(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&$0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function $0(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function Q0(n,e,t,i){let r=n;do r.z===0&&(r.z=Bu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,eg(r)}function eg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Bu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function tg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zp(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function bo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&zp(n,e,t,i,r,s,o,a)}function ng(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ig(n,e)&&(Yo(n,e)&&Yo(e,n)&&rg(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Ws(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ws(n,e){return n.x===e.x&&n.y===e.y}function Op(n,e,t,i){const r=Xa(Yt(n,e,t)),s=Xa(Yt(n,e,i)),o=Xa(Yt(t,i,n)),a=Xa(Yt(t,i,e));return!!(r!==s&&o!==a||r===0&&Wa(n,t,e)||s===0&&Wa(n,i,e)||o===0&&Wa(t,n,i)||a===0&&Wa(t,e,i))}function Wa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xa(n){return n>0?1:n<0?-1:0}function ig(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Op(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Yo(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function rg(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Bp(n,e){const t=ku(n.i,n.x,n.y),i=ku(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Bf(n,e,t,i){const r=ku(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function jo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class og{static triangulate(e,t,i=2){return G0(e,t,i)}}class Us{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Us.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];kf(e),Vf(i,e);let o=e.length;t.forEach(kf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Vf(i,t[l]);const a=og.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function kf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class is extends oa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new is(e.radius,e.detail)}}class aa extends Ct{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=yt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,f=new z,d=new Ce,h=new z,x=new z,M=new z;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-g,h.z=p*0,M.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-g,h.z=p*0,x.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),l.push(h.x,h.y,h.z),M.copy(x)}for(let _=0;_<=t;_++){const m=i+_*u*r,v=Math.sin(m),S=Math.cos(m);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*S,o.push(f.x,f.y,f.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);const w=l[3*E+0]*v,R=l[3*E+1],y=l[3*E+0]*S;c.push(w,R,y)}}for(let _=0;_<t;_++)for(let m=0;m<e.length-1;m++){const v=m+_*e.length,S=v,E=v+e.length,w=v+e.length+1,R=v+1;s.push(S,E,R),s.push(w,R,E)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.points,e.segments,e.phiStart,e.phiLength)}}class Zo extends oa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zo(e.radius,e.detail)}}class un extends Ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],x=[],M=[],g=[];for(let p=0;p<u;p++){const _=p*d-o;for(let m=0;m<c;m++){const v=m*f-s;x.push(v,-_,0),M.push(0,0,1),g.push(m/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const m=_+c*p,v=_+c*(p+1),S=_+1+c*(p+1),E=_+1+c*p;h.push(m,v,E),h.push(v,S,E)}this.setIndex(h),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.widthSegments,e.heightSegments)}}class xi extends Ct{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const d=(t-e)/r,h=new z,x=new Ce;for(let M=0;M<=r;M++){for(let g=0;g<=i;g++){const p=s+g/i*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),x.x=(h.x/t+1)/2,x.y=(h.y/t+1)/2,u.push(x.x,x.y)}f+=d}for(let M=0;M<r;M++){const g=M*(i+1);for(let p=0;p<i;p++){const _=p+g,m=_,v=_+i+1,S=_+i+2,E=_+1;a.push(m,v,E),a.push(v,S,E)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mc extends Ct{constructor(e=new Ch([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(o,2));function c(u){const f=r.length/3,d=u.extractPoints(t);let h=d.shape;const x=d.holes;Us.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,p=x.length;g<p;g++){const _=x[g];Us.isClockWise(_)===!0&&(x[g]=_.reverse())}const M=Us.triangulateShape(h,x);for(let g=0,p=x.length;g<p;g++){const _=x[g];h=h.concat(_)}for(let g=0,p=h.length;g<p;g++){const _=h[g];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=M.length;g<p;g++){const _=M[g],m=_[0]+f,v=_[1]+f,S=_[2]+f;i.push(m,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ag(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Mc(i,e.curveSegments)}}function ag(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class yn extends Ct{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new z,d=new z,h=[],x=[],M=[],g=[];for(let p=0;p<=i;p++){const _=[],m=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const E=S/t;f.x=-e*Math.cos(r+E*s)*Math.sin(o+m*a),f.y=e*Math.cos(o+m*a),f.z=e*Math.sin(r+E*s)*Math.sin(o+m*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),g.push(E+v,1-m),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const m=u[p][_+1],v=u[p][_],S=u[p+1][_],E=u[p+1][_+1];(p!==0||o>0)&&h.push(m,v,E),(p!==i-1||l<Math.PI)&&h.push(v,S,E)}this.setIndex(h),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class an extends Ct{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new z,f=new z,d=new z;for(let h=0;h<=i;h++)for(let x=0;x<=r;x++){const M=x/r*s,g=h/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(h/i)}for(let h=1;h<=i;h++)for(let x=1;x<=r;x++){const M=(r+1)*h+x-1,g=(r+1)*(h-1)+x-1,p=(r+1)*(h-1)+x,_=(r+1)*h+x;o.push(M,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rs extends Ct{constructor(e=new Ah(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,c=new Ce;let u=new z;const f=[],d=[],h=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(h,2));function M(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),_(),p()}function g(m){u=e.getPointAt(m/t,u);const v=o.normals[m],S=o.binormals[m];for(let E=0;E<=r;E++){const w=E/r*Math.PI*2,R=Math.sin(w),y=-Math.cos(w);l.x=y*v.x+R*S.x,l.y=y*v.y+R*S.y,l.z=y*v.z+R*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){const S=(r+1)*(m-1)+(v-1),E=(r+1)*m+(v-1),w=(r+1)*m+v,R=(r+1)*(m-1)+v;x.push(S,E,R),x.push(E,w,R)}}function _(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rs(new zu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class kt extends or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kp extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vp extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Hp{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const h=c[f],x=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Gp=new Hp;class Sc{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cs=new WeakMap;class Wp extends Sc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=nl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Cs.get(o);f===void 0&&(f=[],Cs.set(o,f)),f.push({onLoad:t,onError:r})}return o}const a=Ho("img");function l(){u(),t&&t(this);const f=Cs.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}Cs.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),nl.remove(`image:${e}`);const d=Cs.get(this)||[];for(let h=0;h<d.length;h++){const x=d[h];x.onError&&x.onError(f)}Cs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),nl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Ph extends Sc{constructor(e){super(e)}load(e,t,i,r){const s=new cn,o=new Wp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Lh extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Dh extends Lh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const uu=new It,Hf=new z,Gf=new z;class lg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ih extends xh{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cg extends lg{constructor(){super(new Ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends Lh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new cg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xp extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class qp extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Wf(n,e,t,i){const r=ug(i);switch(t){case lh:return n*e;case ia:return n*e/r.components*r.byteLength;case uc:return n*e/r.components*r.byteLength;case uh:return n*e*2/r.components*r.byteLength;case hc:return n*e*2/r.components*r.byteLength;case ch:return n*e*3/r.components*r.byteLength;case qn:return n*e*4/r.components*r.byteLength;case fc:return n*e*4/r.components*r.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case xl:case yl:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bl:case kl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(n){switch(n){case vi:case rh:return{byteLength:1,components:1};case zs:case sh:case as:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case br:case ac:case di:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function Yp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function hg(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<f.length;h++){const x=f[d],M=f[h];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,f[d]=M)}f.length=d+1;for(let h=0,x=f.length;h<x;h++){const M=f[h];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ng=`#define PI 3.141592653589793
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,h1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,_v=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Iv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,zv=`#define TOON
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
}`,Ov=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:fg,alphahash_pars_fragment:dg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:vg,aomap_fragment:xg,aomap_pars_fragment:_g,batching_pars_vertex:yg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:bg,bsdfs:Eg,iridescence_fragment:wg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ig,color_vertex:Ug,common:Ng,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Og,displacementmap_vertex:Bg,emissivemap_fragment:kg,emissivemap_pars_fragment:Vg,colorspace_fragment:Hg,colorspace_pars_fragment:Gg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:qg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:r1,envmap_vertex:jg,fog_vertex:Zg,fog_pars_vertex:Jg,fog_fragment:Kg,fog_pars_fragment:$g,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:s1,lights_toon_pars_fragment:o1,lights_phong_fragment:a1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:u1,lights_fragment_begin:h1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:v1,map_fragment:x1,map_pars_fragment:_1,map_particle_fragment:y1,map_particle_pars_fragment:M1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:b1,morphinstance_vertex:E1,morphcolor_vertex:w1,morphnormal_vertex:T1,morphtarget_pars_vertex:A1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:P1,normal_pars_fragment:L1,normal_pars_vertex:D1,normal_vertex:I1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:k1,premultiplied_alpha_fragment:V1,project_vertex:H1,dithering_fragment:G1,dithering_pars_fragment:W1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:j1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:K1,skinning_pars_vertex:$1,skinning_vertex:Q1,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:rv,transmission_fragment:sv,transmission_pars_fragment:ov,uv_pars_fragment:av,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:uv,background_vert:hv,background_frag:fv,backgroundCube_vert:dv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:vv,depth_frag:xv,distanceRGBA_vert:_v,distanceRGBA_frag:yv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:bv,linedashed_frag:Ev,meshbasic_vert:wv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Rv,meshmatcap_vert:Cv,meshmatcap_frag:Pv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Iv,meshphong_frag:Uv,meshphysical_vert:Nv,meshphysical_frag:Fv,meshtoon_vert:zv,meshtoon_frag:Ov,points_vert:Bv,points_frag:kv,shadow_vert:Vv,shadow_frag:Hv,sprite_vert:Gv,sprite_frag:Wv},Ie={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ci={basic:{uniforms:Ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new tt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([Ie.points,Ie.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([Ie.common,Ie.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([Ie.sprite,Ie.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Ln([Ie.common,Ie.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Ln([Ie.lights,Ie.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ci.physical={uniforms:Ln([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const qa={r:0,b:0,g:0},Br=new _n,Xv=new It;function qv(n,e,t,i,r,s,o){const a=new tt(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function x(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function M(m){let v=!1;const S=x(m);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(m,v){const S=x(v);S&&(S.isCubeTexture||S.mapping===na)?(u===void 0&&(u=new St(new Vi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Vs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Br.copy(v.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(Br)),u.material.toneMapped=At.getTransfer(S.colorSpace)!==Nt,(f!==S||d!==S.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new St(new un(2,2),new An({name:"BackgroundMaterial",uniforms:Vs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=At.getTransfer(S.colorSpace)!==Nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,v){m.getRGB(qa,Ep(n)),i.buffers.color.setClear(qa.r,qa.g,qa.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,p(a,l)},render:M,addToRenderList:g,dispose:_}}function Yv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(b,T,C,D,O){let L=!1;const F=f(D,C,T);s!==F&&(s=F,c(s.object)),L=h(b,D,C,O),L&&x(b,D,C,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(b,T,C,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,T,C){const D=C.wireframe===!0;let O=i[b.id];O===void 0&&(O={},i[b.id]=O);let L=O[T.id];L===void 0&&(L={},O[T.id]=L);let F=L[D];return F===void 0&&(F=d(l()),L[D]=F),F}function d(b){const T=[],C=[],D=[];for(let O=0;O<t;O++)T[O]=0,C[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:D,object:b,attributes:{},index:null}}function h(b,T,C,D){const O=s.attributes,L=T.attributes;let F=0;const X=C.getAttributes();for(const B in X)if(X[B].location>=0){const oe=O[B];let G=L[B];if(G===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),oe===void 0||oe.attribute!==G||G&&oe.data!==G.data)return!0;F++}return s.attributesNum!==F||s.index!==D}function x(b,T,C,D){const O={},L=T.attributes;let F=0;const X=C.getAttributes();for(const B in X)if(X[B].location>=0){let oe=L[B];oe===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));const G={};G.attribute=oe,oe&&oe.data&&(G.data=oe.data),O[B]=G,F++}s.attributes=O,s.attributesNum=F,s.index=D}function M(){const b=s.newAttributes;for(let T=0,C=b.length;T<C;T++)b[T]=0}function g(b){p(b,0)}function p(b,T){const C=s.newAttributes,D=s.enabledAttributes,O=s.attributeDivisors;C[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),O[b]!==T&&(n.vertexAttribDivisor(b,T),O[b]=T)}function _(){const b=s.newAttributes,T=s.enabledAttributes;for(let C=0,D=T.length;C<D;C++)T[C]!==b[C]&&(n.disableVertexAttribArray(C),T[C]=0)}function m(b,T,C,D,O,L,F){F===!0?n.vertexAttribIPointer(b,T,C,O,L):n.vertexAttribPointer(b,T,C,D,O,L)}function v(b,T,C,D){M();const O=D.attributes,L=C.getAttributes(),F=T.defaultAttributeValues;for(const X in L){const B=L[X];if(B.location>=0){let $=O[X];if($===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){const oe=$.normalized,G=$.itemSize,I=e.get($);if(I===void 0)continue;const K=I.buffer,he=I.type,ue=I.bytesPerElement,q=he===n.INT||he===n.UNSIGNED_INT||$.gpuType===ac;if($.isInterleavedBufferAttribute){const ee=$.data,me=ee.stride,Me=$.offset;if(ee.isInstancedInterleavedBuffer){for(let Te=0;Te<B.locationSize;Te++)p(B.location+Te,ee.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Te=0;Te<B.locationSize;Te++)g(B.location+Te);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Te=0;Te<B.locationSize;Te++)m(B.location+Te,G/B.locationSize,he,oe,me*ue,(Me+G/B.locationSize*Te)*ue,q)}else{if($.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)p(B.location+ee,$.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ee=0;ee<B.locationSize;ee++)g(B.location+ee);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee,G/B.locationSize,he,oe,G*ue,G/B.locationSize*ee*ue,q)}}else if(F!==void 0){const oe=F[X];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(B.location,oe);break;case 3:n.vertexAttrib3fv(B.location,oe);break;case 4:n.vertexAttrib4fv(B.location,oe);break;default:n.vertexAttrib1fv(B.location,oe)}}}}_()}function S(){R();for(const b in i){const T=i[b];for(const C in T){const D=T[C];for(const O in D)u(D[O].object),delete D[O];delete T[C]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const T=i[b.id];for(const C in T){const D=T[C];for(const O in D)u(D[O].object),delete D[O];delete T[C]}delete i[b.id]}function w(b){for(const T in i){const C=i[T];if(C[b.id]===void 0)continue;const D=C[b.id];for(const O in D)u(D[O].object),delete D[O];delete C[b.id]}}function R(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:g,disableUnusedAttributes:_}}function jv(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let x=0;x<f;x++)h+=u[x];t.update(h,i,1)}function l(c,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let x=0;for(let M=0;M<f;M++)x+=u[M]*d[M];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==qn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==vi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==di&&!R)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function Jv(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new gr,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{const _=s?0:i,m=_*4;let v=p.clippingState||null;l.value=v,v=u(x,d,m,h);for(let S=0;S!==m;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,x){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=l.value,x!==!0||g===null){const p=h+M*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let m=0,v=h;m!==M;++m,v+=4)o.copy(f[m]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function Kv(n){let e=new WeakMap;function t(o,a){return a===gl?o.mapping=Qr:a===vl&&(o.mapping=es),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===gl||a===vl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ap(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ds=4,Xf=[.125,.215,.35,.446,.526,.582],qr=20,hu=new Ih,qf=new tt;let fu=null,du=0,pu=0,mu=!1;const Xr=(1+Math.sqrt(5))/2,Ps=1/Xr,Yf=[new z(-Xr,Ps,0),new z(Xr,Ps,0),new z(-Ps,0,Xr),new z(Ps,0,Xr),new z(0,Xr,-Ps),new z(0,Xr,Ps),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],$v=new z;class Vu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=$v}=s;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qr||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:as,format:qn,colorSpace:ts,depthBuffer:!1},r=jf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(s)),this._blurMaterial=ex(s,e,t)}return r}_compileMaterial(e){const t=new St(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,i,r,s){const l=new Wn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(qf),f.toneMapping=Qi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const M=new Lt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new St(new Vi,M);let p=!1;const _=e.background;_?_.isColor&&(M.color.copy(_),e.background=null,p=!0):(M.color.copy(qf),p=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(l.up.set(0,c[m],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[m],s.y,s.z)):v===1?(l.up.set(0,0,c[m]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[m],s.z)):(l.up.set(0,c[m],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[m]));const S=this._cubeSize;Ya(r,v*S,m>2?S:0,S,S),f.setRenderTarget(r),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Qr||e.mapping===es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ya(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hu)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yf[(r-s-1)%Yf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new St(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*qr-1),M=s/x,g=isFinite(s)?1+Math.floor(u*M):qr;g>qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qr}`);const p=[];let _=0;for(let w=0;w<qr;++w){const R=w/M,y=Math.exp(-R*R/2);p.push(y),w===0?_+=y:w<g&&(_+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:m}=this;d.dTheta.value=x,d.mipInt.value=m-i;const v=this._sizeLods[r],S=3*v*(r>m-Ds?r-m+Ds:0),E=4*(this._cubeSize-v);Ya(t,S,E,3*v,2*v),l.setRenderTarget(t),l.render(f,hu)}}function Qv(n){const e=[],t=[],i=[];let r=n;const s=n-Ds+1+Xf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ds?l=Xf[o-n+Ds-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,x=6,M=3,g=2,p=1,_=new Float32Array(M*x*h),m=new Float32Array(g*x*h),v=new Float32Array(p*x*h);for(let E=0;E<h;E++){const w=E%3*2/3-1,R=E>2?0:-1,y=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];_.set(y,M*x*E),m.set(d,g*x*E);const b=[E,E,E,E,E,E];v.set(b,p*x*E)}const S=new Ct;S.setAttribute("position",new xn(_,M)),S.setAttribute("uv",new xn(m,g)),S.setAttribute("faceIndex",new xn(v,p)),e.push(S),r>Ds&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jf(n,e,t){const i=new wr(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ya(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ex(n,e,t){const i=new Float32Array(qr),r=new z(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Zf(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Jf(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function tx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===gl||l===vl,u=l===Qr||l===es;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Vu(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Vu(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function nx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Go("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ix(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(f){const d=[],h=f.index,x=f.attributes.position;let M=0;if(h!==null){const _=h.array;M=h.version;for(let m=0,v=_.length;m<v;m+=3){const S=_[m+0],E=_[m+1],w=_[m+2];d.push(S,E,E,w,w,S)}}else if(x!==void 0){const _=x.array;M=x.version;for(let m=0,v=_.length/3-1;m<v;m+=3){const S=m+0,E=m+1,w=m+2;d.push(S,E,E,w,w,S)}}else return;const g=new(vp(d)?vh:gh)(d,1);g.version=M;const p=s.get(f);p&&e.remove(p),s.set(f,g)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function rx(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,x){x!==0&&(n.drawElementsInstanced(i,h,s,d*o,x),t.update(h,i,x))}function u(d,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,x);let g=0;for(let p=0;p<x;p++)g+=h[p];t.update(g,i,1)}function f(d,h,x,M){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,M,0,x);let p=0;for(let _=0;_<x;_++)p+=h[_]*M[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function sx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ox(n,e,t){const i=new WeakMap,r=new qt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var h=b;d!==void 0&&d.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],m=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let S=a.attributes.position.count*v,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const w=new Float32Array(S*E*4*f),R=new ph(w,S,E,f);R.type=di,R.needsUpdate=!0;const y=v*4;for(let T=0;T<f;T++){const C=p[T],D=_[T],O=m[T],L=S*E*4*T;for(let F=0;F<C.count;F++){const X=F*y;x===!0&&(r.fromBufferAttribute(C,F),w[L+X+0]=r.x,w[L+X+1]=r.y,w[L+X+2]=r.z,w[L+X+3]=0),M===!0&&(r.fromBufferAttribute(D,F),w[L+X+4]=r.x,w[L+X+5]=r.y,w[L+X+6]=r.z,w[L+X+7]=0),g===!0&&(r.fromBufferAttribute(O,F),w[L+X+8]=r.x,w[L+X+9]=r.y,w[L+X+10]=r.z,w[L+X+11]=O.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new Ce(S,E)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];const M=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function ax(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const jp=new cn,Kf=new Mh(1,1),Zp=new ph,Jp=new Mp,Kp=new _h,$f=[],Qf=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Ks(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=$f[r];if(s===void 0&&(s=new Float32Array(r),$f[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bc(n,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function fx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;nd.set(i),n.uniformMatrix2fv(this.addr,!1,nd),fn(t,i)}}function dx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;td.set(i),n.uniformMatrix3fv(this.addr,!1,td),fn(t,i)}}function px(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;ed.set(i),n.uniformMatrix4fv(this.addr,!1,ed),fn(t,i)}}function mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function _x(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function bx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Kf.compareFunction=fh,s=Kf):s=jp,t.setTexture2D(e||s,r)}function Ex(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Jp,r)}function wx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Kp,r)}function Tx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Zp,r)}function Ax(n){switch(n){case 5126:return lx;case 35664:return cx;case 35665:return ux;case 35666:return hx;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return vx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return yx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Rx(n,e){n.uniform1fv(this.addr,e)}function Cx(n,e){const t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function Px(n,e){const t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function Lx(n,e){const t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function Dx(n,e){const t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ix(n,e){const t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ux(n,e){const t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nx(n,e){n.uniform1iv(this.addr,e)}function Fx(n,e){n.uniform2iv(this.addr,e)}function zx(n,e){n.uniform3iv(this.addr,e)}function Ox(n,e){n.uniform4iv(this.addr,e)}function Bx(n,e){n.uniform1uiv(this.addr,e)}function kx(n,e){n.uniform2uiv(this.addr,e)}function Vx(n,e){n.uniform3uiv(this.addr,e)}function Hx(n,e){n.uniform4uiv(this.addr,e)}function Gx(n,e,t){const i=this.cache,r=e.length,s=bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||jp,s[o])}function Wx(n,e,t){const i=this.cache,r=e.length,s=bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jp,s[o])}function Xx(n,e,t){const i=this.cache,r=e.length,s=bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Kp,s[o])}function qx(n,e,t){const i=this.cache,r=e.length,s=bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Zp,s[o])}function Yx(n){switch(n){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Ix;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return zx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return kx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}class jx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}}class Zx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}}class Jx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const gu=/(\w+)(\])?(\[|\.)?/g;function id(n,e){n.seq.push(e),n.map[e.id]=e}function Kx(n,e,t){const i=n.name,r=i.length;for(gu.lastIndex=0;;){const s=gu.exec(i),o=gu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){id(t,c===void 0?new jx(a,n,e):new Zx(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Jx(a),id(t,f)),t=f}}}class il{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Kx(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function rd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $x=37297;let Qx=0;function e_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const sd=new vt;function t_(n){At._getMatrix(sd,At.workingColorSpace,n);const e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function od(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+e_(n.getShaderSource(e),a)}else return s}function n_(n,e){const t=t_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i_(n,e){let t;switch(e){case Qd:t="Linear";break;case ep:t="Reinhard";break;case tp:t="Cineon";break;case np:t="ACESFilmic";break;case rp:t="AgX";break;case sp:t="Neutral";break;case ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ja=new z;function r_(){At.getLuminanceCoefficients(ja);const n=ja.x.toFixed(4),e=ja.y.toFixed(4),t=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function o_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function a_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Eo(n){return n!==""}function ad(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ld(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(n){return n.replace(l_,u_)}const c_=new Map;function u_(n,e){let t=xt[e];if(t===void 0){const i=c_.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}const h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(n){return n.replace(h_,f_)}function f_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ud(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function d_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function p_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qr:case es:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===es&&(e="ENVMAP_MODE_REFRACTION"),e}function g_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case Kd:e="ENVMAP_BLENDING_MIX";break;case $d:e="ENVMAP_BLENDING_ADD";break}return e}function v_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function x_(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=d_(t),c=p_(t),u=m_(t),f=g_(t),d=v_(t),h=s_(t),x=o_(s),M=r.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Eo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(g=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?i_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Hu(o),o=ad(o,t),o=ld(o,t),a=Hu(a),a=ad(a,t),a=ld(a,t),o=cd(o),a=cd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const m=_+g+o,v=_+p+a,S=rd(r,r.VERTEX_SHADER,m),E=rd(r,r.FRAGMENT_SHADER,v);r.attachShader(M,S),r.attachShader(M,E),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function w(T){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(M)||"",D=r.getShaderInfoLog(S)||"",O=r.getShaderInfoLog(E)||"",L=C.trim(),F=D.trim(),X=O.trim();let B=!0,$=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,S,E);else{const oe=od(r,S,"vertex"),G=od(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+oe+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||X==="")&&($=!1);$&&(T.diagnostics={runnable:B,programLog:L,vertexShader:{log:F,prefix:g},fragmentShader:{log:X,prefix:p}})}r.deleteShader(S),r.deleteShader(E),R=new il(r,M),y=a_(r,M)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(M,$x)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=E,this}let __=0;class y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new M_(e),t.set(e,i)),i}}class M_{constructor(e){this.id=__++,this.code=e,this.usedTimes=0}}function S_(n,e,t,i,r,s,o){const a=new mh,l=new y_,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,b,T,C,D){const O=C.fog,L=D.geometry,F=y.isMeshStandardMaterial?C.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),B=X&&X.mapping===na?X.image.height:null,$=x[y.type];y.precision!==null&&(h=r.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const oe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=oe!==void 0?oe.length:0;let I=0;L.morphAttributes.position!==void 0&&(I=1),L.morphAttributes.normal!==void 0&&(I=2),L.morphAttributes.color!==void 0&&(I=3);let K,he,ue,q;if($){const mt=ci[$];K=mt.vertexShader,he=mt.fragmentShader}else K=y.vertexShader,he=y.fragmentShader,l.update(y),ue=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const ee=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Me=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Ze=!!y.map,Ge=!!y.matcap,N=!!X,$e=!!y.aoMap,Fe=!!y.lightMap,Ue=!!y.bumpMap,xe=!!y.normalMap,_t=!!y.displacementMap,se=!!y.emissiveMap,qe=!!y.metalnessMap,Tt=!!y.roughnessMap,bt=y.anisotropy>0,U=y.clearcoat>0,A=y.dispersion>0,W=y.iridescence>0,Q=y.sheen>0,fe=y.transmission>0,te=bt&&!!y.anisotropyMap,ke=U&&!!y.clearcoatMap,Se=U&&!!y.clearcoatNormalMap,Ve=U&&!!y.clearcoatRoughnessMap,He=W&&!!y.iridescenceMap,_e=W&&!!y.iridescenceThicknessMap,Pe=Q&&!!y.sheenColorMap,Ke=Q&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,Ae=!!y.specularColorMap,ht=!!y.specularIntensityMap,k=fe&&!!y.transmissionMap,ye=fe&&!!y.thicknessMap,we=!!y.gradientMap,Le=!!y.alphaMap,ce=y.alphaTest>0,re=!!y.alphaHash,Be=!!y.extensions;let lt=Qi;y.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(lt=n.toneMapping);const Pt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:he,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:Me,instancingColor:Me&&D.instanceColor!==null,instancingMorph:Me&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ts,alphaToCoverage:!!y.alphaToCoverage,map:Ze,matcap:Ge,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:B,aoMap:$e,lightMap:Fe,bumpMap:Ue,normalMap:xe,displacementMap:d&&_t,emissiveMap:se,normalMapObjectSpace:xe&&y.normalMapType===cp,normalMapTangentSpace:xe&&y.normalMapType===hh,metalnessMap:qe,roughnessMap:Tt,anisotropy:bt,anisotropyMap:te,clearcoat:U,clearcoatMap:ke,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ve,dispersion:A,iridescence:W,iridescenceMap:He,iridescenceThicknessMap:_e,sheen:Q,sheenColorMap:Pe,sheenRoughnessMap:Ke,specularMap:Ne,specularColorMap:Ae,specularIntensityMap:ht,transmission:fe,transmissionMap:k,thicknessMap:ye,gradientMap:we,opaque:y.transparent===!1&&y.blending===Jr&&y.alphaToCoverage===!1,alphaMap:Le,alphaTest:ce,alphaHash:re,combine:y.combine,mapUv:Ze&&M(y.map.channel),aoMapUv:$e&&M(y.aoMap.channel),lightMapUv:Fe&&M(y.lightMap.channel),bumpMapUv:Ue&&M(y.bumpMap.channel),normalMapUv:xe&&M(y.normalMap.channel),displacementMapUv:_t&&M(y.displacementMap.channel),emissiveMapUv:se&&M(y.emissiveMap.channel),metalnessMapUv:qe&&M(y.metalnessMap.channel),roughnessMapUv:Tt&&M(y.roughnessMap.channel),anisotropyMapUv:te&&M(y.anisotropyMap.channel),clearcoatMapUv:ke&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:Se&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&M(y.sheenRoughnessMap.channel),specularMapUv:Ne&&M(y.specularMap.channel),specularColorMapUv:Ae&&M(y.specularColorMap.channel),specularIntensityMapUv:ht&&M(y.specularIntensityMap.channel),transmissionMapUv:k&&M(y.transmissionMap.channel),thicknessMapUv:ye&&M(y.thicknessMap.channel),alphaMapUv:Le&&M(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||bt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ze||Le),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:I,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ze&&y.map.isVideoTexture===!0&&At.getTransfer(y.map.colorSpace)===Nt,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&At.getTransfer(y.emissiveMap.colorSpace)===Nt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Kt,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function p(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)b.push(T),b.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(_(b,y),m(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function _(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const b=x[y.type];let T;if(b){const C=ci[b];T=wp.clone(C.uniforms)}else T=y.uniforms;return T}function S(y,b){let T;for(let C=0,D=u.length;C<D;C++){const O=u[C];if(O.cacheKey===b){T=O,++T.usedTimes;break}}return T===void 0&&(T=new x_(n,b,y,s),u.push(T)),T}function E(y){if(--y.usedTimes===0){const b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function w(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:R}}function b_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function E_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,h,x,M,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:x,renderOrder:f.renderOrder,z:M,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=M,p.group=g),e++,p}function a(f,d,h,x,M,g){const p=o(f,d,h,x,M,g);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(f,d,h,x,M,g){const p=o(f,d,h,x,M,g);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||E_),i.length>1&&i.sort(d||hd),r.length>1&&r.sort(d||hd)}function u(){for(let f=e,d=n.length;f<d;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function w_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new fd,n.set(i,[o])):r>=s.length?(o=new fd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function T_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new tt};break;case"SpotLight":t={position:new z,direction:new z,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function A_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let R_=0;function C_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function P_(n){const e=new T_,t=A_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new It,o=new It;function a(c){let u=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let h=0,x=0,M=0,g=0,p=0,_=0,m=0,v=0,S=0,E=0,w=0;c.sort(C_);for(let y=0,b=c.length;y<b;y++){const T=c[y],C=T.color,D=T.intensity,O=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=C.r*D,f+=C.g*D,d+=C.b*D;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],D);w++}else if(T.isDirectionalLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const X=T.shadow,B=t.get(T);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.directionalShadow[h]=B,i.directionalShadowMap[h]=L,i.directionalShadowMatrix[h]=T.shadow.matrix,_++}i.directional[h]=F,h++}else if(T.isSpotLight){const F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(C).multiplyScalar(D),F.distance=O,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[M]=F;const X=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,X.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[M]=X.matrix,T.castShadow){const B=t.get(T);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.spotShadow[M]=B,i.spotShadowMap[M]=L,v++}M++}else if(T.isRectAreaLight){const F=e.get(T);F.color.copy(C).multiplyScalar(D),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=F,g++}else if(T.isPointLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const X=T.shadow,B=t.get(T);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,i.pointShadow[x]=B,i.pointShadowMap[x]=L,i.pointShadowMatrix[x]=T.shadow.matrix,m++}i.point[x]=F,x++}else if(T.isHemisphereLight){const F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(D),F.groundColor.copy(T.groundColor).multiplyScalar(D),i.hemi[p]=F,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==h||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==m||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==w)&&(i.directional.length=h,i.spot.length=M,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=v+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,R.directionalLength=h,R.pointLength=x,R.spotLength=M,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=m,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=w,i.version=R_++)}function l(c,u){let f=0,d=0,h=0,x=0,M=0;const g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const m=c[p];if(m.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(m.isSpotLight){const v=i.spot[h];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(m.isRectAreaLight){const v=i.rectArea[x];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(m.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(m.width*.5,0,0),v.halfHeight.set(0,m.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(m.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(g),d++}else if(m.isHemisphereLight){const v=i.hemi[M];v.direction.setFromMatrixPosition(m.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:a,setupView:l,state:i}}function dd(n){const e=new P_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function L_(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new dd(n),e.set(r,[a])):s>=o.length?(a=new dd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function U_(n,e,t){let i=new gc;const r=new Ce,s=new Ce,o=new qt,a=new kp({depthPacking:lp}),l=new Vp,c={},u=t.maxTextureSize,f={[tr]:Zt,[Zt]:tr,[Kt]:Kt},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:D_,fragmentShader:I_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const x=new Ct;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new St(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let p=this.type;this.render=function(E,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ni),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const D=p!==Ri&&this.type===Ri,O=p===Ri&&this.type!==Ri;for(let L=0,F=E.length;L<F;L++){const X=E[L],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const $=B.getFrameExtents();if(r.multiply($),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,B.mapSize.y=s.y)),B.map===null||D===!0||O===!0){const G=this.type!==Ri?{minFilter:Bn,magFilter:Bn}:{};B.map!==null&&B.map.dispose(),B.map=new wr(r.x,r.y,G),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const oe=B.getViewportCount();for(let G=0;G<oe;G++){const I=B.getViewport(G);o.set(s.x*I.x,s.y*I.y,s.x*I.z,s.y*I.w),C.viewport(o),B.updateMatrices(X,G),i=B.getFrustum(),v(w,R,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Ri&&_(B,R),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,b,T)};function _(E,w){const R=e.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wr(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,R,d,M,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,R,h,M,null)}function m(E,w,R,y){let b=null;const T=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)b=T;else if(b=R.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const C=b.uuid,D=w.uuid;let O=c[C];O===void 0&&(O={},c[C]=O);let L=O[D];L===void 0&&(L=b.clone(),O[D]=L,w.addEventListener("dispose",S)),b=L}if(b.visible=w.visible,b.wireframe=w.wireframe,y===Ri?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const C=n.properties.get(b);C.light=R}return b}function v(E,w,R,y,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ri)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const D=e.update(E),O=E.material;if(Array.isArray(O)){const L=D.groups;for(let F=0,X=L.length;F<X;F++){const B=L[F],$=O[B.materialIndex];if($&&$.visible){const oe=m(E,$,y,b);E.onBeforeShadow(n,E,w,R,D,oe,B),n.renderBufferDirect(R,null,D,oe,E,B),E.onAfterShadow(n,E,w,R,D,oe,B)}}}else if(O.visible){const L=m(E,O,y,b);E.onBeforeShadow(n,E,w,R,D,L,null),n.renderBufferDirect(R,null,D,L,E,null),E.onAfterShadow(n,E,w,R,D,L,null)}}const C=E.children;for(let D=0,O=C.length;D<O;D++)v(C[D],w,R,y,b)}function S(E){E.target.removeEventListener("dispose",S);for(const R in c){const y=c[R],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const N_={[ul]:zo,[hl]:pl,[fl]:ml,[Sr]:dl,[zo]:ul,[pl]:hl,[ml]:fl,[dl]:Sr};function F_(n,e){function t(){let k=!1;const ye=new qt;let we=null;const Le=new qt(0,0,0,0);return{setMask:function(ce){we!==ce&&!k&&(n.colorMask(ce,ce,ce,ce),we=ce)},setLocked:function(ce){k=ce},setClear:function(ce,re,Be,lt,Pt){Pt===!0&&(ce*=lt,re*=lt,Be*=lt),ye.set(ce,re,Be,lt),Le.equals(ye)===!1&&(n.clearColor(ce,re,Be,lt),Le.copy(ye))},reset:function(){k=!1,we=null,Le.set(-1,0,0,0)}}}function i(){let k=!1,ye=!1,we=null,Le=null,ce=null;return{setReversed:function(re){if(ye!==re){const Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ye=re;const lt=ce;ce=null,this.setClear(lt)}},getReversed:function(){return ye},setTest:function(re){re?ee(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(re){we!==re&&!k&&(n.depthMask(re),we=re)},setFunc:function(re){if(ye&&(re=N_[re]),Le!==re){switch(re){case ul:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=re}},setLocked:function(re){k=re},setClear:function(re){ce!==re&&(ye&&(re=1-re),n.clearDepth(re),ce=re)},reset:function(){k=!1,we=null,Le=null,ce=null,ye=!1}}}function r(){let k=!1,ye=null,we=null,Le=null,ce=null,re=null,Be=null,lt=null,Pt=null;return{setTest:function(mt){k||(mt?ee(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(mt){ye!==mt&&!k&&(n.stencilMask(mt),ye=mt)},setFunc:function(mt,Mn,Rn){(we!==mt||Le!==Mn||ce!==Rn)&&(n.stencilFunc(mt,Mn,Rn),we=mt,Le=Mn,ce=Rn)},setOp:function(mt,Mn,Rn){(re!==mt||Be!==Mn||lt!==Rn)&&(n.stencilOp(mt,Mn,Rn),re=mt,Be=Mn,lt=Rn)},setLocked:function(mt){k=mt},setClear:function(mt){Pt!==mt&&(n.clearStencil(mt),Pt=mt)},reset:function(){k=!1,ye=null,we=null,Le=null,ce=null,re=null,Be=null,lt=null,Pt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],x=null,M=!1,g=null,p=null,_=null,m=null,v=null,S=null,E=null,w=new tt(0,0,0),R=0,y=!1,b=null,T=null,C=null,D=null,O=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,X=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=X>=2);let $=null,oe={};const G=n.getParameter(n.SCISSOR_BOX),I=n.getParameter(n.VIEWPORT),K=new qt().fromArray(G),he=new qt().fromArray(I);function ue(k,ye,we,Le){const ce=new Uint8Array(4),re=n.createTexture();n.bindTexture(k,re),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<we;Be++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ye+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return re}const q={};q[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Sr),Ue(!1),xe(Lu),ee(n.CULL_FACE),$e(Ni);function ee(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function me(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Me(k,ye){return f[k]!==ye?(n.bindFramebuffer(k,ye),f[k]=ye,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ye),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Te(k,ye){let we=h,Le=!1;if(k){we=d.get(ye),we===void 0&&(we=[],d.set(ye,we));const ce=k.textures;if(we.length!==ce.length||we[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Be=ce.length;re<Be;re++)we[re]=n.COLOR_ATTACHMENT0+re;we.length=ce.length,Le=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,Le=!0);Le&&n.drawBuffers(we)}function Ze(k){return x!==k?(n.useProgram(k),x=k,!0):!1}const Ge={[vr]:n.FUNC_ADD,[Nd]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};Ge[zd]=n.MIN,Ge[Od]=n.MAX;const N={[Bd]:n.ZERO,[th]:n.ONE,[kd]:n.SRC_COLOR,[cl]:n.SRC_ALPHA,[qd]:n.SRC_ALPHA_SATURATE,[Wd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[Fo]:n.ONE_MINUS_SRC_ALPHA,[Xd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[Yd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Zd]:n.CONSTANT_ALPHA,[Jd]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(k,ye,we,Le,ce,re,Be,lt,Pt,mt){if(k===Ni){M===!0&&(me(n.BLEND),M=!1);return}if(M===!1&&(ee(n.BLEND),M=!0),k!==eh){if(k!==g||mt!==y){if((p!==vr||v!==vr)&&(n.blendEquation(n.FUNC_ADD),p=vr,v=vr),mt)switch(k){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nr:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,m=null,S=null,E=null,w.set(0,0,0),R=0,g=k,y=mt}return}ce=ce||ye,re=re||we,Be=Be||Le,(ye!==p||ce!==v)&&(n.blendEquationSeparate(Ge[ye],Ge[ce]),p=ye,v=ce),(we!==_||Le!==m||re!==S||Be!==E)&&(n.blendFuncSeparate(N[we],N[Le],N[re],N[Be]),_=we,m=Le,S=re,E=Be),(lt.equals(w)===!1||Pt!==R)&&(n.blendColor(lt.r,lt.g,lt.b,Pt),w.copy(lt),R=Pt),g=k,y=!1}function Fe(k,ye){k.side===Kt?me(n.CULL_FACE):ee(n.CULL_FACE);let we=k.side===Zt;ye&&(we=!we),Ue(we),k.blending===Jr&&k.transparent===!1?$e(Ni):$e(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Le=k.stencilWrite;a.setTest(Le),Le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function xe(k){k!==Dd?(ee(n.CULL_FACE),k!==T&&(k===Lu?n.cullFace(n.BACK):k===Id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),T=k}function _t(k){k!==C&&(F&&n.lineWidth(k),C=k)}function se(k,ye,we){k?(ee(n.POLYGON_OFFSET_FILL),(D!==ye||O!==we)&&(n.polygonOffset(ye,we),D=ye,O=we)):me(n.POLYGON_OFFSET_FILL)}function qe(k){k?ee(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Tt(k){k===void 0&&(k=n.TEXTURE0+L-1),$!==k&&(n.activeTexture(k),$=k)}function bt(k,ye,we){we===void 0&&($===null?we=n.TEXTURE0+L-1:we=$);let Le=oe[we];Le===void 0&&(Le={type:void 0,texture:void 0},oe[we]=Le),(Le.type!==k||Le.texture!==ye)&&($!==we&&(n.activeTexture(we),$=we),n.bindTexture(k,ye||q[k]),Le.type=k,Le.texture=ye)}function U(){const k=oe[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ve(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(k){K.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function Ke(k){he.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),he.copy(k))}function Ne(k,ye){let we=c.get(ye);we===void 0&&(we=new WeakMap,c.set(ye,we));let Le=we.get(k);Le===void 0&&(Le=n.getUniformBlockIndex(ye,k.name),we.set(k,Le))}function Ae(k,ye){const Le=c.get(ye).get(k);l.get(ye)!==Le&&(n.uniformBlockBinding(ye,Le,k.__bindingPointIndex),l.set(ye,Le))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},$=null,oe={},f={},d=new WeakMap,h=[],x=null,M=!1,g=null,p=null,_=null,m=null,v=null,S=null,E=null,w=new tt(0,0,0),R=0,y=!1,b=null,T=null,C=null,D=null,O=null,K.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:me,bindFramebuffer:Me,drawBuffers:Te,useProgram:Ze,setBlending:$e,setMaterial:Fe,setFlipSided:Ue,setCullFace:xe,setLineWidth:_t,setPolygonOffset:se,setScissorTest:qe,activeTexture:Tt,bindTexture:bt,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:He,texImage3D:_e,updateUBOMapping:Ne,uniformBlockBinding:Ae,texStorage2D:Se,texStorage3D:Ve,texSubImage2D:Q,texSubImage3D:fe,compressedTexSubImage2D:te,compressedTexSubImage3D:ke,scissor:Pe,viewport:Ke,reset:ht}}function z_(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,A){return h?new OffscreenCanvas(U,A):Ho("canvas")}function M(U,A,W){let Q=1;const fe=bt(U);if((fe.width>W||fe.height>W)&&(Q=W/Math.max(fe.width,fe.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const te=Math.floor(Q*fe.width),ke=Math.floor(Q*fe.height);f===void 0&&(f=x(te,ke));const Se=A?x(te,ke):f;return Se.width=te,Se.height=ke,Se.getContext("2d").drawImage(U,0,0,te,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+te+"x"+ke+")."),Se}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(U,A,W,Q,fe=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let te=A;if(A===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),A===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),A===n.RGBA){const ke=fe?Bo:At.getTransfer(Q);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=ke===Nt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(U,A){let W;return U?A===null||A===br||A===Os?W=n.DEPTH24_STENCIL8:A===di?W=n.DEPTH32F_STENCIL8:A===zs&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===br||A===Os?W=n.DEPTH_COMPONENT24:A===di?W=n.DEPTH_COMPONENT32F:A===zs&&(W=n.DEPTH_COMPONENT16),W}function S(U,A){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Bn&&U.minFilter!==In?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function E(U){const A=U.target;A.removeEventListener("dispose",E),R(A),A.isVideoTexture&&u.delete(A)}function w(U){const A=U.target;A.removeEventListener("dispose",w),b(A)}function R(U){const A=i.get(U);if(A.__webglInit===void 0)return;const W=U.source,Q=d.get(W);if(Q){const fe=Q[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&y(U),Object.keys(Q).length===0&&d.delete(W)}i.remove(U)}function y(U){const A=i.get(U);n.deleteTexture(A.__webglTexture);const W=U.source,Q=d.get(W);delete Q[A.__cacheKey],o.memory.textures--}function b(U){const A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let fe=0;fe<A.__webglFramebuffer[Q].length;fe++)n.deleteFramebuffer(A.__webglFramebuffer[Q][fe]);else n.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[Q]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const W=U.textures;for(let Q=0,fe=W.length;Q<fe;Q++){const te=i.get(W[Q]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(W[Q])}i.remove(U)}let T=0;function C(){T=0}function D(){const U=T;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),T+=1,U}function O(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function L(U,A){const W=i.get(U);if(U.isVideoTexture&&qe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){const Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,U,A);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function F(U,A){const W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){q(W,U,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function X(U,A){const W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){q(W,U,A);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function B(U,A){const W=i.get(U);if(U.version>0&&W.__version!==U.version){ee(W,U,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}const $={[ir]:n.REPEAT,[xr]:n.CLAMP_TO_EDGE,[Oo]:n.MIRRORED_REPEAT},oe={[Bn]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},G={[up]:n.NEVER,[gp]:n.ALWAYS,[hp]:n.LESS,[fh]:n.LEQUAL,[fp]:n.EQUAL,[mp]:n.GEQUAL,[dp]:n.GREATER,[pp]:n.NOTEQUAL};function I(U,A){if(A.type===di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===In||A.magFilter===el||A.magFilter===So||A.magFilter===$i||A.minFilter===In||A.minFilter===el||A.minFilter===So||A.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,$[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,$[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,$[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,oe[A.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,G[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bn||A.minFilter!==So&&A.minFilter!==$i||A.type===di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function K(U,A){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",E));const Q=A.source;let fe=d.get(Q);fe===void 0&&(fe={},d.set(Q,fe));const te=O(A);if(te!==U.__cacheKey){fe[te]===void 0&&(fe[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),fe[te].usedTimes++;const ke=fe[U.__cacheKey];ke!==void 0&&(fe[U.__cacheKey].usedTimes--,ke.usedTimes===0&&y(A)),U.__cacheKey=te,U.__webglTexture=fe[te].texture}return W}function he(U,A,W){return Math.floor(Math.floor(U/W)/A)}function ue(U,A,W,Q){const te=U.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,Q,A.data);else{te.sort((_e,Pe)=>_e.start-Pe.start);let ke=0;for(let _e=1;_e<te.length;_e++){const Pe=te[ke],Ke=te[_e],Ne=Pe.start+Pe.count,Ae=he(Ke.start,A.width,4),ht=he(Pe.start,A.width,4);Ke.start<=Ne+1&&Ae===ht&&he(Ke.start+Ke.count-1,A.width,4)===Ae?Pe.count=Math.max(Pe.count,Ke.start+Ke.count-Pe.start):(++ke,te[ke]=Ke)}te.length=ke+1;const Se=n.getParameter(n.UNPACK_ROW_LENGTH),Ve=n.getParameter(n.UNPACK_SKIP_PIXELS),He=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let _e=0,Pe=te.length;_e<Pe;_e++){const Ke=te[_e],Ne=Math.floor(Ke.start/4),Ae=Math.ceil(Ke.count/4),ht=Ne%A.width,k=Math.floor(Ne/A.width),ye=Ae,we=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,ht,k,ye,we,W,Q,A.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,He)}}function q(U,A,W){let Q=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=n.TEXTURE_3D);const fe=K(U,A),te=A.source;t.bindTexture(Q,U.__webglTexture,n.TEXTURE0+W);const ke=i.get(te);if(te.version!==ke.__version||fe===!0){t.activeTexture(n.TEXTURE0+W);const Se=At.getPrimaries(At.workingColorSpace),Ve=A.colorSpace===Zi?null:At.getPrimaries(A.colorSpace),He=A.colorSpace===Zi||Se===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let _e=M(A.image,!1,r.maxTextureSize);_e=Tt(A,_e);const Pe=s.convert(A.format,A.colorSpace),Ke=s.convert(A.type);let Ne=m(A.internalFormat,Pe,Ke,A.colorSpace,A.isVideoTexture);I(Q,A);let Ae;const ht=A.mipmaps,k=A.isVideoTexture!==!0,ye=ke.__version===void 0||fe===!0,we=te.dataReady,Le=S(A,_e);if(A.isDepthTexture)Ne=v(A.format===ks,A.type),ye&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ne,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Ne,_e.width,_e.height,0,Pe,Ke,null));else if(A.isDataTexture)if(ht.length>0){k&&ye&&t.texStorage2D(n.TEXTURE_2D,Le,Ne,ht[0].width,ht[0].height);for(let ce=0,re=ht.length;ce<re;ce++)Ae=ht[ce],k?we&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ae.width,Ae.height,Pe,Ke,Ae.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,Ae.width,Ae.height,0,Pe,Ke,Ae.data);A.generateMipmaps=!1}else k?(ye&&t.texStorage2D(n.TEXTURE_2D,Le,Ne,_e.width,_e.height),we&&ue(A,_e,Pe,Ke)):t.texImage2D(n.TEXTURE_2D,0,Ne,_e.width,_e.height,0,Pe,Ke,_e.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ne,ht[0].width,ht[0].height,_e.depth);for(let ce=0,re=ht.length;ce<re;ce++)if(Ae=ht[ce],A.format!==qn)if(Pe!==null)if(k){if(we)if(A.layerUpdates.size>0){const Be=Wf(Ae.width,Ae.height,A.format,A.type);for(const lt of A.layerUpdates){const Pt=Ae.data.subarray(lt*Be/Ae.data.BYTES_PER_ELEMENT,(lt+1)*Be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,lt,Ae.width,Ae.height,1,Pe,Pt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ae.width,Ae.height,_e.depth,Pe,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,Ae.width,Ae.height,_e.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ae.width,Ae.height,_e.depth,Pe,Ke,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,Ae.width,Ae.height,_e.depth,0,Pe,Ke,Ae.data)}else{k&&ye&&t.texStorage2D(n.TEXTURE_2D,Le,Ne,ht[0].width,ht[0].height);for(let ce=0,re=ht.length;ce<re;ce++)Ae=ht[ce],A.format!==qn?Pe!==null?k?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ae.width,Ae.height,Pe,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ne,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?we&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ae.width,Ae.height,Pe,Ke,Ae.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,Ae.width,Ae.height,0,Pe,Ke,Ae.data)}else if(A.isDataArrayTexture)if(k){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ne,_e.width,_e.height,_e.depth),we)if(A.layerUpdates.size>0){const ce=Wf(_e.width,_e.height,A.format,A.type);for(const re of A.layerUpdates){const Be=_e.data.subarray(re*ce/_e.data.BYTES_PER_ELEMENT,(re+1)*ce/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,_e.width,_e.height,1,Pe,Ke,Be)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Pe,Ke,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,_e.width,_e.height,_e.depth,0,Pe,Ke,_e.data);else if(A.isData3DTexture)k?(ye&&t.texStorage3D(n.TEXTURE_3D,Le,Ne,_e.width,_e.height,_e.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Pe,Ke,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,_e.width,_e.height,_e.depth,0,Pe,Ke,_e.data);else if(A.isFramebufferTexture){if(ye)if(k)t.texStorage2D(n.TEXTURE_2D,Le,Ne,_e.width,_e.height);else{let ce=_e.width,re=_e.height;for(let Be=0;Be<Le;Be++)t.texImage2D(n.TEXTURE_2D,Be,Ne,ce,re,0,Pe,Ke,null),ce>>=1,re>>=1}}else if(ht.length>0){if(k&&ye){const ce=bt(ht[0]);t.texStorage2D(n.TEXTURE_2D,Le,Ne,ce.width,ce.height)}for(let ce=0,re=ht.length;ce<re;ce++)Ae=ht[ce],k?we&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Pe,Ke,Ae):t.texImage2D(n.TEXTURE_2D,ce,Ne,Pe,Ke,Ae);A.generateMipmaps=!1}else if(k){if(ye){const ce=bt(_e);t.texStorage2D(n.TEXTURE_2D,Le,Ne,ce.width,ce.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ke,_e)}else t.texImage2D(n.TEXTURE_2D,0,Ne,Pe,Ke,_e);g(A)&&p(Q),ke.__version=te.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function ee(U,A,W){if(A.image.length!==6)return;const Q=K(U,A),fe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);const te=i.get(fe);if(fe.version!==te.__version||Q===!0){t.activeTexture(n.TEXTURE0+W);const ke=At.getPrimaries(At.workingColorSpace),Se=A.colorSpace===Zi?null:At.getPrimaries(A.colorSpace),Ve=A.colorSpace===Zi||ke===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const He=A.isCompressedTexture||A.image[0].isCompressedTexture,_e=A.image[0]&&A.image[0].isDataTexture,Pe=[];for(let re=0;re<6;re++)!He&&!_e?Pe[re]=M(A.image[re],!0,r.maxCubemapSize):Pe[re]=_e?A.image[re].image:A.image[re],Pe[re]=Tt(A,Pe[re]);const Ke=Pe[0],Ne=s.convert(A.format,A.colorSpace),Ae=s.convert(A.type),ht=m(A.internalFormat,Ne,Ae,A.colorSpace),k=A.isVideoTexture!==!0,ye=te.__version===void 0||Q===!0,we=fe.dataReady;let Le=S(A,Ke);I(n.TEXTURE_CUBE_MAP,A);let ce;if(He){k&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ht,Ke.width,Ke.height);for(let re=0;re<6;re++){ce=Pe[re].mipmaps;for(let Be=0;Be<ce.length;Be++){const lt=ce[Be];A.format!==qn?Ne!==null?k?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,lt.width,lt.height,Ne,lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,ht,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,lt.width,lt.height,Ne,Ae,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,ht,lt.width,lt.height,0,Ne,Ae,lt.data)}}}else{if(ce=A.mipmaps,k&&ye){ce.length>0&&Le++;const re=bt(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ht,re.width,re.height)}for(let re=0;re<6;re++)if(_e){k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Pe[re].width,Pe[re].height,Ne,Ae,Pe[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ht,Pe[re].width,Pe[re].height,0,Ne,Ae,Pe[re].data);for(let Be=0;Be<ce.length;Be++){const Pt=ce[Be].image[re].image;k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Pt.width,Pt.height,Ne,Ae,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,ht,Pt.width,Pt.height,0,Ne,Ae,Pt.data)}}else{k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne,Ae,Pe[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ht,Ne,Ae,Pe[re]);for(let Be=0;Be<ce.length;Be++){const lt=ce[Be];k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Ne,Ae,lt.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,ht,Ne,Ae,lt.image[re])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),te.__version=fe.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function me(U,A,W,Q,fe,te){const ke=s.convert(W.format,W.colorSpace),Se=s.convert(W.type),Ve=m(W.internalFormat,ke,Se,W.colorSpace),He=i.get(A),_e=i.get(W);if(_e.__renderTarget=A,!He.__hasExternalTextures){const Pe=Math.max(1,A.width>>te),Ke=Math.max(1,A.height>>te);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,te,Ve,Pe,Ke,A.depth,0,ke,Se,null):t.texImage2D(fe,te,Ve,Pe,Ke,0,ke,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,fe,_e.__webglTexture,0,_t(A)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,fe,_e.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(U,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){const Q=A.depthTexture,fe=Q&&Q.isDepthTexture?Q.type:null,te=v(A.stencilBuffer,fe),ke=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=_t(A);se(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,te,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,te,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,U)}else{const Q=A.textures;for(let fe=0;fe<Q.length;fe++){const te=Q[fe],ke=s.convert(te.format,te.colorSpace),Se=s.convert(te.type),Ve=m(te.internalFormat,ke,Se,te.colorSpace),He=_t(A);W&&se(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ve,A.width,A.height):se(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,Ve,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ve,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(A.depthTexture);Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);const fe=Q.__webglTexture,te=_t(A);if(A.depthTexture.format===Bs)se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(A.depthTexture.format===ks)se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Ze(U){const A=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const Q=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){const fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",fe)};Q.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=Q}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Q=U.texture.mipmaps;Q&&Q.length>0?Te(A.__webglFramebuffer[0],U):Te(A.__webglFramebuffer,U)}else if(W){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=n.createRenderbuffer(),Me(A.__webglDepthbuffer[Q],U,!1);else{const fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,te)}}else{const Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Me(A.__webglDepthbuffer,U,!1);else{const fe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(U,A,W){const Q=i.get(U);A!==void 0&&me(Q.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ze(U)}function N(U){const A=U.texture,W=i.get(U),Q=i.get(A);U.addEventListener("dispose",w);const fe=U.textures,te=U.isWebGLCubeRenderTarget===!0,ke=fe.length>1;if(ke||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=A.version,o.memory.textures++),te){W.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[Se]=[];for(let Ve=0;Ve<A.mipmaps.length;Ve++)W.__webglFramebuffer[Se][Ve]=n.createFramebuffer()}else W.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let Se=0;Se<A.mipmaps.length;Se++)W.__webglFramebuffer[Se]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ke)for(let Se=0,Ve=fe.length;Se<Ve;Se++){const He=i.get(fe[Se]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&se(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<fe.length;Se++){const Ve=fe[Se];W.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);const He=s.convert(Ve.format,Ve.colorSpace),_e=s.convert(Ve.type),Pe=m(Ve.internalFormat,He,_e,Ve.colorSpace,U.isXRRenderTarget===!0),Ke=_t(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Pe,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),I(n.TEXTURE_CUBE_MAP,A);for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ve=0;Ve<A.mipmaps.length;Ve++)me(W.__webglFramebuffer[Se][Ve],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve);else me(W.__webglFramebuffer[Se],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Se=0,Ve=fe.length;Se<Ve;Se++){const He=fe[Se],_e=i.get(He);let Pe=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,_e.__webglTexture),I(Pe,He),me(W.__webglFramebuffer,U,He,n.COLOR_ATTACHMENT0+Se,Pe,0),g(He)&&p(Pe)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Se=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,Q.__webglTexture),I(Se,A),A.mipmaps&&A.mipmaps.length>0)for(let Ve=0;Ve<A.mipmaps.length;Ve++)me(W.__webglFramebuffer[Ve],U,A,n.COLOR_ATTACHMENT0,Se,Ve);else me(W.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,Se,0);g(A)&&p(Se),t.unbindTexture()}U.depthBuffer&&Ze(U)}function $e(U){const A=U.textures;for(let W=0,Q=A.length;W<Q;W++){const fe=A[W];if(g(fe)){const te=_(U),ke=i.get(fe).__webglTexture;t.bindTexture(te,ke),p(te),t.unbindTexture()}}}const Fe=[],Ue=[];function xe(U){if(U.samples>0){if(se(U)===!1){const A=U.textures,W=U.width,Q=U.height;let fe=n.COLOR_BUFFER_BIT;const te=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(U),Se=A.length>1;if(Se)for(let He=0;He<A.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const Ve=U.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let He=0;He<A.length;He++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[He]);const _e=i.get(A[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,fe,n.NEAREST),l===!0&&(Fe.length=0,Ue.length=0,Fe.push(n.COLOR_ATTACHMENT0+He),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Fe.push(te),Ue.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let He=0;He<A.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,ke.__webglColorRenderbuffer[He]);const _e=i.get(A[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function _t(U){return Math.min(r.maxSamples,U.samples)}function se(U){const A=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(U){const A=o.render.frame;u.get(U)!==A&&(u.set(U,A),U.update())}function Tt(U,A){const W=U.colorSpace,Q=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==ts&&W!==Zi&&(At.getTransfer(W)===Nt?(Q!==qn||fe!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function bt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Ge,this.setupRenderTarget=N,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se}function $p(n,e){function t(i,r=Zi){let s;const o=At.getTransfer(r);if(i===vi)return n.UNSIGNED_BYTE;if(i===lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return n.BYTE;if(i===sh)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===ac)return n.INT;if(i===br)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===as)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===qn)return n.RGBA;if(i===Bs)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===ia)return n.RED;if(i===uc)return n.RED_INTEGER;if(i===uh)return n.RG;if(i===hc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===wo||i===To||i===Ao||i===Ro)if(o===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===_l||i===yl||i===Ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===bl||i===El)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Sl||i===bl)return o===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===El)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wl||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Dl||i===Il||i===Ul||i===Nl||i===Fl||i===zl||i===Ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===kl||i===Vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bl)return o===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Gl||i===Wl||i===Xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`;class k_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new An({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V_ extends ls{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,x=null;const M=typeof XRWebGLBinding<"u",g=new k_,p={},_=t.getContextAttributes();let m=null,v=null;const S=[],E=[],w=new Ce;let R=null;const y=new Wn;y.viewport=new qt;const b=new Wn;b.viewport=new qt;const T=[y,b],C=new qp;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=S[q];return ee===void 0&&(ee=new tl,S[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=S[q];return ee===void 0&&(ee=new tl,S[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=S[q];return ee===void 0&&(ee=new tl,S[q]=ee),ee.getHandSpace()};function L(q){const ee=E.indexOf(q.inputSource);if(ee===-1)return;const me=S[ee];me!==void 0&&(me.update(q.inputSource,q.frame,c||o),me.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",X);for(let q=0;q<S.length;q++){const ee=E[q];ee!==null&&(E[q]=null,S[q].disconnect(ee))}D=null,O=null,g.reset();for(const q in p)delete p[q];e.setRenderTarget(m),h=null,d=null,f=null,r=null,v=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Me=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?ks:Bs,Me=_.stencil?Os:br);const Ze={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new wr(d.textureWidth,d.textureHeight,{format:qn,type:vi,depthTexture:new Mh(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new wr(h.framebufferWidth,h.framebufferHeight,{format:qn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let ee=0;ee<q.removed.length;ee++){const me=q.removed[ee],Me=E.indexOf(me);Me>=0&&(E[Me]=null,S[Me].disconnect(me))}for(let ee=0;ee<q.added.length;ee++){const me=q.added[ee];let Me=E.indexOf(me);if(Me===-1){for(let Ze=0;Ze<S.length;Ze++)if(Ze>=E.length){E.push(me),Me=Ze;break}else if(E[Ze]===null){E[Ze]=me,Me=Ze;break}if(Me===-1)break}const Te=S[Me];Te&&Te.connect(me)}}const B=new z,$=new z;function oe(q,ee,me){B.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(me.matrixWorld);const Me=B.distanceTo($),Te=ee.projectionMatrix.elements,Ze=me.projectionMatrix.elements,Ge=Te[14]/(Te[10]-1),N=Te[14]/(Te[10]+1),$e=(Te[9]+1)/Te[5],Fe=(Te[9]-1)/Te[5],Ue=(Te[8]-1)/Te[0],xe=(Ze[8]+1)/Ze[0],_t=Ge*Ue,se=Ge*xe,qe=Me/(-Ue+xe),Tt=qe*-Ue;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Tt),q.translateZ(qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Te[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const bt=Ge+qe,U=N+qe,A=_t-Tt,W=se+(Me-Tt),Q=$e*N/U*bt,fe=Fe*N/U*bt;q.projectionMatrix.makePerspective(A,W,Q,fe,bt,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function G(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ee=q.near,me=q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(me=g.depthFar)),C.near=b.near=y.near=ee,C.far=b.far=y.far=me,(D!==C.near||O!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,O=C.far),C.layers.mask=q.layers.mask|6,y.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;const Me=q.parent,Te=C.cameras;G(C,Me);for(let Ze=0;Ze<Te.length;Ze++)G(Te[Ze],Me);Te.length===2?oe(C,y,b):C.projectionMatrix.copy(y.projectionMatrix),I(q,C,Me)};function I(q,ee,me){me===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(q){return p[q]};let K=null;function he(q,ee){if(u=ee.getViewerPose(c||o),x=ee,u!==null){const me=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Me=!1;me.length!==C.cameras.length&&(C.cameras.length=0,Me=!0);for(let N=0;N<me.length;N++){const $e=me[N];let Fe=null;if(h!==null)Fe=h.getViewport($e);else{const xe=f.getViewSubImage(d,$e);Fe=xe.viewport,N===0&&(e.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(v))}let Ue=T[N];Ue===void 0&&(Ue=new Wn,Ue.layers.enable(N),Ue.viewport=new qt,T[N]=Ue),Ue.matrix.fromArray($e.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray($e.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),N===0&&(C.matrix.copy(Ue.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Me===!0&&C.cameras.push(Ue)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const N=f.getDepthInformation(me[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(Te&&Te.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<me.length;N++){const $e=me[N].camera;if($e){let Fe=p[$e];Fe||(Fe=new Sh,p[$e]=Fe);const Ue=f.getCameraImage($e);Fe.sourceTexture=Ue}}}}for(let me=0;me<S.length;me++){const Me=E[me],Te=S[me];Me!==null&&Te!==void 0&&Te.update(Me,ee,c||o)}K&&K(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),x=null}const ue=new Yp;ue.setAnimationLoop(he),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const kr=new _n,H_=new It;function G_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ep(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,m,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),M(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,m):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),m=_.envMap,v=_.envMapRotation;m&&(g.envMap.value=m,kr.copy(v),kr.x*=-1,kr.y*=-1,kr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),g.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(kr)),g.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,m){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=m*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function W_(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,m){const v=m.program;i.uniformBlockBinding(_,v)}function c(_,m){let v=r[_.id];v===void 0&&(x(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",g));const S=m.program;i.updateUBOMapping(_,S);const E=e.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function u(_){const m=f();_.__bindingPointIndex=m;const v=n.createBuffer(),S=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const m=r[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let E=0,w=v.length;E<w;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,b=R.length;y<b;y++){const T=R[y];if(h(T,E,y,S)===!0){const C=T.__offset,D=Array.isArray(T.value)?T.value:[T.value];let O=0;for(let L=0;L<D.length;L++){const F=D[L],X=M(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,C+O,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,m,v,S){const E=_.value,w=m+"_"+v;if(S[w]===void 0)return typeof E=="number"||typeof E=="boolean"?S[w]=E:S[w]=E.clone(),!0;{const R=S[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return S[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function x(_){const m=_.uniforms;let v=0;const S=16;for(let w=0,R=m.length;w<R;w++){const y=Array.isArray(m[w])?m[w]:[m[w]];for(let b=0,T=y.length;b<T;b++){const C=y[b],D=Array.isArray(C.value)?C.value:[C.value];for(let O=0,L=D.length;O<L;O++){const F=D[O],X=M(F),B=v%S,$=B%X.boundary,oe=B+$;v+=$,oe!==0&&S-oe<X.storage&&(v+=S-oe),C.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=X.storage}}}const E=v%S;return E>0&&(v+=S-E),_.__size=v,_.__cache={},this}function M(_){const m={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(m.boundary=4,m.storage=4):_.isVector2?(m.boundary=8,m.storage=8):_.isVector3||_.isColor?(m.boundary=16,m.storage=12):_.isVector4?(m.boundary=16,m.storage=16):_.isMatrix3?(m.boundary=48,m.storage=48):_.isMatrix4?(m.boundary=64,m.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),m}function g(_){const m=_.target;m.removeEventListener("dispose",g);const v=o.indexOf(m.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function p(){for(const _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Qp{constructor(e={}){const{canvas:t=xp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const _=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=En;let E=0,w=0,R=null,y=-1,b=null;const T=new qt,C=new qt;let D=null;const O=new tt(0);let L=0,F=t.width,X=t.height,B=1,$=null,oe=null;const G=new qt(0,0,F,X),I=new qt(0,0,F,X);let K=!1;const he=new gc;let ue=!1,q=!1;const ee=new It,me=new z,Me=new qt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function Ge(){return R===null?B:1}let N=i;function $e(P,V){return t.getContext(P,V)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ce,!1),N===null){const V="webgl2";if(N=$e(V,P),N===null)throw $e(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Fe,Ue,xe,_t,se,qe,Tt,bt,U,A,W,Q,fe,te,ke,Se,Ve,He,_e,Pe,Ke,Ne,Ae,ht;function k(){Fe=new nx(N),Fe.init(),Ne=new $p(N,Fe),Ue=new Zv(N,Fe,e,Ne),xe=new F_(N,Fe),Ue.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),_t=new sx(N),se=new b_,qe=new z_(N,Fe,xe,se,Ue,Ne,_t),Tt=new Kv(v),bt=new tx(v),U=new hg(N),Ae=new Yv(N,U),A=new ix(N,U,_t,Ae),W=new ax(N,A,U,_t),_e=new ox(N,Ue,qe),Se=new Jv(se),Q=new S_(v,Tt,bt,Fe,Ue,Ae,Se),fe=new G_(v,se),te=new w_,ke=new L_(Fe),He=new qv(v,Tt,bt,xe,W,h,l),Ve=new U_(v,W,Ue),ht=new W_(N,_t,Ue,xe),Pe=new jv(N,Fe,_t),Ke=new rx(N,Fe,_t),_t.programs=Q.programs,v.capabilities=Ue,v.extensions=Fe,v.properties=se,v.renderLists=te,v.shadowMap=Ve,v.state=xe,v.info=_t}k();const ye=new V_(v,N);this.xr=ye,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=Fe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Fe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(F,X,!1))},this.getSize=function(P){return P.set(F,X)},this.setSize=function(P,V,j=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,X=V,t.width=Math.floor(P*B),t.height=Math.floor(V*B),j===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(F*B,X*B).floor()},this.setDrawingBufferSize=function(P,V,j){F=P,X=V,B=j,t.width=Math.floor(P*j),t.height=Math.floor(V*j),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(G)},this.setViewport=function(P,V,j,Z){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,V,j,Z),xe.viewport(T.copy(G).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(I)},this.setScissor=function(P,V,j,Z){P.isVector4?I.set(P.x,P.y,P.z,P.w):I.set(P,V,j,Z),xe.scissor(C.copy(I).multiplyScalar(B).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){xe.setScissorTest(K=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,j=!0){let Z=0;if(P){let H=!1;if(R!==null){const ge=R.texture.format;H=ge===fc||ge===hc||ge===uc}if(H){const ge=R.texture.type,De=ge===vi||ge===br||ge===zs||ge===Os||ge===lc||ge===cc,ze=He.getClearColor(),Oe=He.getClearAlpha(),Ye=ze.r,it=ze.g,Je=ze.b;De?(x[0]=Ye,x[1]=it,x[2]=Je,x[3]=Oe,N.clearBufferuiv(N.COLOR,0,x)):(M[0]=Ye,M[1]=it,M[2]=Je,M[3]=Oe,N.clearBufferiv(N.COLOR,0,M))}else Z|=N.COLOR_BUFFER_BIT}V&&(Z|=N.DEPTH_BUFFER_BIT),j&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),He.dispose(),te.dispose(),ke.dispose(),se.dispose(),Tt.dispose(),bt.dispose(),W.dispose(),Ae.dispose(),ht.dispose(),Q.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Rn),ye.removeEventListener("sessionend",Pr),Cn.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const P=_t.autoReset,V=Ve.enabled,j=Ve.autoUpdate,Z=Ve.needsUpdate,H=Ve.type;k(),_t.autoReset=P,Ve.enabled=V,Ve.autoUpdate=j,Ve.needsUpdate=Z,Ve.type=H}function ce(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function re(P){const V=P.target;V.removeEventListener("dispose",re),Be(V)}function Be(P){lt(P),se.remove(P)}function lt(P){const V=se.get(P).programs;V!==void 0&&(V.forEach(function(j){Q.releaseProgram(j)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,j,Z,H,ge){V===null&&(V=Te);const De=H.isMesh&&H.matrixWorld.determinant()<0,ze=lr(P,V,j,Z,H);xe.setMaterial(Z,De);let Oe=j.index,Ye=1;if(Z.wireframe===!0){if(Oe=A.getWireframeAttribute(j),Oe===void 0)return;Ye=2}const it=j.drawRange,Je=j.attributes.position;let ne=it.start*Ye,ae=(it.start+it.count)*Ye;ge!==null&&(ne=Math.max(ne,ge.start*Ye),ae=Math.min(ae,(ge.start+ge.count)*Ye)),Oe!==null?(ne=Math.max(ne,0),ae=Math.min(ae,Oe.count)):Je!=null&&(ne=Math.max(ne,0),ae=Math.min(ae,Je.count));const ve=ae-ne;if(ve<0||ve===1/0)return;Ae.setup(H,Z,ze,j,Oe);let Y,pe=Pe;if(Oe!==null&&(Y=U.get(Oe),pe=Ke,pe.setIndex(Y)),H.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*Ge()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(H.isLine){let be=Z.linewidth;be===void 0&&(be=1),xe.setLineWidth(be*Ge()),H.isLineSegments?pe.setMode(N.LINES):H.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else H.isPoints?pe.setMode(N.POINTS):H.isSprite&&pe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const be=H._multiDrawStarts,Et=H._multiDrawCounts,ct=H._multiDrawCount,je=Oe?U.get(Oe).bytesPerElement:1,nt=se.get(Z).currentProgram.getUniforms();for(let rt=0;rt<ct;rt++)nt.setValue(N,"_gl_DrawID",rt),pe.render(be[rt]/je,Et[rt])}else if(H.isInstancedMesh)pe.renderInstances(ne,ve,H.count);else if(j.isInstancedBufferGeometry){const be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Et=Math.min(j.instanceCount,be);pe.renderInstances(ne,ve,Et)}else pe.render(ne,ve)};function Pt(P,V,j){P.transparent===!0&&P.side===Kt&&P.forceSinglePass===!1?(P.side=Zt,P.needsUpdate=!0,zn(P,V,j),P.side=tr,P.needsUpdate=!0,zn(P,V,j),P.side=Kt):zn(P,V,j)}this.compile=function(P,V,j=null){j===null&&(j=P),p=ke.get(j),p.init(V),m.push(p),j.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),P!==j&&P.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Z=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ge=H.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){const ze=ge[De];Pt(ze,j,H),Z.add(ze)}else Pt(ge,j,H),Z.add(ge)}),p=m.pop(),Z},this.compileAsync=function(P,V,j=null){const Z=this.compile(P,V,j);return new Promise(H=>{function ge(){if(Z.forEach(function(De){se.get(De).currentProgram.isReady()&&Z.delete(De)}),Z.size===0){H(P);return}setTimeout(ge,10)}Fe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let mt=null;function Mn(P){mt&&mt(P)}function Rn(){Cn.stop()}function Pr(){Cn.start()}const Cn=new Yp;Cn.setAnimationLoop(Mn),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(P){mt=P,ye.setAnimationLoop(P),P===null?Cn.stop():Cn.start()},ye.addEventListener("sessionstart",Rn),ye.addEventListener("sessionend",Pr),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,V,R),p=ke.get(P,m.length),p.init(V),m.push(p),ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),he.setFromProjectionMatrix(ee,pi,V.reversedDepth),q=this.localClippingEnabled,ue=Se.init(this.clippingPlanes,q),g=te.get(P,_.length),g.init(),_.push(g),ye.enabled===!0&&ye.isPresenting===!0){const ge=v.xr.getDepthSensingMesh();ge!==null&&Si(ge,V,-1/0,v.sortObjects)}Si(P,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort($,oe),Ze=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ze&&He.addToRenderList(g,P),this.info.render.frame++,ue===!0&&Se.beginShadows();const j=p.state.shadowsArray;Ve.render(j,P,V),ue===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,H=g.transmissive;if(p.setupLights(),V.isArrayCamera){const ge=V.cameras;if(H.length>0)for(let De=0,ze=ge.length;De<ze;De++){const Oe=ge[De];eo(Z,H,P,Oe)}Ze&&He.render(P);for(let De=0,ze=ge.length;De<ze;De++){const Oe=ge[De];Qs(g,P,Oe,Oe.viewport)}}else H.length>0&&eo(Z,H,P,V),Ze&&He.render(P),Qs(g,P,V);R!==null&&w===0&&(qe.updateMultisampleRenderTarget(R),qe.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(v,P,V),Ae.resetDefaultState(),y=-1,b=null,m.pop(),m.length>0?(p=m[m.length-1],ue===!0&&Se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Si(P,V,j,Z){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||he.intersectsSprite(P)){Z&&Me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);const De=W.update(P),ze=P.material;ze.visible&&g.push(P,De,ze,j,Me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||he.intersectsObject(P))){const De=W.update(P),ze=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Me.copy(P.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Me.copy(De.boundingSphere.center)),Me.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(ze)){const Oe=De.groups;for(let Ye=0,it=Oe.length;Ye<it;Ye++){const Je=Oe[Ye],ne=ze[Je.materialIndex];ne&&ne.visible&&g.push(P,De,ne,j,Me.z,Je)}}else ze.visible&&g.push(P,De,ze,j,Me.z,null)}}const ge=P.children;for(let De=0,ze=ge.length;De<ze;De++)Si(ge[De],V,j,Z)}function Qs(P,V,j,Z){const H=P.opaque,ge=P.transmissive,De=P.transparent;p.setupLightsView(j),ue===!0&&Se.setGlobalState(v.clippingPlanes,j),Z&&xe.viewport(T.copy(Z)),H.length>0&&ar(H,V,j),ge.length>0&&ar(ge,V,j),De.length>0&&ar(De,V,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function eo(P,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new wr(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?as:vi,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const ge=p.state.transmissionRenderTarget[Z.id],De=Z.viewport||T;ge.setSize(De.z*v.transmissionResolutionScale,De.w*v.transmissionResolutionScale);const ze=v.getRenderTarget(),Oe=v.getActiveCubeFace(),Ye=v.getActiveMipmapLevel();v.setRenderTarget(ge),v.getClearColor(O),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&He.render(j);const it=v.toneMapping;v.toneMapping=Qi;const Je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ue===!0&&Se.setGlobalState(v.clippingPlanes,Z),ar(P,j,Z),qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ae=0,ve=V.length;ae<ve;ae++){const Y=V[ae],pe=Y.object,be=Y.geometry,Et=Y.material,ct=Y.group;if(Et.side===Kt&&pe.layers.test(Z.layers)){const je=Et.side;Et.side=Zt,Et.needsUpdate=!0,Ic(pe,j,Z,be,Et,ct),Et.side=je,Et.needsUpdate=!0,ne=!0}}ne===!0&&(qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge))}v.setRenderTarget(ze,Oe,Ye),v.setClearColor(O,L),Je!==void 0&&(Z.viewport=Je),v.toneMapping=it}function ar(P,V,j){const Z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ge=P.length;H<ge;H++){const De=P[H],ze=De.object,Oe=De.geometry,Ye=De.group;let it=De.material;it.allowOverride===!0&&Z!==null&&(it=Z),ze.layers.test(j.layers)&&Ic(ze,V,j,Oe,it,Ye)}}function Ic(P,V,j,Z,H,ge){P.onBeforeRender(v,V,j,Z,H,ge),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(v,V,j,Z,P,ge),H.transparent===!0&&H.side===Kt&&H.forceSinglePass===!1?(H.side=Zt,H.needsUpdate=!0,v.renderBufferDirect(j,V,Z,H,P,ge),H.side=tr,H.needsUpdate=!0,v.renderBufferDirect(j,V,Z,H,P,ge),H.side=Kt):v.renderBufferDirect(j,V,Z,H,P,ge),P.onAfterRender(v,V,j,Z,H,ge)}function zn(P,V,j){V.isScene!==!0&&(V=Te);const Z=se.get(P),H=p.state.lights,ge=p.state.shadowsArray,De=H.state.version,ze=Q.getParameters(P,H.state,ge,V,j),Oe=Q.getProgramCacheKey(ze);let Ye=Z.programs;Z.environment=P.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(P.isMeshStandardMaterial?bt:Tt).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Ye===void 0&&(P.addEventListener("dispose",re),Ye=new Map,Z.programs=Ye);let it=Ye.get(Oe);if(it!==void 0){if(Z.currentProgram===it&&Z.lightsStateVersion===De)return no(P,ze),it}else ze.uniforms=Q.getUniforms(P),P.onBeforeCompile(ze,v),it=Q.acquireProgram(ze,Oe),Ye.set(Oe,it),Z.uniforms=ze.uniforms;const Je=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=Se.uniform),no(P,ze),Z.needsLights=cr(P),Z.lightsStateVersion=De,Z.needsLights&&(Je.ambientLightColor.value=H.state.ambient,Je.lightProbe.value=H.state.probe,Je.directionalLights.value=H.state.directional,Je.directionalLightShadows.value=H.state.directionalShadow,Je.spotLights.value=H.state.spot,Je.spotLightShadows.value=H.state.spotShadow,Je.rectAreaLights.value=H.state.rectArea,Je.ltc_1.value=H.state.rectAreaLTC1,Je.ltc_2.value=H.state.rectAreaLTC2,Je.pointLights.value=H.state.point,Je.pointLightShadows.value=H.state.pointShadow,Je.hemisphereLights.value=H.state.hemi,Je.directionalShadowMap.value=H.state.directionalShadowMap,Je.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Je.spotShadowMap.value=H.state.spotShadowMap,Je.spotLightMatrix.value=H.state.spotLightMatrix,Je.spotLightMap.value=H.state.spotLightMap,Je.pointShadowMap.value=H.state.pointShadowMap,Je.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=it,Z.uniformsList=null,it}function to(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=il.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function no(P,V){const j=se.get(P);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function lr(P,V,j,Z,H){V.isScene!==!0&&(V=Te),qe.resetTextureUnits();const ge=V.fog,De=Z.isMeshStandardMaterial?V.environment:null,ze=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ts,Oe=(Z.isMeshStandardMaterial?bt:Tt).get(Z.envMap||De),Ye=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Je=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,ae=!!j.morphAttributes.color;let ve=Qi;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=v.toneMapping);const Y=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pe=Y!==void 0?Y.length:0,be=se.get(Z),Et=p.state.lights;if(ue===!0&&(q===!0||P!==b)){const Ut=P===b&&Z.id===y;Se.setState(Z,P,Ut)}let ct=!1;Z.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Et.state.version||be.outputColorSpace!==ze||H.isBatchedMesh&&be.batching===!1||!H.isBatchedMesh&&be.batching===!0||H.isBatchedMesh&&be.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&be.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&be.instancing===!1||!H.isInstancedMesh&&be.instancing===!0||H.isSkinnedMesh&&be.skinning===!1||!H.isSkinnedMesh&&be.skinning===!0||H.isInstancedMesh&&be.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&be.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&be.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&be.instancingMorph===!1&&H.morphTexture!==null||be.envMap!==Oe||Z.fog===!0&&be.fog!==ge||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Se.numPlanes||be.numIntersection!==Se.numIntersection)||be.vertexAlphas!==Ye||be.vertexTangents!==it||be.morphTargets!==Je||be.morphNormals!==ne||be.morphColors!==ae||be.toneMapping!==ve||be.morphTargetsCount!==pe)&&(ct=!0):(ct=!0,be.__version=Z.version);let je=be.currentProgram;ct===!0&&(je=zn(Z,V,H));let nt=!1,rt=!1,gt=!1;const ft=je.getUniforms(),wt=be.uniforms;if(xe.useProgram(je.program)&&(nt=!0,rt=!0,gt=!0),Z.id!==y&&(y=Z.id,rt=!0),nt||b!==P){xe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ft.setValue(N,"projectionMatrix",P.projectionMatrix),ft.setValue(N,"viewMatrix",P.matrixWorldInverse);const dn=ft.map.cameraPosition;dn!==void 0&&dn.setValue(N,me.setFromMatrixPosition(P.matrixWorld)),Ue.logarithmicDepthBuffer&&ft.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,rt=!0,gt=!0)}if(H.isSkinnedMesh){ft.setOptional(N,H,"bindMatrix"),ft.setOptional(N,H,"bindMatrixInverse");const Ut=H.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ft.setValue(N,"boneTexture",Ut.boneTexture,qe))}H.isBatchedMesh&&(ft.setOptional(N,H,"batchingTexture"),ft.setValue(N,"batchingTexture",H._matricesTexture,qe),ft.setOptional(N,H,"batchingIdTexture"),ft.setValue(N,"batchingIdTexture",H._indirectTexture,qe),ft.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ft.setValue(N,"batchingColorTexture",H._colorsTexture,qe));const zt=j.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&_e.update(H,j,je),(rt||be.receiveShadow!==H.receiveShadow)&&(be.receiveShadow=H.receiveShadow,ft.setValue(N,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(wt.envMap.value=Oe,wt.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(wt.envMapIntensity.value=V.environmentIntensity),rt&&(ft.setValue(N,"toneMappingExposure",v.toneMappingExposure),be.needsLights&&Lr(wt,gt),ge&&Z.fog===!0&&fe.refreshFogUniforms(wt,ge),fe.refreshMaterialUniforms(wt,Z,B,X,p.state.transmissionRenderTarget[P.id]),il.upload(N,to(be),wt,qe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(il.upload(N,to(be),wt,qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(N,"center",H.center),ft.setValue(N,"modelViewMatrix",H.modelViewMatrix),ft.setValue(N,"normalMatrix",H.normalMatrix),ft.setValue(N,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ut=Z.uniformsGroups;for(let dn=0,Ir=Ut.length;dn<Ir;dn++){const si=Ut[dn];ht.update(si,je),ht.bind(si,je)}}return je}function Lr(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function cr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,V,j){const Z=se.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),se.get(P.texture).__webglTexture=V,se.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const j=se.get(P);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0};const Hi=N.createFramebuffer();this.setRenderTarget=function(P,V=0,j=0){R=P,E=V,w=j;let Z=!0,H=null,ge=!1,De=!1;if(P){const Oe=se.get(P);if(Oe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Oe.__webglFramebuffer===void 0)qe.setupRenderTarget(P);else if(Oe.__hasExternalTextures)qe.rebindTextures(P,se.get(P.texture).__webglTexture,se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Je=P.depthTexture;if(Oe.__boundDepthTexture!==Je){if(Je!==null&&se.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(P)}}const Ye=P.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(De=!0);const it=se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[V])?H=it[V][j]:H=it[V],ge=!0):P.samples>0&&qe.useMultisampledRTT(P)===!1?H=se.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?H=it[j]:H=it,T.copy(P.viewport),C.copy(P.scissor),D=P.scissorTest}else T.copy(G).multiplyScalar(B).floor(),C.copy(I).multiplyScalar(B).floor(),D=K;if(j!==0&&(H=Hi),xe.bindFramebuffer(N.FRAMEBUFFER,H)&&Z&&xe.drawBuffers(P,H),xe.viewport(T),xe.scissor(C),xe.setScissorTest(D),ge){const Oe=se.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Oe.__webglTexture,j)}else if(De){const Oe=V;for(let Ye=0;Ye<P.textures.length;Ye++){const it=se.get(P.textures[Ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ye,it.__webglTexture,j,Oe)}}else if(P!==null&&j!==0){const Oe=se.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(P,V,j,Z,H,ge,De,ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){xe.bindFramebuffer(N.FRAMEBUFFER,Oe);try{const Ye=P.textures[ze],it=Ye.format,Je=Ye.type;if(!Ue.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Z&&j>=0&&j<=P.height-H&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels(V,j,Z,H,Ne.convert(it),Ne.convert(Je),ge))}finally{const Ye=R!==null?se.get(R).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,V,j,Z,H,ge,De,ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe)if(V>=0&&V<=P.width-Z&&j>=0&&j<=P.height-H){xe.bindFramebuffer(N.FRAMEBUFFER,Oe);const Ye=P.textures[ze],it=Ye.format,Je=Ye.type;if(!Ue.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels(V,j,Z,H,Ne.convert(it),Ne.convert(Je),0);const ae=R!==null?se.get(R).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,ae);const ve=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await u0(N,ve,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.deleteBuffer(ne),N.deleteSync(ve),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,j=0){const Z=Math.pow(2,-j),H=Math.floor(P.image.width*Z),ge=Math.floor(P.image.height*Z),De=V!==null?V.x:0,ze=V!==null?V.y:0;qe.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,De,ze,H,ge),xe.unbindTexture()};const Dr=N.createFramebuffer(),io=N.createFramebuffer();this.copyTextureToTexture=function(P,V,j=null,Z=null,H=0,ge=null){ge===null&&(H!==0?(Go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=H,H=0):ge=0);let De,ze,Oe,Ye,it,Je,ne,ae,ve;const Y=P.isCompressedTexture?P.mipmaps[ge]:P.image;if(j!==null)De=j.max.x-j.min.x,ze=j.max.y-j.min.y,Oe=j.isBox3?j.max.z-j.min.z:1,Ye=j.min.x,it=j.min.y,Je=j.isBox3?j.min.z:0;else{const zt=Math.pow(2,-H);De=Math.floor(Y.width*zt),ze=Math.floor(Y.height*zt),P.isDataArrayTexture?Oe=Y.depth:P.isData3DTexture?Oe=Math.floor(Y.depth*zt):Oe=1,Ye=0,it=0,Je=0}Z!==null?(ne=Z.x,ae=Z.y,ve=Z.z):(ne=0,ae=0,ve=0);const pe=Ne.convert(V.format),be=Ne.convert(V.type);let Et;V.isData3DTexture?(qe.setTexture3D(V,0),Et=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(qe.setTexture2DArray(V,0),Et=N.TEXTURE_2D_ARRAY):(qe.setTexture2D(V,0),Et=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);const ct=N.getParameter(N.UNPACK_ROW_LENGTH),je=N.getParameter(N.UNPACK_IMAGE_HEIGHT),nt=N.getParameter(N.UNPACK_SKIP_PIXELS),rt=N.getParameter(N.UNPACK_SKIP_ROWS),gt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Y.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Y.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);const ft=P.isDataArrayTexture||P.isData3DTexture,wt=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const zt=se.get(P),Ut=se.get(V),dn=se.get(zt.__renderTarget),Ir=se.get(Ut.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ir.__webglFramebuffer);for(let si=0;si<Oe;si++)ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,se.get(P).__webglTexture,H,Je+si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,se.get(V).__webglTexture,ge,ve+si)),N.blitFramebuffer(Ye,it,De,ze,ne,ae,De,ze,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||P.isRenderTargetTexture||se.has(P)){const zt=se.get(P),Ut=se.get(V);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Dr),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,io);for(let dn=0;dn<Oe;dn++)ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,H,Je+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,H),wt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.__webglTexture,ge,ve+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,ge),H!==0?N.blitFramebuffer(Ye,it,De,ze,ne,ae,De,ze,N.COLOR_BUFFER_BIT,N.NEAREST):wt?N.copyTexSubImage3D(Et,ge,ne,ae,ve+dn,Ye,it,De,ze):N.copyTexSubImage2D(Et,ge,ne,ae,Ye,it,De,ze);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else wt?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Et,ge,ne,ae,ve,De,ze,Oe,pe,be,Y.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,ge,ne,ae,ve,De,ze,Oe,pe,Y.data):N.texSubImage3D(Et,ge,ne,ae,ve,De,ze,Oe,pe,be,Y):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,ne,ae,De,ze,pe,be,Y.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,ne,ae,Y.width,Y.height,pe,Y.data):N.texSubImage2D(N.TEXTURE_2D,ge,ne,ae,De,ze,pe,be,Y);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),N.pixelStorei(N.UNPACK_SKIP_PIXELS,nt),N.pixelStorei(N.UNPACK_SKIP_ROWS,rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,gt),ge===0&&V.generateMipmaps&&N.generateMipmap(Et),xe.unbindTexture()},this.initRenderTarget=function(P){se.get(P).__webglFramebuffer===void 0&&qe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?qe.setTextureCube(P,0):P.isData3DTexture?qe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?qe.setTexture2DArray(P,0):qe.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,xe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const X_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:np,AddEquation:vr,AddOperation:$d,AdditiveBlending:nr,AgXToneMapping:rp,AlphaFormat:lh,AlwaysCompare:gp,AlwaysDepth:zo,AlwaysStencilFunc:Uu,ArcCurve:Dp,ArrayCamera:qp,BackSide:Zt,BasicDepthPacking:ap,Box3:Rr,BoxGeometry:Vi,BufferAttribute:xn,BufferGeometry:Ct,ByteType:rh,Cache:nl,Camera:xh,CanvasTexture:Lp,CatmullRomCurve3:Gs,CineonToneMapping:tp,CircleGeometry:sa,ClampToEdgeWrapping:xr,Color:tt,ColorManagement:At,ConeGeometry:_c,ConstantAlphaFactor:Zd,ConstantColorFactor:Yd,CubeCamera:Tp,CubeReflectionMapping:Qr,CubeRefractionMapping:es,CubeTexture:_h,CubeUVReflectionMapping:na,CubicBezierCurve:Eh,CubicBezierCurve3:Ip,CullFaceBack:Lu,CullFaceFront:Id,CullFaceNone:Dd,Curve:Mi,CurvePath:Np,CustomBlending:eh,CustomToneMapping:ip,CylinderGeometry:tn,Data3DTexture:Mp,DataArrayTexture:ph,DataTexture:ra,DataUtils:bp,DefaultLoadingManager:Gp,DepthFormat:Bs,DepthStencilFormat:ks,DepthTexture:Mh,DirectionalLight:Jl,DoubleSide:Kt,DstAlphaFactor:Hd,DstColorFactor:Wd,DynamicDrawUsage:Er,EllipseCurve:yc,EqualCompare:fp,EqualDepth:fl,EquirectangularReflectionMapping:gl,EquirectangularRefractionMapping:vl,Euler:_n,EventDispatcher:ls,ExternalTexture:Sh,Float32BufferAttribute:ot,FloatType:di,FrontSide:tr,Frustum:gc,GLSL3:Nu,GreaterCompare:dp,GreaterDepth:pl,GreaterEqualCompare:mp,GreaterEqualDepth:dl,Group:Ot,HalfFloatType:as,HemisphereLight:Dh,IcosahedronGeometry:is,ImageLoader:Wp,ImageUtils:_p,InstancedBufferAttribute:Yl,InstancedBufferGeometry:Xp,InstancedMesh:rr,IntType:ac,InterleavedBuffer:Cp,InterleavedBufferAttribute:Wo,KeepStencilOp:Wr,LatheGeometry:aa,Layers:mh,LessCompare:hp,LessDepth:hl,LessEqualCompare:fh,LessEqualDepth:Sr,Light:Lh,Line:vc,LineBasicMaterial:cs,LineCurve:wh,LineCurve3:Up,LineSegments:xc,LinearFilter:In,LinearMipmapLinearFilter:$i,LinearMipmapNearestFilter:el,LinearSRGBColorSpace:ts,LinearToneMapping:Qd,LinearTransfer:Bo,Loader:Sc,LoadingManager:Hp,Material:or,MathUtils:Ee,Matrix3:vt,Matrix4:It,MaxEquation:Od,Mesh:St,MeshBasicMaterial:Lt,MeshDepthMaterial:kp,MeshDistanceMaterial:Vp,MeshStandardMaterial:kt,MinEquation:zd,MirroredRepeatWrapping:Oo,MixOperation:Kd,MultiplyBlending:Iu,MultiplyOperation:nh,NearestFilter:Bn,NearestMipmapLinearFilter:So,NearestMipmapNearestFilter:op,NeutralToneMapping:sp,NeverCompare:up,NeverDepth:ul,NoBlending:Ni,NoColorSpace:Zi,NoToneMapping:Qi,NormalBlending:Jr,NotEqualCompare:pp,NotEqualDepth:ml,Object3D:Vt,ObjectSpaceNormalMap:cp,OctahedronGeometry:Zo,OneFactor:th,OneMinusConstantAlphaFactor:Jd,OneMinusConstantColorFactor:jd,OneMinusDstAlphaFactor:Gd,OneMinusDstColorFactor:Xd,OneMinusSrcAlphaFactor:Fo,OneMinusSrcColorFactor:Vd,OrthographicCamera:Ih,PCFShadowMap:Qu,PCFSoftShadowMap:Ud,PMREMGenerator:Vu,Path:Ou,PerspectiveCamera:Wn,Plane:gr,PlaneGeometry:un,Points:Xo,PointsMaterial:Hs,PolyhedronGeometry:oa,QuadraticBezierCurve:Th,QuadraticBezierCurve3:Ah,Quaternion:Fn,RED_GREEN_RGTC2_Format:Wl,RED_RGTC1_Format:Hl,REVISION:oc,RGBADepthPacking:lp,RGBAFormat:qn,RGBAIntegerFormat:fc,RGBA_ASTC_10x10_Format:Fl,RGBA_ASTC_10x5_Format:Il,RGBA_ASTC_10x6_Format:Ul,RGBA_ASTC_10x8_Format:Nl,RGBA_ASTC_12x10_Format:zl,RGBA_ASTC_12x12_Format:Ol,RGBA_ASTC_4x4_Format:wl,RGBA_ASTC_5x4_Format:Tl,RGBA_ASTC_5x5_Format:Al,RGBA_ASTC_6x5_Format:Rl,RGBA_ASTC_6x6_Format:Cl,RGBA_ASTC_8x5_Format:Pl,RGBA_ASTC_8x6_Format:Ll,RGBA_ASTC_8x8_Format:Dl,RGBA_BPTC_Format:Bl,RGBA_ETC2_EAC_Format:El,RGBA_PVRTC_2BPPV1_Format:Ml,RGBA_PVRTC_4BPPV1_Format:yl,RGBA_S3TC_DXT1_Format:To,RGBA_S3TC_DXT3_Format:Ao,RGBA_S3TC_DXT5_Format:Ro,RGBFormat:ch,RGB_BPTC_SIGNED_Format:kl,RGB_BPTC_UNSIGNED_Format:Vl,RGB_ETC1_Format:Sl,RGB_ETC2_Format:bl,RGB_PVRTC_2BPPV1_Format:_l,RGB_PVRTC_4BPPV1_Format:xl,RGB_S3TC_DXT1_Format:wo,RGFormat:uh,RGIntegerFormat:hc,Ray:pc,RedFormat:ia,RedIntegerFormat:uc,ReinhardToneMapping:ep,RenderTarget:yp,RepeatWrapping:ir,ReverseSubtractEquation:Fd,RingGeometry:xi,SIGNED_RED_GREEN_RGTC2_Format:Xl,SIGNED_RED_RGTC1_Format:Gl,SRGBColorSpace:En,SRGBTransfer:Nt,Scene:Rp,ShaderChunk:xt,ShaderLib:ci,ShaderMaterial:An,Shape:Ch,ShapeGeometry:Mc,ShapeUtils:Us,ShortType:sh,Source:dc,Sphere:Cr,SphereGeometry:yn,SplineCurve:Rh,Sprite:yh,SpriteMaterial:mc,SrcAlphaFactor:cl,SrcAlphaSaturateFactor:qd,SrcColorFactor:kd,StaticDrawUsage:ql,SubtractEquation:Nd,SubtractiveBlending:Du,TangentSpaceNormalMap:hh,Texture:cn,TextureLoader:Ph,TorusGeometry:an,Triangle:Xn,TubeGeometry:rs,UVMapping:ih,Uint16BufferAttribute:gh,Uint32BufferAttribute:vh,UniformsLib:Ie,UniformsUtils:wp,UnsignedByteType:vi,UnsignedInt101111Type:ah,UnsignedInt248Type:Os,UnsignedInt5999Type:oh,UnsignedIntType:br,UnsignedShort4444Type:lc,UnsignedShort5551Type:cc,UnsignedShortType:zs,VSMShadowMap:Ri,Vector2:Ce,Vector3:z,Vector4:qt,WebGLCoordinateSystem:pi,WebGLCubeRenderTarget:Ap,WebGLRenderTarget:wr,WebGLRenderer:Qp,WebGLUtils:$p,WebGPUCoordinateSystem:ko,WebXRController:tl,ZeroFactor:Bd,createCanvasElement:xp},Symbol.toStringTag,{value:"Module"}));function q_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ct;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0;const f=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let x=0;x<h.count;++x)f.push(h.getX(x)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(const u in s){const f=pd(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let M=0;M<o[u].length;++M)h.push(o[u][M][d]);const x=pd(h);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function pd(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new xn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let d=0,h=u.count;d<h;d++)for(let x=0;x<t;x++){const M=u.getComponent(d,x);a.setComponent(d+f,x,M)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Y_(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l={},c={},u=[],f=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,m=a.length;_<m;_++){const v=a[_],S=n.attributes[v];l[v]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const E=n.morphAttributes[v];E&&(c[v]||(c[v]=[]),E.forEach((w,R)=>{const y=new w.array.constructor(w.count*w.itemSize);c[v][R]=new w.constructor(y,w.itemSize,w.normalized)}))}const h=e*.5,x=Math.log10(1/e),M=Math.pow(10,x),g=h*M;for(let _=0;_<s;_++){const m=i?i.getX(_):_;let v="";for(let S=0,E=a.length;S<E;S++){const w=a[S],R=n.getAttribute(w),y=R.itemSize;for(let b=0;b<y;b++)v+=`${~~(R[f[b]](m)*M+g)},`}if(v in t)u.push(t[v]);else{for(let S=0,E=a.length;S<E;S++){const w=a[S],R=n.getAttribute(w),y=n.morphAttributes[w],b=R.itemSize,T=l[w],C=c[w];for(let D=0;D<b;D++){const O=f[D],L=d[D];if(T[L](o,R[O](m)),y)for(let F=0,X=y.length;F<X;F++)C[F][L](o,y[F][O](m))}}t[v]=o,u.push(o),o++}}const p=n.clone();for(const _ in n.attributes){const m=l[_];if(p.setAttribute(_,new m.constructor(m.array.slice(0,o*m.itemSize),m.itemSize,m.normalized)),_ in c)for(let v=0;v<c[_].length;v++){const S=c[_][v];p.morphAttributes[_][v]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return p.setIndex(u),p}const xo=new z;function Kn(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;xo.copy(e),xo[i]=0,xo.normalize();const c=.5*o/(o+a),u=1-xo.angleTo(n)/l;return Math.sign(xo[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Nh extends Vi{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new z,c=new z,u=new z(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,x=f.length/6,M=new z,g=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/x)){case 0:M.set(1,0,0),h[_+0]=Kn(M,c,"z","y",s,i),h[_+1]=1-Kn(M,c,"y","z",s,t);break;case 1:M.set(-1,0,0),h[_+0]=1-Kn(M,c,"z","y",s,i),h[_+1]=1-Kn(M,c,"y","z",s,t);break;case 2:M.set(0,1,0),h[_+0]=1-Kn(M,c,"x","z",s,e),h[_+1]=Kn(M,c,"z","x",s,i);break;case 3:M.set(0,-1,0),h[_+0]=1-Kn(M,c,"x","z",s,e),h[_+1]=1-Kn(M,c,"z","x",s,i);break;case 4:M.set(0,0,1),h[_+0]=1-Kn(M,c,"x","y",s,e),h[_+1]=1-Kn(M,c,"y","x",s,t);break;case 5:M.set(0,0,-1),h[_+0]=Kn(M,c,"x","y",s,e),h[_+1]=1-Kn(M,c,"y","x",s,t);break}}static fromJSON(e){return new Nh(e.width,e.height,e.depth,e.segments,e.radius)}}const J=(...n)=>new z(...n),rl=1495978707e-1,Ht=946073e7,Jo=299792.458,wn=44e5,j_=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),Fh=n=>wn*(j_.get(n)??n**.43),nn=[],le={},Kl=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let la=0;function Dt(n,e,t,i,r,s,o=3.05){const a={id:n,name:e,kind:t,r:i,p:r,info:s,section:la,view:o,delta:J()};return nn.push(a),le[n]=a,r}Dt("station","天宫空间站","空间站",.022,J(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const em=Dt("earth","地球","行星",6371,J(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");Dt("moon","月球","卫星",1737,em.clone().add(J(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");la++;const tm=Dt("sun","太阳","恒星",696340,em.clone().add(J(-.48,0,-1).setLength(wn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Zn(n,e,t=0){return J(Math.cos(e),t,Math.sin(e)).setLength(Fh(n)).add(tm)}Dt("mercury","水星","行星",2440,Zn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");Dt("venus","金星","行星",6052,Zn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");Dt("mars","火星","行星",3390,Zn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");Dt("belt","小行星带","岩石群",.6,Zn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const Ec=Dt("jupiter","木星","行星",69911,Zn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),Z_=Dt("saturn","土星","行星",58232,Zn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);Dt("uranus","天王星","行星",25362,Zn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");Dt("neptune","海王星","行星",24622,Zn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");la++;function ca(n,e,t,i,r,s,o,a){Dt(n,e,"卫星",t,J(s,o,1).setLength(r).add(i),a)}ca("io","木卫一",1822,Ec,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");ca("europa","木卫二",1561,Ec,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");ca("ganymede","木卫三",2634,Ec,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");ca("callisto","木卫四",2410,Ec,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");ca("titan","土卫六",2575,Z_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");Dt("ceres","谷神星","矮行星",470,Zn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");Dt("pluto","冥王星","矮行星",1188,Zn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");Dt("haumea","妊神星","矮行星",800,Zn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");Dt("makemake","鸟神星","矮行星",715,Zn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");Dt("eris","阋神星","矮行星",1163,Zn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");la++;Dt("voyager","旅行者 1 号","探测器",.003,J(.31,.52,-1).setLength(Jo*86400).add(tm),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const nm=Dt("tris","三体星","行星",8440,J(-.53,.13,-1).setLength(4.37*Ht),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");Dt("tri","智子实验场","科幻场景",.012,nm.clone().add(J(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[n,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])Dt(n,e,"恒星",t,nm.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");Dt("sirius","天狼星","恒星",119e4,J(.82,.47,-1).setLength(8.6*Ht),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");Dt("vega","织女星","恒星",164e4,J(-.19,.38,1).setLength(25*Ht),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");la++;const im=J(-26e3*Ht,0,0);Dt("milky","银河系","棒旋星系",5e4*Ht,im,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);Dt("hole","人马座 A*","超大质量黑洞",127e5,im,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);Dt("m31","仙女座星系","M31",105e3*Ht,J(.52,-.23,-1).setLength(25e5*Ht),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");Dt("heic0506a","涡状星系","M51",38e3*Ht,J(-.34,.26,-1).setLength(23e6*Ht),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");Dt("opo0328a","草帽星系","M104",25e3*Ht,J(.87,.12,.44).setLength(29e6*Ht),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");Dt("heic0602a","风车星系","M101",85e3*Ht,J(-.67,-.32,.98).setLength(21e6*Ht),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");Dt("horizon","宇宙的尽头","空间形态想象",1e6*Ht,J(.05,.03,-1).setLength(46e9*Ht),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function ni(n){for(const[e,t]of[[Ht*1e6,"百万光年"],[Ht,"光年"],[Jo*86400,"光日"],[rl,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(n>=e*.99999||e===.001)return(n/e).toLocaleString("en-US",{maximumFractionDigits:n/e<10?2:1})+" "+t}const Qe=15001320,Xe=9543342,Wt=1516082,Dn=13144133,$l=14495780;function rn(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const r=new Lp(i);return r.colorSpace=En,r.anisotropy=4,r}const Tr=n=>new Lt({color:n});function ii(){const n=new Map,e=new Ot;function t(c,u,f,d,h,x=0,M=0,g=0){const p=c.index?c.toNonIndexed():c;p.rotateX(x).rotateY(M).rotateZ(g).translate(f,d,h),n.has(u)||n.set(u,[]),n.get(u).push(p)}const i=(c,u,f,d,...h)=>t(new Vi(u,f,d),c,...h),r=(c,u,f,d,h,...x)=>t(new Nh(u,f,d,2,h),c,...x),s=(c,u,f,...d)=>t(new tn(u,u,f,24),c,...d),o=(c,u,f,d,...h)=>t(new yn(1,24,16).scale(u,f,d),c,...h);function a(c,u,f,d){const h=J(...f),x=J(...d),M=x.clone().sub(h),g=new tn(u,u,M.length(),8);g.applyQuaternion(new Fn().setFromUnitVectors(J(0,1),M.normalize())),t(g,c,...h.lerp(x,.5))}function l(){for(const[c,u]of n){const f=c.isMaterial?c:new kt({color:c,roughness:c===Dn?.31:.59,metalness:c===Dn?.45:.16});e.add(new St(q_(u),f))}return e}return{put:t,box:i,pad:r,cyl:s,ball:o,rod:a,end:l}}const Rt=Math.PI/2;function zh(n,e,t,i){n.fillStyle="#eb2119",n.fillRect(e,t,i,i*2/3),n.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){n.beginPath();for(let a=0;a<10;a++){let l=a*Math.PI/5-Rt,c=i*o*(a%2?.42:1);n.lineTo(e+r*i+Math.cos(l)*c,t+s*i+Math.sin(l)*c)}n.fill()}}function J_(){const{box:n,cyl:e,ball:t,rod:i,put:r,end:s}=ii(),o=new kt({map:rn(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let h=0;h<12;h++)for(let x=0;x<40;x++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(h*17+x*3)%4],d.fillRect(h*21+2,x*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let h=1;h<5;h++)d.fillRect(0,h*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),a=new Lt({map:rn(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),zh(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),l=Tr(6811647);function c(d,h,x,M=Qe){e(M,h,x,d,0,0,0,0,Rt);for(let g of[-1,1])for(let p of[.07,.24,.46])e(p===.24?Wt:Xe,h+.04,.085,d+g*(x/2-p),0,0,0,0,Rt);for(let g=0;g<12;g++){const p=g*Math.PI/6;n(Xe,x,.035,.045,d,h*Math.cos(p),h*Math.sin(p),p)}}const u=(d,h,x,M)=>r(new tn(h,h,x,56,1,!0),d,0,0,M,Rt);u(Qe,2.12,17.5,-3.06);for(const d of[-1,1])c(d*2.01,1.56,.44);for(const d of[-1,1]){c(d*6.25,1.63,8),c(d*11.12,1.36,1.8,Dn),c(d*13.1,1.03,2.3),c(d*15.1,.65,1.7,Wt),e(Wt,.4,5,d*17,0,0,0,0,Rt);for(let h=0;h<7;h++)n(h%3?Qe:Xe,.88,.14,1.52,d*(2.8+h),1.56,0),n(h%2?13817563:Qe,.94,1.1,.13,d*(2.7+h),.07,1.6),n(Dn,.07,.07,1.2,d*(3+h),1.9,.3),i(Xe,.045,[d*(2.5+h),1.6,0],[d*(3+h),1.9,.3]);r(new un(3.8,.95),a,d*6.1,.12,1.7);for(const h of[-1,1]){const x=d*17.3;for(let M=0;M<3;M++){let g=h*(3.94+5.8*M);n(o,4.15,5.68,.07,x,g,0);for(const p of[-1,1])n(Xe,.047,5.76,.095,x+p*2.08,g,0);n(Dn,4.2,.065,.1,x,g+h*2.87,0)}n(Xe,.15,18,.15,x,h*9.7,-.12),n(Dn,.46,1.3,.55,x,h*.6,0),t(l,.095,.095,.095,x,h*18.47,.11)}e(Xe,.23,2,d*9,2.2,0),t(Qe,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,h,x,M]of[[-5.6,1.6,8,Qe],[-11,2.07,5.4,Qe],[-14.2,1.55,1.3,Dn],[-17,1.1,4,Xe],[2.5,1,2,Dn],[4.4,1.26,2.3,Qe],[6.7,1.05,2.5,Wt],[8.4,.98,1,Qe]]){d<-12?e(M,h,x,0,0,d,Rt):d>5.6&&u(M,h,x,d);for(let g of[-.47,-.39,.4,.47])u(Xe,d<5.6&&d>-12?2.16:h+.07,.105,d+x*g)}for(const d of[-1,1]){for(const h of[-17,4.5])n(Xe,5.4,.09,.12,d*4.6,0,h),n(o,4.6,1.77,.05,d*4.2,0,h,.5);for(let h=0;h<2;h++)n(o,4.3,.08,3.56,d*(4.6+h*4.46),0,-11);e(Xe,.22,8,d*8,0,-11,0,0,Rt),i(Qe,.15,[d*1.58,1.48,-4],[d*3,3,-6]),i(Qe,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new an(.91+d*.133,.058,8,48),d===1?l:Xe,0,0,9.02);r(new xi(.855,1.18,64),Xe,0,0,9.01),r(new xi(.87,2.12,64),Qe,0,0,5.697);const f=new kt({color:7504540,side:Zt});u(f,.875,3.38,7.335);for(let d=0;d<7;d++)r(new an(.852,.024,8,64),d%3?Wt:l,0,0,8.89-d*.49);for(let d=0;d<8;d++){const h=d*Math.PI/4;n(d%2?Tr(13891327):Xe,.033,.048,3.22,.836*Math.cos(h),.836*Math.sin(h),7.33,0,0,h)}for(let d=0;d<4;d++){const h=d*Rt;n(l,.44,.09,.06,1.48*Math.cos(h),1.48*Math.sin(h),9.06,0,0,h)}return s()}function K_(){const{pad:n,cyl:e,ball:t,rod:i,box:r,end:s}=ii(),o=Tr(7928575),a=new Lt({map:rn(192,128,l=>zh(l,0,0,192))});n(Qe,.54,.64,.37,.14,0,.1,0),t(Qe,.26,.265,.265,0,.57,0),t(Wt,.255,.215,.24,0,.57,-.065),t(Dn,.249,.195,.24,0,.57,-.081),e(Xe,.235,.07,0,.36,0),n(Wt,.54,.7,.28,.055,0,.07,.21),n(Qe,.495,.65,.26,.05,0,.08,.265),n(Xe,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)r(Wt,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(Qe,.146,.155,.16,l*.29,.24,0),i(Qe,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),i($l,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t(Xe,.111,.108,.11,.46*l,-.06,-.08),i(Qe,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(Qe,.09,.092,.145,l*.6,-.16,-.34),n(Qe,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t(Xe,.116,.12,.12,l*.18,-.534,.025),n(Qe,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e($l,.11,.045,l*.2,-.71,.16,-.55),n(Qe,.216,.19,.34,.045,l*.22,-.85,.17,-.5),n(Wt,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e(Xe,.077,.53,.302*l,.04,.25),e(Wt,.085,.125,.302*l,-.187,.25),e(o,.089,.03,.302*l,-.237,.25),r(o,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return s()}function $_(n){const{put:e,box:t,cyl:i,rod:r,end:s}=ii(),o=11765828,a=2435129;for(let _=0;_<24;_++){const m=_*Math.PI/12,v=Math.cos(m),S=Math.sin(m),E=w=>[w*v,.82+.523*w*w*.205-.852*w*S,.852*w*w*.205+.523*w*S];r(Xe,.009,E(.16),E(.9)),r(Xe,.009,E(.9),E(1.84)),_%6===3&&r(Xe,.025,E(1.8),[0,1.69,1.53]),t(_%3?o:a,.216,.39,.076,.93*v,.038,.93*S,0,Rt-m);for(let w=0;w<3;w++)t(Xe,.17,.015,.02,.975*v,.22-w*.06,.975*S,0,Rt-m);i(Xe,.006,.01,.224*v,.05+.224*S,1.119,Rt)}e(new an(1.84,.026,8,88),Xe,0,1.183,.592,1.02-Rt);for(let _=0;_<4;_++)i(_%2?Dn:a,.094-_*.01,.085,0,1.747+_*.046,1.624+_*.073,1.02);for(let _ of[-1,1]){for(let m=0;m<3;m++){const v=(S,E)=>[_*(.83+S*.21),.19*Math.sin(E*2.094),.19*Math.cos(E*2.094)];for(let S=0;S<11;S++)r(Xe,.012,v(S,m),v(S+1,m)),r(o,.011,v(S,m),v(S+1,m+1));t(a,.24,.23,.31,_*3.54,.27-m*.195,.24),i(Xe,.09,.17,_*3.54,.27-m*.195,.45,Rt),i(397353,.073,.018,_*3.54,.27-m*.195,.54,Rt)}for(let m=0;m<9;m++)t(m%2?Xe:o,.14,.022,.012,_*.345,-.155+m*.048,1.077);for(let m=0;m<4;m++)r(m%2?Xe:Dn,.007,[_*.46,.19-m*.027,1.02],[_*.675,-.26,.78])}for(let _=0;_<3;_++){const m=-2.98-_*.49;i(a,.189,.46,m,0,0,0,0,Rt),i(Tr(5380104),.193,.12,m,0,0,0,0,Rt);for(let v=0;v<10;v++)t(Xe,.442,.025,.55,m,0,0,v*.314)}for(let _=0;_<32;_++){const m=(v,S)=>[-.7-v*.262,.23+v*.127+S*.074,-v*.0625];r(Xe,.009,m(_,1),m(_+1,1)),r(Xe,.007,m(_,_%2),m(_+1,1-_%2))}const l=[];for(let _=0;_<24;_++)l.push(new Ce(_*.08,(_*.08)**2*.205));e(new aa(l,72),new kt({color:Qe,roughness:.58,metalness:.14,side:Kt}),0,.82,0,1.02),i(Wt,.92,.67,0,.05,0),i(Dn,.96,.12,0,.36,0),i(Dn,.96,.08,0,-.28,0),t(Wt,.93,.55,.52,0,.04,.805);const c=new kt({color:14198856,metalness:.84,roughness:.24});i(c,.236,.072,0,.05,1.08,Rt),e(new an(.226,.014,10,64),c,0,.05,1.116);for(let _=0;_<16;_++){const m=_*Math.PI/8;i(Xe,.0065,.018,.227*Math.cos(m),.05+.227*Math.sin(m),1.124,Rt)}const u=new sa(.214,72),f=u.attributes.uv;for(let _=0;_<f.count;_++)f.setXY(_,.238+(f.getX(_)-.5)*.456,.51+(f.getY(_)-.5)*.807);const d={value:0},h=new An({uniforms:{pic:{value:n},time:d},vertexShader:`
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
      }`});e(u,h,0,.05,1.119);for(let _ of[-1,1]){r(Qe,.032,[_*1.4,1.13,.54],[0,1.69,1.53]),r(Xe,.016,[_*.53,-.19,0],[_*4,-3.55,.5]);for(let m=0;m<3;m++)r(Xe,.018,[_*.8,.21*Math.cos(m*2),.19*Math.sin(m*2)],[_*3.14,0,0]);for(let m=0;m<12;m++)r(Xe,.013,[_*(.92+.18*m),-.13,0],[_*(1.13+.18*m),.13,0])}i(Dn,.115,.26,0,1.69,1.53,1.02);for(let _=0;_<15;_++)i(Wt,.21,.079,-2.73-.098*_,0,0,0,0,Rt);for(let _=0;_<3;_++)t(Dn,.31,.25,.56,2.82+_*.32,0,0);r(Xe,.025,[-.7,.23,0],[-9.1,4.3,-2]);const x=s(),M=new Lt({color:8189439,transparent:!0,opacity:0,blending:nr,depthWrite:!1,side:Kt}),g=new St(new xi(.22,.28,48),M);g.position.set(0,1.78,1.68),g.rotation.x=1.02-Rt,x.add(g);const p=new St(new yn(.032,12,8),Tr(7927295));return p.position.set(0,1.84,1.76),x.add(p),x.userData.pingAt=-1/0,x.userData.tick=_=>{d.value=_,p.scale.setScalar(.8+.35*Math.sin(_*3.2));const m=_-x.userData.pingAt;if(g.visible=m>=0&&m<2.4,g.visible){const v=m/2.4;g.scale.setScalar(1+v*14),g.position.set(0,1.78+v*1.8,1.68+v*2.8),M.opacity=(1-v)*(1-v)*.85}},x}function Q_(){const{box:n,pad:e,cyl:t,ball:i,end:r}=ii(),s=Tr(5369087);e(Qe,.46,.54,.31,.1,0,-.455,.1),e(Xe,.43,.58,.24,.046,0,-.45,.31);for(const I of[-1,1])t(Qe,.079,.49,.236*I,-.47,.32),t(Wt,.06,.062,.236*I,-.742,.32);e(Wt,.39,.2,.145,.04,0,-.36,-.075),e(Xe,.36,.165,.135,.023,0,-.36,-.097),e(Wt,.228,.15,.092,.019,0,-.335,-.14);for(let I=0;I<6;I++)n(s,.021,.006,.034,(I-2.5)*.031,-.257,-.15);for(const I of[-1,1])t(Wt,.029,.038,I*.154,-.275,-.118),t(s,.025,.012,I*.154,-.252,-.118),i(Qe,.115,.12,.12,I*.235,-.275,.049);const o=r(),a=ii();for(const I of[-1,1]){const{rod:K,cyl:he,ball:ue,pad:q,box:ee}=a;K(Qe,.105,[I*.111,-.625,.06],[I*.174,-1.014,-.163]);for(let me=0;me<6;me++)he(me===4?$l:Xe,.109,.015,I*(.14+me*.005),-.82-me*.03,-.045-me*.016,.52);ue(Wt,.1,.123,.118,I*.175,-1.022,-.17),q(Qe,.215,.17,.162,.047,I*.174,-1.02,-.222,.24),K(Qe,.097,[I*.176,-1.06,-.163],[I*.21,-1.38,-.46]),he($l,.1,.044,I*.202,-1.31,-.399,.74),q(Qe,.218,.204,.348,.063,I*.216,-1.445,-.525,.34),q(Wt,.227,.057,.354,.018,I*.216,-1.547,-.542,.34);for(let me=0;me<4;me++)ee(Xe,.14,.014,.014,I*.216,-1.324-me*.008,-.54-me*.023)}const l=a.end();l.position.set(0,-.625,.06);for(const I of l.children)I.position.sub(l.position);o.add(l);const c=new tn(1,1,1,16),u=new rr(c,new kt({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(Er);const f=new rr(new yn(1,16,12),u.material,4);f.frustumCulled=!1,f.instanceMatrix.setUsage(Er),o.add(u,f);const d=[-1,1].map(I=>{const{pad:K,ball:he,end:ue}=ii();K(Qe,.104,.083,.12,.037,0,0,0),K(Wt,.082,.013,.064,.006,0,.043,0);for(let ee=0;ee<4;ee++)he(Qe,.014,.028,.052,.023*(ee-1.5),-.006,-.078+.007*Math.abs(ee-1.5));he(Qe,.026,.026,.047,-I*.05,-.01,-.024,.2,I*.5);const q=ue();return o.add(q),q}),h=new Vt,x=new tt,M=J(0,1),g=J(),p=J(),_=J(),m=J(),v=J();let S=0;function E(I,K,he,ue){h.position.lerpVectors(I,K,.5),h.quaternion.setFromUnitVectors(M,g.subVectors(K,I).normalize()),h.scale.set(he,I.distanceTo(K)+.012,he),h.updateMatrix(),u.setMatrixAt(S,h.matrix),u.setColorAt(S++,x.setHex(ue))}function w(I,K,he,ue){h.position.copy(K),h.scale.setScalar(he),h.updateMatrix(),f.setMatrixAt(I,h.matrix),f.setColorAt(I,x.setHex(ue))}const R=J(),y=new Fn,b=J(),T=J(),C=J(),D=J(),O=J(),L=[J(-.75,-1,.45).normalize(),J(.75,-1,.45).normalize()],F=new _n(0,0,0,"YXZ");let X=0,B=0,$=0,oe=0;o.userData.pose=(I,K,he,ue,q,ee=0,me)=>{q?o.quaternion.copy(q):o.quaternion.identity(),y.copy(o.quaternion).invert(),b.copy(K).applyQuaternion(y);const Me=Ee.smoothstep(-b.y,.22,.96),Te=ue&&me;Te&&T.copy(me).applyQuaternion(y);const Ze=Te?T:b,Ge=Ee.smoothstep(Math.hypot(Ze.x,Ze.z),.32,.62),N=Math.atan2(-Ze.x,-Ze.z),$e=Te||!q?N:N*Ee.smoothstep(Math.abs(N),.23,1.36),Fe=1-Math.exp(-ee*5),Ue=Math.atan2(Math.sin($e-X),Math.cos($e-X))*Fe;X+=(Te?Ee.clamp(Ue,-2.4*ee,2.4*ee):Ue)*Ge,B+=((Te?-.48+.53*T.y:-.13*Me)-B)*Fe,oe+=((Te?0:Me)-oe)*Fe,l.rotation.x=.51*oe,l.visible=b.y<-.18,$+=((Te?-.15*T.x*Ge:0)-$)*Fe,o.position.set(0,-.27,.062+.234*oe).applyAxisAngle(M,X).applyQuaternion(o.quaternion).add(I),o.quaternion.multiply(y.setFromEuler(F.set(B,X,$))),o.position.sub(R.set(0,-.27,.048).applyQuaternion(o.quaternion));for(const xe of o.children)xe.isMesh&&xe!==u&&xe!==f&&(xe.visible=b.y<-.18);o.updateMatrixWorld(!0),y.copy(o.quaternion).invert(),S=0;for(let xe=0;xe<2;xe++){const _t=xe===0?-1:1,se=he?.children[xe];m.set(_t*.235,-.27,.048),d[xe].visible=!se?.visible,se?.visible?(p.copy(se.userData.wrist),o.worldToLocal(se.localToWorld(p)),O.copy(se.userData.toward).transformDirection(se.matrixWorld).applyQuaternion(y)):(p.set((.42+.09*Me)*_t,-.61,-.29+.095*Me),d[xe].rotation.set(-.18,_t*.32,_t*-.46),O.set(0,0,-1).applyQuaternion(d[xe].quaternion),d[xe].position.copy(p).addScaledVector(O,.045)),C.subVectors(p,m);const qe=C.length();qe<1e-5?C.set(0,0,-1):C.divideScalar(qe),m.addScaledVector(C,.065*Ee.smoothstep(qe,.49,.71));const Tt=Math.max(1e-5,m.distanceTo(p)),bt=.33,U=Math.max(.3,bt-Tt*.5),A=Tt>bt+U?Tt*bt/(bt+U):(bt**2-U**2+Tt*Tt)/(2*Tt),W=Math.sqrt(Math.max(0,bt**2-A**2)),Q=L[xe];D.set(_t*.89,-.97,.59).addScaledVector(O,-.65),D.addScaledVector(C,-D.dot(C)).normalize(),Q.lerp(D,1-Math.exp(-ee*18)),Q.addScaledVector(C,-Q.dot(C)).normalize(),Q.lengthSq()<.01&&Q.crossVectors(C,Math.abs(C.y)<.9?M:g.set(0,0,1)).normalize(),_.copy(m).addScaledVector(C,A).addScaledVector(Q,W),E(m,_,.083,Qe),E(m,v.lerpVectors(m,_,.3),.085,Xe),E(v.lerpVectors(m,_,.35),G.lerpVectors(m,_,.43),.086,665e4),w(xe*2,_,.085,Xe),E(_,p,.067,Qe),E(v.lerpVectors(_,p,.76),G.lerpVectors(_,p,.94),.071,Wt),E(v.lerpVectors(_,p,.8),G.lerpVectors(_,p,.85),.072,Xe),w(xe*2+1,p,.068,Wt)}u.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=f.instanceColor.needsUpdate=!0)};const G=J();return o}function ey(n){const e=rn(2048,2048,i=>{function r(c,u,f,d,h){i.fillStyle=h,i.fillRect(c,u,f,d)}function s(c,u,f,d,h){i.fillStyle=h,i.font="bold "+d+"px system-ui",i.fillText(c,u,f)}function o(c,u,f,d){for(let h=0;h<d;h++){r(c,u+9*h,f,6,"#63717e"),r(c,u+9*h,f,2,"#2a3544");for(let x=32;x<f;x+=44)r(c+x,u+9*h,4,6,"#acb9bf")}}function a(c,u,f,d){r(c,u,f,d,"#71808c"),r(c+2,u+3,f-4,d-5,"#faf9f5");const h=i.createLinearGradient(0,u,0,u+d);for(const[x,M]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])h.addColorStop(x,M);r(c+4,u+6,f-8,d-9,h);for(const x of[c+12,c+f-12])for(const M of[u+13,u+d-14])i.beginPath(),i.arc(x,M,4,0,Math.PI*2),i.fillStyle="#869298",i.fill(),r(x-2,M-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(i.save(),i.translate(c%4*512,Math.floor(c/4)*512),r(0,0,512,512,"#647684"),c<12){a(2,2,508,508);const u=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(r(21,23,470,52,u),s("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let f=0;f<3;f++)a(19,88+f*121,306,115),o(45,114+f*121,110,6),r(188,133+f*121,85,20,"#536778"),r(192,136+f*121,77,9,"#aec4d3");else if(c%3===1){r(32,96,291,337,"#8a959e");for(let f=0;f<4;f++)for(let d=0;d<3;d++){const h=44+f*69,x=116+d*102;r(h,x,55,69,"#1e3043"),r(h+9,x+14,38,14,d===2?"#e6a13b":"#68ecc6"),s("K"+(d*4+f+1),h+9,x+55,18,"#dcecf6")}}else{a(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,u);for(let f=0;f<8;f++)r(75,179+f*14,164-f%3*20,4,"#94a2ad");o(60,337,211,7)}a(337,91,154,348),o(359,122,106,9);for(let f=0;f<2;f++){const d=263+f*102;r(355,d,118,50,"#4a5a69"),r(363,d+8,102,16,"#adbabe"),s(f?"备用":"电源",396,d-8,17,"#314763")}for(let f=0;f<53;f++)r(346+f*2.4,456,f%3===0?3:1,25,"#354656");s("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let u=0;u<3;u++){a(2+u*170,2,168,508);for(const f of[41,370])o(20+u*170,f,131,11);r(32+u*170,223,106,56,"#a0acb8"),r(44+u*170,234,82,23,"#4d5e6d"),r(44+u*170,247,82,16,"#dbe3e5")}if(c===13)for(let u=0;u<32;u++)r(0,u*16,512,7,"#72879d70")}else if(c===14){r(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)r(u,0,1,512,"#c9c6ba"),r(0,u,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)r(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let f=0;f<14;f++){const d=f*36+5,h=u*79+24;r(d,h,32,66,"#1d2c3a"),r(d+2,h+2,28,56,"#455361"),s(String.fromCharCode(65+(u*14+f)%26),d+7,h+36,18,"white")}}i.restore()}}),t=new Lt({map:e});return(i,r,s,...o)=>{const a=new un(r,s),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(i%4+.008+.984*l.getX(c))/4,(3-Math.floor(i/4)+.008+.984*l.getY(c))/4);n(a,t,...o)}}function ty(){const{box:n,put:e,rod:t,cyl:i,pad:r,end:s}=ii(),o=2118806,a=Tr(14875391),l=Tr(3931608),c=new Lt({map:rn(512,320,m=>{m.fillStyle="#062241",m.fillRect(0,0,512,320),m.fillStyle="#1484c1",m.fillRect(0,0,512,52),m.fillStyle="white",m.font="bold 27px sans-serif",m.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){m.fillStyle=v%2?"#17456a":"#123657",m.fillRect(10,66+40*v,490,36),m.fillStyle="#62ffe3",m.font="23px monospace",m.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let S=0;S<60;S++)m.fillRect(251+3.8*S,82+40*v+9*Math.sin(.26*S+v),3,3)}})}),u=new Lt({map:rn(512,100,m=>{m.fillStyle="#132d54",m.fillRect(0,0,512,100),zh(m,15,12,110),m.fillStyle="white",m.font="bold 42px sans-serif",m.fillText("天和   TIANHE",160,65)})}),f=ey(e),d=14840878,h=5990523,x=14210503,M=new Lt({map:rn(768,480,m=>{m.fillStyle="#092438",m.fillRect(0,0,768,480),m.fillStyle="#17799e",m.fillRect(0,0,768,60),m.font="bold 30px sans-serif",m.fillStyle="#fff",m.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let S=0;S<11;S++)m.fillStyle="#16526c",m.fillRect(22+32*v,80+32*S,30,30);for(let v=0;v<720;v++){const S=240-126*Math.sin(v*.012);m.fillStyle="#ffca60",m.fillRect(22+v,S,4,5),m.fillStyle="#7bdcd0",m.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}m.fillStyle="white",m.fillRect(367,337,19,19),m.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),g=(m,v,...S)=>e(new rs(new Gs(S.map(E=>J(...E))),22,v,6,!1),m,0,0,0);for(const m of[-1,1]){n(h,.08,3.28,18,m*1.74,0,-3),n(h,3.46,.08,18,0,m*1.61,-3);for(const v of[-1,1]){n(Xe,.52,.54,18,m*1.49,v*1.37,-3,0,0,Math.PI/4);for(let S=0;S<3;S++){const E=m*(1.19+S*.064),w=v*(1.14-S*.054);t([o,Qe,h][S],.023,[E,w,6],[E,w,-12])}}for(let v=0;v<10;v++){const S=5-v*1.69,E=v<2?0:v<5?1:2,w=v===1&&m===1||v===3&&m>0||v===6&&m<0||v===9,R=m<0?v===2||v===8:v===4||v===6;for(let y=0;y<3;y++){const b=(y-1)*.76;for(let T=0;T<2;T++){const C=S+(T-.5)*.807;n(Qe,.14,.738,.795,m*1.59,b,C),f(4*E+(v+y+2*T+(m===1?1:0))%4,.783,.722,m*1.517,b,C,0,-m*Rt);for(const D of[-1,1])n(Xe,.084,.037,.035,m*1.476,b+D*.095,C+.29);n(o,.04,.224,.04,m*1.424,b,C+.29)}if(y===1){n(Xe,.11,.235,.38,m*1.462,b+.095,S-.4),n(Wt,.04,.2,.34,m*1.392,b+.095,S-.4);for(let T=0;T<4;T++)n(T===3?l:d,.033,.029,.043,m*1.363,b+.155,S-.5+T*.068),i(Xe,.02,.04,m*1.355,b+.058,S-.5+T*.068,0,0,Rt)}}n(13095897,2.16,.07,1.61,0,m*1.535,S),f(m>0?12:13,2.14,1.626,0,m*1.496,S,m*Rt);for(const y of[-1,1]){n(y>0?a:o,.158,.06,1.59,m*1.07,y*1.394,S,0,0,-m*y*.6),n(Qe,.115,.1,.065,m*1.19,y*1.15,S-.58),t(o,.023,[m*.88,y*1.356,S-.5],[m*.88,y*1.356,S+.5]);for(const b of[-1,1])t(Xe,.025,[m*.88,y*1.355,S+b*.49],[m*.88,y*1.5,S+b*.49])}if(w)for(let y=0;y<(v===3?2:1);y++){const b=-.78+y*.625;r(x,.39,.6,.8,.055,m*1.298,b,S),f(14,.63,.44,m*1.1,b,S,0,-m*Rt),f(14,.304,.38,m*1.3,b,S+.401);for(const T of[-1,1])n(Qe,.42,.61,.055,m*1.298,b,S+.265*T);n(o,.032,.08,.38,m*1.081,b+.22,S)}if(m<0&&v===3){r(Qe,.415,.77,1.18,.044,-1.303,-.23,S),n(1520715,.061,.56,1.03,-1.091,-.21,S),n(a,.23,.034,1.03,-1.015,.065,S);for(const y of[-1,1])n(Xe,.25,.61,.033,-1.01,-.216,S+y*.517);for(let y=0;y<5;y++){const b=S+(y-2)*.187;i(o,.079,.115,-.976,-.419,b);for(let T=0;T<4;T++){const C=T*1.571+y,D=[-.977+Math.cos(C)*.05,-.175+.067*Math.sin(y*3+T),b+.07*Math.sin(C)];t(7316295,.007,[-.976,-.36,b],D),e(new yn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...D,0,C,.53)}}n(Qe,.258,.063,1.08,-1.01,-.51,S),n(o,.026,.039,1.07,-.884,-.356,S)}if(R){const y=-m*.83;n(Wt,.62,.423,.046,m*1.192,.102,S,0,y),e(new un(.58,.373),m>0?M:c,m*1.173,.105,S+.019,0,y),n(Xe,.61,.034,.362,m*1.051,-.124,S+.13,0,y),f(15,.551,.22,m*1.042,-.104,S+.131,-Rt,y),g(Wt,.012,[m*1.29,-.12,S+.2],[m*1.305,-.38,S+.42],[m*1.22,-.48,S+.21],[m*1.397,.06,S-.42])}if(v%3!==0)for(let y=0;y<3;y++)g([h,Qe,d][y],.014,[m*1.32,1.07,S+.805],[m*(1.21+y*.05),.89-y*.08,S+.29],[m*(1.22+y*.06),.72-y*.084,S-.17],[m*1.45,.906-y*.074,S-.58]);if(v===2&&m>0||v===7&&m<0){r(Qe,.19,.63,.88,.028,m*1.395,.2,S);for(let y=0;y<3;y++){const b=S+.235*(y-1);i(h,.085,.17,m*1.276,.26,b,0,0,Rt),i([o,d,Xe][y],.078,.1,m*1.181,.26,b,0,0,Rt),g(y===1?o:x,.033,[m*1.13,.26,b],[m*1.03,.18,b],[m*1.07,-.33-y*.07,b-.18],[m*1.43,-.57,b-.22])}}if(v===7&&m<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,S),r(Qe,.18,.38,.79,.08,-1.17,.467,S);for(let y=0;y<7;y++)r(12964315,.18,.149,.83,.045,-1.15,.169-y*.157,S);for(const y of[-1,1])n(o,.04,1.3,.062,-1.042,-.246,S+y*.313),n(d,.039,.095,.113,-1.02,-.15,S+y*.313)}if(v===4&&m<0||v===7&&m>0){r(Qe,.55,.063,.98,.019,m*1.236,-.36,S);for(let y=0;y<4;y++){const b=S+(y-1.5)*.207;i(Xe,.074,.24,m*1.21,-.2,b),i(y%2?o:d,.078,.039,m*1.21,-.065,b),i(Qe,.075,.097,m*1.21,-.195,b)}t(o,.015,[m*1.103,-.17,S-.46],[m*1.103,-.17,S+.46])}}}for(const m of[5.68,-3.2,-11.6]){for(const v of[-1,1])n(Qe,.64,3.2,.18,v*1.41,0,m),n(Qe,2.42,.57,.18,0,v*1.37,m);for(let v=0;v<4;v++)e(new an(1.05+v*.075,.061,8,56),[o,Qe,Xe,Qe][v],0,0,m);for(let v=0;v<24;v++){const S=v*Math.PI/12,E=Math.cos(S),w=Math.sin(S);i(h,.035,.17,1.136*E,1.136*w,m+.063,Rt),i(Qe,.019,.025,1.136*E,1.136*w,m+.154,Rt),v%3===1&&(n(Xe,.095,.139,.151,1.024*E,1.024*w,m+.071,0,0,S),n(d,.058,.109,.074,1.017*E,1.017*w,m+.175,0,0,S))}for(const v of[-1,1]){e(new an(.932,.028,6,19,.66),o,0,0,m+.216,0,0,v===1?-.33:Math.PI-.33);for(const S of[-.297,.297])t(Xe,.022,[.89*v,S,m+.216],[1.06*v,S,m+.08]);for(let S=0;S<3;S++)n(S===2?l:a,.065,.09,.04,v*(1.07+S*.093),.74,m+.11)}e(new un(1.13,.219),u,0,1.285,m+.16)}i(Xe,1.7,.08,0,0,-11.81,Rt),i(o,.7,.09,0,0,-11.7,Rt),i(Wt,.6,.1,0,0,-11.64,Rt),e(new un(.78,.48),M,0,0,-11.565);for(let m=0;m<2;m++){const v=m?-5.61:.54;for(const S of[-1,1]){const E=S*.24;n(h,.32,.078,.52,E,-1.442,v),g(o,.034,[E-.13,-1.4,v],[E-.12,-1.27,v],[E+.12,-1.27,v],[E+.13,-1.4,v])}}const p=s(),_=new St(new yn(.014,8,6),l);return p.add(_),p.userData.tick=m=>{const v=m*.052%1*720;_.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},p}function ny(n,e){const t=new Ot,{put:i,ball:r,end:s}=ii(),o=new kt({color:14477554,roughness:.14,metalness:.88,side:Kt}),a=new kt({color:[792356,1316648,1120806][e],metalness:.78,roughness:.18,side:Kt}),l=new kt({color:9413560,metalness:.72,roughness:.28}),c=new kt({color:14203260,metalness:.82,roughness:.22}),u=new Lt({color:n}),f=new Lt({color:n,transparent:!0,opacity:.48,blending:nr,depthWrite:!1});function d(T,C,D,O){const L=new Gs(D.map(I=>J(...I))),F=4*(O.length-1),X=new rs(L,F,1,10,!1),B=X.attributes.position,$=X.attributes.normal,oe=J(),G=J();for(let I=0;I<=F;I++){L.getPointAt(I/F,oe);const K=Math.min(O.length-2,Math.floor(I/4)),he=Ee.lerp(O[K],O[K+1],I/4-K);for(let ue=I*11;ue<I*11+11;ue++)G.fromBufferAttribute($,ue).multiplyScalar(he).add(oe),B.setXYZ(ue,G.x,G.y,G.z)}X.computeVertexNormals(),T.put(X,C,0,0,0)}const h={put:i},x=ii();function M(T,C,D=1,O=.76){i(new aa(T.map(([L,F])=>new Ce(L,F)),40).scale(D,1,O),C,0,0,0)}M([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],a),M([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],o,1.06,.78);for(const T of[-1,1]){for(const[F,X,B]of[[.14,o,.0032],[.36,c,.0022],[.62,l,.0028]]){const $=[.08,.18,.31,.42,.49].map(oe=>{const G=.038+.048*Math.sin((oe-.04)*5.1),I=.18+F*1.15;return[T*G*Math.sin(I),oe,G*.78*Math.cos(I)]});d(h,X,$,[5e-4,B,B,8e-4])}const C=[.12,.22,.33,.43,.48].map(F=>{const X=.041+.047*Math.sin((F-.04)*5.1);return[T*X*.38,F,X*.79]});d(h,u,C,[3e-4,.0018,.0022,.0012,4e-4]);const D=[T*.098,.462,-.005],O=[T*.136,.332,.038],L=[T*.076,.368,.168];d(h,a,[D,[T*.126,.398,.014],O],[.015,.019,.015,.011]),r(c,.013,.013,.013,...O),d(x,o,[O,[T*.118,.344,.106],L],[.011,.015,.013,.009,.008]),d(x,u,[[T*.142,.344,.052],[T*.122,.356,.108],[T*.084,.376,.162]],[3e-4,.0015,4e-4]),x.ball(c,.011,.01,.008,...L,0,-T*.45);for(const F of[-1,0,1]){const X=F===-1,B=.064+.014*F,$=.182+.006*F,oe=[[T*B,.368,$-.008],[T*(B-.005),.374,$+.009],[T*(B-.012+.005*F),X?.39:.381,$+.026],[T*(B-.021+.007*F),X?.398:.395-.005*F,$+(X?.032:.046-.005*F*F)]];d(x,a,oe,[.0038,.0042,.003,.0016]),d(x,o,oe.slice(0,3),[.0042,.0048,.0034]),x.ball(u,.0028,.0032,.0028,...oe[3])}}i(new Zo(.016,0),u,0,.432,.064),i(new an(.032,.0018,6,32),c,0,.432,.061);const g=[];for(let T=0;T<2;T++){const C=new St(new an(.052+T*.028,.0022,6,48),T?f:u);C.rotation.x=Math.PI/2,C.position.y=.026-T*.016,t.add(C),g.push(C)}const p=x.end(),_=new Ot;_.position.set(0,.332,.038),p.position.copy(_.position).negate(),_.add(p),t.add(_);const m=new Ot;m.position.set(0,.415,.225).sub(_.position);const v=new St(new Zo(.017,0),u),S=new St(new an(.034,.0016,6,36),c),E=new St(new an(.044,.0013,6,36),f);E.rotation.x=Math.PI/2.4,m.add(v,S,E),_.add(m),t.add(s());const w=ii();w.ball(o,.051,.086,.058,0,.012,0),w.ball(a,.044,.068,.038,0,.008,.031);for(const T of[-1,1])for(let C=0;C<3;C++){const D=[.006,.016,.027,.036].map((O,L)=>{const F=.014+.005*L-.011*C;return[T*O,F,.032+.038*Math.sqrt(Math.max(.02,1-(O/.046)**2-((F-.008)/.068)**2))]});d(w,u,D,[3e-4,C===0?.0024:.0012,8e-4,2e-4])}w.ball(c,.004,.028,.006,0,.066,.042),w.ball(u,.0022,.018,.004,0,.065,.047);const R=new St(new an(.082,.0022,6,48),c);R.position.set(0,.032,-.024),R.rotation.x=.32;const y=w.end();y.add(R),y.position.y=.575,t.add(y);const b=new tt(n);return t.userData.animate=(T,C)=>{const D=T*.78+e*2.1;t.position.y=-.46+.018*Math.sin(D)+.065*C,_.rotation.x=-.08*Math.sin(D)-.44*C,v.rotation.set(D*1.3,D*2.1,0),S.rotation.set(D*1.6,D*.9,0),E.rotation.set(-D*1.1,D*1.8,0),m.position.y=.083+.012*Math.sin(D*2)+.03*C,m.scale.setScalar(1+.45*C),y.rotation.set(.12-.48*C+.02*Math.sin(D),.09*Math.sin(D*.45),0),R.rotation.z=T*.35+e;for(let O=0;O<g.length;O++)g[O].scale.setScalar(1+.08*Math.sin(D*2+O)+.25*C);u.color.copy(b).multiplyScalar(.85+.18*Math.sin(D*1.5)+C*1.1)},t}const iy=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let Io;function rm(){Io||(Io=new Image,Io.src="./maps/pale-blue-dot.jpg")}function ry(n,e){const t=new Ot;n.add(t);const i=J();let r=0,s;if(e==="pale"){rm();const a=rn(1584,1568,()=>{}),l=new St(new un(10.1,10),new Lt({map:a}));t.add(l),l.position.set(0,.64,-11);const c=new St(new xi(.13,.142,64),new Lt({transparent:!0,color:16768926}));c.position.set(.95,.44,-10.97),t.add(c);const u=rn(1024,92,h=>{h.fillStyle="white",h.font="500 31px system-ui",h.textAlign="center",h.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),f=new St(new un(6.9,.62),new Lt({map:u,transparent:!0}));f.position.set(0,4.49,-10.98),t.add(f);let d=!1;s=h=>{!d&&Io.naturalWidth&&(a.image.getContext("2d").drawImage(Io,0,0,1584,1568),a.needsUpdate=!0,d=!0),c.visible=d&&h<9,c.material.opacity=Math.min(1,Math.max(0,(h-1)*.8),Math.max(0,9-h)),c.scale.setScalar(1+2.2*Math.exp(-h*.85)),t.scale.setScalar(.99)}}else{let u=function(y,b,T,C){const D=new Ct;D.setAttribute("position",new ot(y,3)),D.setAttribute("color",new ot(b,3));const O=new Xo(D,new Hs({map:c,size:T,vertexColors:!0,blending:nr,transparent:!0,depthWrite:!1}));return O.frustumCulled=!1,O.material.onBeforeCompile=L=>{L.uniforms.travel={value:i},L.uniforms.period={value:C},L.uniforms.center={value:O.position},L.vertexShader=`uniform vec3 travel,period,center;
`+L.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(O),O};var o=u;let a=3432;const l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=rn(64,64,y=>{const b=y.createRadialGradient(32,32,0,32,32,32);for(const[T,C]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])b.addColorStop(T,"rgba(255,255,255,"+C+")");y.fillStyle=b,y.fillRect(0,0,64,64)}),f=[],d=[],h=[],x=[],M=Array.from({length:382},()=>J(l()-.5,l()-.5,l()-.5).multiplyScalar(110)).filter(y=>y.length()<55);M.push(J(0,1,-31),J(-9,5,-38),J(7,-5,-40),J(12,9,-45),J(-6,-8,-25));for(const y of M){const b=M.slice().sort((T,C)=>T.distanceToSquared(y)-C.distanceToSquared(y));for(const T of b.slice(1,5)){const C=l();for(let D=0;D<54;D++){const O=l(),L=.12+l()**3*2.7,F=y.clone().lerp(T,O);F.y+=Math.sin(Math.PI*O)*.087*y.distanceTo(T),F.addScaledVector(J(l()-.5,l()-.5,l()-.5),L),f.push(...F),d.push(.25+.57*C,.35+.21*C,1-.46*C)}}h.push(...y),x.push(1,.55,.18)}const g=u(f,d,.43,J(110,110,110)),p=u(h,x,3.3,J(110,110,110)),_=[],m=[],v=[],S=[];for(let y=0;y<34e3;y++){const b=y%24,T=l()*Math.PI*2,C=J(Math.cos(T),Math.sin(T),0).multiplyScalar(8+l()**5*.42);C.applyAxisAngle(J(0,1,0),b*Math.PI/24).applyAxisAngle(J(0,0,1),.49),_.push(...C),m.push(.21+.72*Math.abs(Math.cos(T)),.78,.99)}const E=u(_,m,.126,J(78,78,78)),w=Array.from({length:850},(y,b)=>{const T=l()**1.55*2.2,C=T*3.2+b%2*Math.PI+l()*.53;return J(T*Math.cos(C),T*Math.sin(C),.14*(l()-.5)).applyAxisAngle(J(1,0,0),.93)});for(let y=-2;y<=2;y++)for(let b=-1;b<=1;b++)for(let T=-2;T<=1;T++)for(const C of w){v.push(C.x+y*8,C.y+b*6,C.z+T*9);const D=C.length()*.45;S.push(1-.65*D,.64,.34+.66*D)}const R=u(v,S,.16,J(40,18,36));s=y=>{const b=y%34,T=Ee.smoothstep(b,11,13)*(1-Ee.smoothstep(b,21,23)),C=Ee.smoothstep(b,21,23)*(1-Ee.smoothstep(b,32,34));for(const D of[g,p])D.position.z=6+Math.sin(y*.1)*9,D.rotation.y=y*.026,D.material.opacity=.19+.81*(1-T-C);E.visible=T>0,E.material.opacity=T,E.position.set(0,.9,-23),E.rotation.set(.14+y*.06,y*.19,y*.04),R.visible=C>0,R.material.opacity=C,R.position.set(0,0,-8+(b-21)*.83),R.rotation.z=.32}}return{mode:e,fly(a,l,c){const u=Math.min(1,a.length())*Ee.clamp(4*c,.24,31);return u&&i.addScaledVector(a,u*l/a.length()),u/1e3},update(a){r+=a,s(r);const l=r%34;return l<4?-1:l<12?0:l<22?1:2},dispose(){t.removeFromParent(),t.traverse(a=>{a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()})}}}function sy(){const n=new AudioContext,e=n.createGain(),t=n.createGain(),i=n.createDelay(2),r=n.createGain(),s=n.createBiquadFilter();t.gain.value=0,t.connect(n.destination),e.connect(t),i.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(i).connect(s).connect(r),r.connect(t),r.connect(i);function o(v,S,E,w,R,y="sine",b=v){const T=n.createOscillator(),C=n.createGain();T.type=y,T.frequency.setValueAtTime(v,S),T.frequency.exponentialRampToValueAtTime(b,S+w),C.gain.setValueAtTime(1e-5,S),C.gain.exponentialRampToValueAtTime(R,S+E),C.gain.exponentialRampToValueAtTime(1e-5,S+w),T.connect(C).connect(e),T.start(S),T.stop(S+w+.1)}const a=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=v=>110*2**(v/12);let c=0,u=0;function f(){if(!(n.state!=="running"||document.hidden))for(u<n.currentTime&&(u=n.currentTime+.03);u<n.currentTime+1.8;){const v=a[c%4];for(const[S,E]of v.entries())for(const w of[.997,1.003])o(l(E)*w,u,1.9+S*.23,19,.051/(1+S*.63));for(let S=0;S<4;S++){const E=v[2+(S*2+c)%3]+(S===1?12:0),w=u+[.13,2.52,4.2,6.72][S];o(l(E),w,.085,6,.036),o(l(E)*2.005,w,.033,2.2,.008)}u+=8.4,c++}}const d=n.createBuffer(1,n.sampleRate*3,n.sampleRate),h=d.getChannelData(0);for(let v=0;v<h.length;v++)h[v]=Math.random()*2-1;const x=n.createBufferSource(),M=n.createBiquadFilter(),g=n.createGain();x.buffer=d,x.loop=!0,g.gain.value=0,x.connect(M).connect(g).connect(t),x.start();const p=n.createOscillator(),_=n.createGain();p.frequency.value=54.9,_.gain.value=0,p.connect(_).connect(t),p.start(),n.onstatechange=f,setInterval(f,750);let m=-1;return{enable(v){v&&(n.resume().then(f),f()),t.gain.setTargetAtTime(v?.85:0,n.currentTime,.09)},update(v,S){const E=n.currentTime;E-m<.06||(m=E,g.gain.setTargetAtTime(.54*v,E,.18),M.frequency.setTargetAtTime(135+v*1210,E,.2),_.gain.setTargetAtTime(S*.12,E,.32))},cue(v){const S=n.currentTime+.01;if(v==="launch"&&o(72,S,.14,2.35,.15,"sine",303),v==="click"&&o(660,S,.009,.24,.043,"sine",875),v==="touchdown"&&o(125,S,.023,.88,.16,"sine",40),v==="step"&&o(92,S,.012,.22,.065,"triangle",46),v==="unfold"&&(o(110,S,.45,4.8,.09,"sine",440),o(220.5,S+.35,.6,4.6,.055,"triangle",659),o(880,S+1.05,.25,3.4,.032,"sine",1318)),v==="ping")for(const[E,w]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])o(w,S+E,.013,.26,.094);if(v==="arrive")for(const[E,w]of[330,494,660].entries())o(w,S+E*.17,.058,2.3,.066)}}}const zi=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([n,e,t,i,r,s,o,a],l)=>({id:n,name:e,kind:t,lat:r,lon:s,year:i,relief:o,info:a,seed:362+l*31,china:n.startsWith("ce"),rover:l>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),at=Math.PI,Yr=Ee.clamp,jr=Ee.smoothstep;function wc(n,e){n=Yr(n,-90,90),e=Yr(e,-180,180);const t=Math.imul(Math.round((n+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:n,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(n).toFixed(3)+"°"+(n<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function Oh(n,e){const t=n.lat*at/180,i=e.lat*at/180,r=(e.lon-n.lon)*at/180,s=Math.sin(r)*Math.cos(i),o=Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(r),a=1737*Math.atan2(Math.hypot(o,s),Math.sin(t)*Math.sin(i)+Math.cos(t)*Math.cos(i)*Math.cos(r)),l=(360+Math.atan2(s,o)*180/at)%360,u=(ki.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:a,deg:l,text:a<.001?et("当前地点"):u+" "+Math.round(l)%360+"° · "+(a<1?Math.round(a*1e3)+" m":a.toFixed(1)+" km")}}const st=12040377,pt=1645602,Bt=15591900,$t=7502211;function oy(n,e){const{box:t,rod:i,ball:r,cyl:s,put:o,end:a}=ii(),l=rn(256,256,_=>{_.fillStyle="#cd872a",_.fillRect(0,0,256,256);for(let m=0;m<3100;m++){const v=e()*256,S=e()*256,E=2+e()*28;_.fillStyle=e()<.5?"#ffea8366":"#5e210756",_.beginPath(),_.moveTo(v,S),_.lineTo(v+e()*E,S+e()*E),_.lineTo(v-E,S+3),_.fill()}});l.wrapS=l.wrapT=ir,l.repeat.set(3,2);const c=new kt({map:l,bumpMap:l,bumpScale:.068,metalness:.58,roughness:.34}),u=new kt({map:rn(512,256,_=>{_.fillStyle="#bac1cb",_.fillRect(0,0,512,256);for(let m=0;m<512;m+=32)for(let v=0;v<256;v+=32)_.fillStyle=e()<.5?"#152855":"#243970",_.fillRect(m+1,v+1,31,31),_.fillStyle="#779ade",_.fillRect(m+16,v,1,32)}),metalness:.35,roughness:.28,side:Kt}),f=rn(384,240,_=>{_.fillStyle=n.china?"#d92222":"#a82432",_.fillRect(0,0,384,240);function m(v,S,E,w=0){_.beginPath();for(let R=0;R<10;R++){const y=R*at/5+w,b=R%2?E*.39:E;_.lineTo(v+Math.sin(y)*b,S-Math.cos(y)*b)}_.fill()}if(n.china){_.fillStyle="#f6de48",m(64,60,36);for(const[v,S]of[[128,24],[154,48],[154,84],[128,108]])m(v,S,12,Math.atan2(64-v,S-60))}else{_.fillStyle="#ebe8df";for(let v=1;v<13;v+=2)_.fillRect(0,240*v/13,384,240/13);_.fillStyle="#193566",_.fillRect(0,0,159,130),_.fillStyle="#ebe8df";for(let v=0;v<9;v++)for(let S=0;S<6-v%2;S++)m(13+26*S+13*(v%2),7+14.4*v,5.6)}}),d=new kt({side:Kt,map:f,roughness:.84,metalness:.04});function h(_,m,v,S){i(st,.022,[_,m-.77,v],[_,m,v]),o(new yn(S,24,8,0,2*at,0,1.25).scale(1,.43,1),Bt,_,m,v,-2.36),r($t,S*.75,S*.08,S*.75,_,m+.09*S,v+.09*S,.79);for(let E=0;E<3;E++){const w=E*2*at/3;i(pt,.009,[_+S*.79*Math.cos(w),m+S*.6*Math.sin(w),v-S*.6*Math.sin(w)],[_,m+S*.64,v+S*.64])}r(c,.055,.05,.055,_,m+S*.64,v+S*.64)}const x=n.china,M=x?1.05:2.08,g=x?1.32:2.35;o(new tn(M,M,x?1.04:1.72,8),c,0,g,0,0,at/8);for(const _ of[-1,1])for(const m of[-1,1]){const v=_*M*1.5,S=m*M*1.5;s(c,x?.24:.46,.1,v,.068,S),s($t,x?.13:.31,.07,v,.15,S),o(new tn(x?.105:.18,x?.24:.46,.09,22),c,v,.124,S);for(const E of[.165,.29,.63,.72]){const w=R=>[v*(1-.58*R),.18+R*(g+.1),S*(1-.58*R)];i(E>.5?pt:st,x?.089:.118,w(E),w(E+.039))}for(const E of[-1,1])i(st,.025,[v,.16,S],[v*.48+E*.16,g*.71,S*.48-E*.16]),i(pt,.019,[v*.75,.52*g,S*.75],[v*.39+E*.34,g*.86,S*.39-E*.34]);i(st,.068,[v,.18,S],[v*.42,g+.28,S*.42]),i(c,.105,[v*.8,g*.32,S*.8],[v*.5,g,S*.5]);for(const E of[0,1])i(pt,.045,[v,.19,S],[E?0:v*.55,g*.68,E?S*.55:0]);t(pt,.13,g*.67,.13,_*.65*M,g,m*.65*M)}if(o(new tn(.21*M,.43*M,g*.41,24),$t,0,g*.49,0),x){t(st,1.92,.12,1.92,0,1.89,0);for(const _ of[-1,1]){t(pt,1.56,.055,1.39,1.83*_,1.89,0,.25),t(u,1.49,.059,1.34,1.83*_,1.9,0,.25);for(const m of[-.55,.55])i(st,.026,[.8*_,1.21,m],[2*_,1.83,m]);i(st,.022,[.79*_,1.89,-.68],[.79*_,2.83,-.68]),t(st,.28,.075,3.82,.44*_,.73,2.64,.395);for(let m=0;m<21;m++)t($t,.31,.05,.035,.44*_,1.48-m*.068,1.02+m*.164,.395)}for(const _ of[-1,1]){for(let m=0;m<4;m++)t(st,.052,.055,1.41,_*(1.059+m*.513),1.912,0,.25),t(pt,.043,.09,.07,_*.44,1.43-m*.48,1.12+m*1.15,.395);t(Bt,.39,.51,.14,_*.61,1.45,.818);for(let m=0;m<7;m++)t($t,.304,.023,.057,_*.61,1.265+m*.057,.894);t(c,.21,.146,.264,_*.81,2.01,.624),s(pt,.058,.102,_*.81,2.01,.778,at/2);for(const m of[0,1,2])i(Bt,.011,[_*.79,2.74-m*.08,-.68],[_*(1.09-m*.06),2.74-m*.08,-.68])}for(let _=0;_<19;_++)t(st,.029,.028,.25,-.86+_*.095,1.971,.816);t(Bt,.53,.48,.68,-.44,2.13,0),h(.45,2.68,-.13,.44),t(d,.53,.32,.01,0,1.64,.975)}else{o(new tn(1.85,2.17,.26,8),pt,0,3.26,0,0,at/8),t($t,2.3,2.1,2.6,0,4.48,-.36);const _=rn(512,512,L=>{L.fillStyle="#b8b9b2",L.fillRect(0,0,512,512);for(let F=0;F<512;F+=128)for(let X=0;X<512;X+=86){L.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",L.fillRect(X+1,F+1,84,126),L.strokeStyle="#676965",L.strokeRect(X+1,F+1,84,126);for(let B=0;B<8;B++)L.fillStyle="#565752",L.fillRect(X+4+B*11,F+4,2,2),L.fillRect(X+4+B*11,F+122,2,2)}}),m=new kt({map:_,bumpMap:_,bumpScale:.014,metalness:.19,roughness:.51});o(new tn(1.43,1.43,1.75,8),m,0,4.64,.74,at/2,0,at/8);for(const L of[-1,1]){t(pt,.99,1.53,1.75,1.37*L,4.46,-.69),r(L<0?c:st,.53,.74,.69,1.54*L,4.8,.35),t($t,.62,.9,.66,L*.93,5.48,-.48);for(const F of[-.95,.56])s(pt,.11,.37,L*1.91,4.27,F);i(st,.021,[L*.72,5.43,0],[L*.72,6.98,0]),i(Bt,.025,[L*.52,6.83,0],[L*.92,6.83,0]),i(st,.037,[L*.27,3.38,2.11],[L*.27,.28,3.58])}for(let L=0;L<6;L++)t(pt,.033,1.57,.045,-1.36+L*.54,2.38,1.93),t(st,.28,.114,.12,-.74+L*.296,5.56,1.42);for(const L of[-1,1]){for(let F=0;F<4;F++)t(st,.024,.91,.04,L*(1.2+F*.11),4.41,.96);i(Bt,.024,[L*.54,3.51,2.39],[L*.54,4.06,2.39]),i(Bt,.024,[L*.54,4.06,2.39],[L*.54,4.28,1.61]),i(st,.039,[L*.6,3.51,2.39],[L*.6,3.02,1.91])}t(pt,1.01,1.14,.14,0,4.05,1.675),t(Bt,.93,1.06,.14,0,4.05,1.68),t(d,.56,.32,.025,0,4.17,1.77),t(st,1.34,.12,1.06,0,3.46,2.01);for(let L=0;L<10;L++)t(st,.53,.044,.095,0,.43+L*.305,3.5-L*.145);h(-.75,6.35,-.48,.57),h(-1.43,6.76,.41,.53),i(st,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),i(pt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(pt,.71,.143,.17,.27,5.86,1.527);for(let L=0;L<6;L++)t(st,.043,.14,.038,.012+.099*L,5.86,1.621);for(const L of[-1,1]){t(pt,1.09,.072,.41,L*.7,5.412,1.778,0,0,-L*.149),t(st,1.113,.026,.408,L*.7,5.461,1.775,0,0,-L*.149),t(pt,.16,.78,.26,L*1.228,4.976,1.55,0,0,L*.21),t(c,.225,.62,.25,L*1.183,4.12,1.41);for(let F=0;F<7;F++)t(F%2===0?$t:pt,.031,.55,.33,L*(.46+.132*F),5.691,.787);i(st,.021,[L*.18,5.56,1.652],[L*.14,4.68,1.659]),t(pt,.36,.22,.1,L*.69,4.303,1.68);for(let F=0;F<4;F++)t(st,.31,.017,.028,L*.69,4.227+F*.05,1.74)}const v=new kt({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const L of[-1,1]){const X=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([B,$])=>new Ce(L*B,$));o(new Mc(new Ch(X)),v,0,0,1.686);for(let B=0;B<4;B++){const $=X[B],oe=X[(B+1)%4];i(pt,.055,[$.x,$.y,1.68],[oe.x,oe.y,1.68]),i($t,.016,[$.x,$.y,1.734],[oe.x,oe.y,1.734])}for(let B=0;B<4;B++)t($t,.035,.31,.043,L*(.71+.095*B),4.24,1.646);i(Bt,.024,[L*.46,4.59,1.78],[L*1.21,4.53,1.68]),t($t,.13,.44,.06,L*.49,4.04,1.764);for(const B of[3.69,4.39])t(st,.21,.09,.065,L*.45,B,1.8);i(pt,.045,[L*.44,3.34,2.42],[L*.44,.32,3.76]);for(const B of[-1.12,.86]){t(c,.43,.4,.52,L*1.91,4.55,B);for(const $ of[-1,1])o(new tn(.079,.145,.24,12),$t,L*2.15,4.55+$*.11,B,0,0,L*at/2),s(pt,.14,.01,L*2.276,4.55+$*.11,B,0,0,at/2),o(new tn(.065,.133,.24,12),pt,L*1.89,4.55+.31*$,B,0,0,$>0?at:0)}for(let B=0;B<3;B++)t(B===1?pt:c,.49,.51,.19,L*1.26,1.77+B*.55,1.62),t($t,.54,.03,.22,L*1.26,1.54+B*.55,1.62)}for(let L=0;L<11;L++)t($t,.7,.021,.018,0,3.535,1.65+.084*L);t(pt,.34,.107,.049,0,3.782,1.77),i(st,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),o(new tn(.55,.71,.31,24),pt,0,6.01,.74),s(st,.56,.065,0,6.195,.74),s(pt,.41,.067,0,6.206,.74);for(let L=0;L<24;L++){const F=L*at/12;s(Bt,.021,.048,.497*Math.cos(F),6.24,.74+.497*Math.sin(F))}const S=[];for(let L=0;L<30;L++)S.push(J(-3.76-.097*L,.016,5+.36*Math.sin(L*.41)));o(new rs(new Gs(S),54,.014,5),pt,0,0,0),o(new tn(.28,.56,.17,12),Bt,-6.64,.11,4.78),s(c,.24,.34,-6.64,.36,4.78),s(st,.26,.057,-6.64,.55,4.78);for(let L=0;L<3;L++){const F=L*at*2/3;i(pt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(F),.015,4.78+.63*Math.cos(F)])}const E=new un(1.52,.94,32,6),w=E.attributes.position;for(let L=0;L<w.count;L++)w.setZ(L,.067*Math.sin(14*w.getX(L)+w.getY(L)*3)+.04*Math.cos(w.getX(L)*8));o(E,d,5.49,1.91,3),s(st,.022,2.48,4.72,1.24,3),t(st,1.57,.025,.025,5.49,2.39,3),t(Bt,.85,.08,.63,-3.8,.41,5,.7);for(let L=0;L<10;L++)for(let F=0;F<6;F++)t(11720427,.06,.04,.062,-4.16+.08*L,.61-.062*F,4.85+.074*F,.7);for(const L of[-1,1])i(st,.026,[-3.8+L*.34,0,5.29],[-3.8+L*.34,.46,4.93]);const R=-5.2,y=7.8;for(let L=0;L<3;L++){const F=L*at*2/3+.3;i(st,.014,[R+.42*Math.cos(F),0,y+.42*Math.sin(F)],[R,1.18,y])}t(Bt,.28,.22,.44,R,1.3,y,0,.45),s(pt,.065,.14,R+.11,1.3,y-.21,at/2,0,-.45);const b=3.3,T=6.4;s(st,.014,1.65,b,.82,T),t(st,.36,.016,.016,b,1.62,T,0,.35);const C=new kt({color:15594231,metalness:.38,roughness:.28,side:Kt});o(new un(.32,1.22),C,b,.98,T,0,.35);const D=-6.8,O=-1.8;for(let L=0;L<3;L++){const F=L*at*2/3;i(st,.018,[D+.62*Math.cos(F),0,O+.62*Math.sin(F)],[D,1.42,O])}o(new yn(.86,20,8,0,2*at,0,1.08).scale(1,.36,1),new kt({color:13222578,metalness:.55,roughness:.42,wireframe:!0}),D,1.92,O,-2.25),i(c,.026,[D,1.42,O],[D,2.24,O+.34]),t(st,.48,.22,.32,1.65,.11,4.85,0,-.22),t(pt,.46,.04,.3,1.65,.23,4.85,0,-.22)}if(n.id==="a12"){for(let v=0;v<3;v++){const S=v*at*2/3,E=Math.cos(S),w=Math.sin(S);s(Bt,.28,.09,8+E*1.9,.05,-7+w*1.9),i(Bt,.05,[8+1.9*E,.1,-7+1.9*w],[8,1.48,-7]),i(Bt,.038,[8+1.9*E,.1,-7+1.9*w],[8,.71,-7])}t(Bt,1.05,.58,.92,8,1.04,-7),s(Bt,.052,2.07,8,2.02,-7),h(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(n.id==="a14"){for(const _ of[-1,1])s(pt,.26,.134,6.4+.48*_,.263,5,0,0,at/2),s(st,.17,.14,6.4+.48*_,.263,5,0,0,at/2),i(st,.022,[6.4+.41*_,.34,5],[6.4+.28*_,.89,6.28]);t(st,.58,.04,.04,6.4,.89,6.28),t(Bt,.94,.26,1.16,6.4,.52,5);for(let _=0;_<4;_++)s($t,.07,.72,6.08+_*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(x||n.rover){const _=x?4:6.7,m=x?5.4:6.5,v=x?.58:.92,S=x?3:2;for(const E of[-1,1])for(let w=0;w<S;w++){const R=(w/(S-1)-.5)*(x?1.03:2.26),y=x?.165:.39;s(pt,y,.19,_+v*E,y,m+R,0,0,at/2),s(x?c:$t,y*.65,.2,_+v*E,y,m+R,0,0,at/2);for(let b=0;b<18;b++){const T=b*at/9;t(st,.205,.02,.024,_+v*E,y+y*Math.cos(T),m+R+y*Math.sin(T),T)}i(st,.032,[_+v*E,y,m+R],[_,.48,m+R*.61])}if(t(c,v*1.58,.36,x?1.38:2.65,_,.5,m),x){for(const w of[-1,1])t(u,.71,.038,1.28,_+.86*w,.72,m,0,0,.12*w),t(pt,.71,.025,1.29,_+.86*w,.687,m,0,0,.12*w);t(Bt,.85,.055,1.29,_,.71,m),t(d,.39,.23,.01,_,.5,m+.695),s(st,.038,.72,_,1.03,m+.38),t(Bt,.4,.16,.18,_,1.41,m+.38),t(pt,.47,.18,.123,_,1.416,m+.45);for(const w of[-1,1]){const R=_+.134*w;for(const[y,b,T]of[[.087,.53,st],[.073,.55,pt],[.047,.564,2707820],[.029,.57,pt]])s(T,y,.02,R,1.414,m+b,at/2);t($t,.045,.39,1.42,_+.454*w,.51,m),t(Bt,.146,.104,.092,_+.332*w,.606,m+.713),s(pt,.035,.056,_+.332*w,.606,m+.78,at/2);for(const y of[-.64,0,.64])t(st,.697,.046,.019,_+.86*w,.723,m+y,0,0,.12*w);for(const y of[.51,1.21])t(st,.017,.052,1.303,_+y*w,.718+(y-.86)*.12,m);for(let y=0;y<3;y++){const b=_+v*w,T=(y-1)*.515;i(Bt,.036,[b,.17,m+T],[_+.51*w,.42,m+T*.54]),i($t,.022,[b,.184,m+T],[_+.51*w,.39,m+T*.54-.18]),s(st,.062,.253,b,.165,m+T,0,0,at/2);for(let C=0;C<8;C++){const D=C*at/4;i($t,.009,[b+w*.106,.165,m+T],[b+w*.106,.165+.136*Math.sin(D),m+T+.136*Math.cos(D)])}}}for(let w=0;w<9;w++)s(w%3?st:pt,.048,.027,_,.784+w*.063,m+.38);const E=[J(_-.13,.75,m+.25),J(_-.059,.86,m+.42),J(_-.071,1.2,m+.42),J(_,1.376,m+.39)];o(new rs(new Gs(E),14,.013,6),pt,0,0,0),s(Bt,.155,.079,_,.77,m+.38),t($t,.42,.095,.31,_+.18,.781,m-.27);for(let w=0;w<8;w++)t(pt,.022,.021,.265,_+.028+w*.044,.836,m-.27);s(st,.011,.643,_+.326,1.053,m-.49),r(Bt,.03,.03,.03,_+.326,1.37,m-.49),h(_-.2,1.12,m-.37,.24),i(st,.024,[_-.22,.46,m+.68],[_-.34,.52,m+1.04]),i(c,.019,[_-.34,.52,m+1.04],[_-.26,.34,m+1.28]),s(pt,.052,.09,_-.26,.28,m+1.31,.4),s(st,.04,.44,-.32,2.52,.36),t(Bt,.24,.16,.2,-.32,2.78,.36),s(pt,.048,.06,-.32,2.78,.48,at/2)}else{for(const E of[-1,1])t(Bt,.55,.64,.1,_+E*.39,1,m-.34,-.21);h(_+.58,1.71,m+.9,.42),s($t,.023,2,_-.62,1.37,m+.94)}}const p=a();for(const _ of p.children)_.castShadow=_.receiveShadow=!0;return p}function ay(n){const e=ii();if(!n.china)for(let t=0;t<39;t++){const i=t/38,r=i<.47?i*10:4.7+(i-.47)*5,s=3.84+Math.sin(i*at)*1.65+(t%2?.11:-.11)+Math.max(i-.48,0)*11,o=i<.47?-.33:-1.12;for(let a=0;a<9;a++)e.box(4802372,.023,.006,.119,r+(a-4)*.032*Math.cos(o),.006,s-(a-4)*.032*Math.sin(o),0,o)}if(n.rover||n.china){const t=n.china?4:6.7,i=n.china?5.4:6.5;if(n.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,o=s*at,a=t*.5;for(const l of[-1,1]){const c=a+l*(n.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,a-c*Math.cos(o),.0045,i-.4+c*Math.sin(o),0,o)}}}return e.end()}function ly(n,e,t){const i=Array.from({length:37},()=>{const g=t()*at*2,p=2+t()**2*28,_=22+p+t()*114;return[_*Math.sin(g),_*Math.cos(g),p]});if(e.custom){i.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let g=0;g<22;g++){const p=t()*2*at,_=1.9+5*t(),m=13+_+t()*47;i.push([Math.sin(p)*m,Math.cos(p)*m,_])}}function r(g,p){const _=Math.hypot(g,p);if(!e.custom&&_<14)return 0;let m=.28*Math.sin(g*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(g*1.18-p*1.31);m+=e.relief*.47*Math.sin(g*.082)*Math.cos(p*.046);for(const[w,R,y]of i){const b=((g-w)**2+(p-R)**2)/(y*y);b<2.25&&(m+=y*(.075*Math.exp(-12*(b-1)**2)-.24*(1-jr(b,0,1))))}const v=Math.atan2(g,p),S=e.seed,E=1.7+.58*Math.sin(7*v+S)+.32*Math.cos(v*21)+.13*Math.cos(v*49+S)+.06*Math.cos(133*v);return m*(e.custom?jr(_,2,6):jr(_,14,32))+e.relief*E*3.7*jr(_,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const s=new un(520,520,244,244).rotateX(-at/2),o=s.attributes.position,a=[];for(let g=0;g<o.count;g++){const p=o.getX(g),_=o.getZ(g),m=r(p,_);o.setY(g,m),s.attributes.uv.setXY(g,p/8,_/8);const v=e.custom?0:Math.exp(-.087*(p*p+_*_)),S=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*_));a.push(S,S*.968,S*.95)}s.setAttribute("color",new ot(a,3)),s.computeVertexNormals();const l=rn(768,768,(g,p,_)=>{const m=g.createImageData(p,_);for(let v=0;v<m.data.length;v+=4){const S=132+68*t()+31*t();m.data.set([S,S,S,255],v)}g.putImageData(m,0,0);for(let v=0;v<480;v++){const S=t()*p,E=t()*_,w=t()*74+7,R=g.createRadialGradient(S,E,0,S,E,w);R.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),R.addColorStop(1,"#88888800"),g.fillStyle=R,g.fillRect(S-w,E-w,2*w,2*w)}for(let v=0;v<14e3;v++){const S=t()*p,E=t()*_,w=.4+t()**8*5;g.fillStyle="#25252859",g.beginPath(),g.ellipse(S+w*.61,E,w*1.24,w*.68,-.3,0,2*at),g.fill(),g.fillStyle="#e3dfda6b",g.beginPath(),g.arc(S,E,w*.71,0,2*at),g.fill()}});l.wrapT=l.wrapS=ir,l.anisotropy=4;const c=new kt({vertexColors:!0,map:l,bumpMap:l,bumpScale:.026,roughness:1});if(e.id==="a17"){const g=new St(new sa(1.2,29),new kt({map:l,color:11626561}));g.rotation.x=-at/2,g.position.set(-5.6,.003,2.7),g.scale.y=.57,g.receiveShadow=!0,n.add(g)}const u=new St(s,c);u.receiveShadow=!0,n.add(u);const f=new is(1,2),d=f.attributes.position;for(let g=0;g<d.count;g++){const p=d.getX(g),_=d.getY(g),m=d.getZ(g),v=.86+.15*Math.sin(5*p+3*m)*Math.cos(7*_)+.084*Math.cos(11*m-3*_);d.setXYZ(g,p*v+.21*_,Math.min(.61,_*v),m*v)}f.computeVertexNormals();const h=new rr(f,new kt({map:l,bumpMap:l,bumpScale:.067,roughness:1}),2700),x=new Vt,M=new tt;for(let g=0;g<h.count;g++){const p=t()*at*2,_=1+t()**2*103,m=Math.cos(p)*_,v=Math.sin(p)*_,S=.018+t()**7*(_<11?.14:_<21?.42:1.56);x.position.set(m,r(m,v)-S*.18,v),x.scale.set(S*(1+t()*.88),S*.77,S),x.rotation.set(t(),t()*6,t()*.7),x.updateMatrix(),h.setMatrixAt(g,x.matrix),h.setColorAt(g,M.setScalar(.18+t()*.49))}return h.castShadow=h.receiveShadow=!0,n.add(h),r}function cy(n,e,t,i){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Ot;n.add(o);const a=ly(o,t,s);t.custom||o.add(oy(t,s),ay(t));const l=new Jl(16774631,3.48);l.position.set(-33,17,13),l.castShadow=!0;const c=l.shadow;c.mapSize.setScalar(i?1024:2048),Object.assign(c.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),c.camera.updateProjectionMatrix(),c.bias=-15e-5,c.normalBias=.023,c.autoUpdate=!1,c.needsUpdate=!0,e.shadowMap.enabled=!0,o.add(l,l.target,new Dh(10859222,12893618,.39));const u=new Ot;n.add(u);const f=[];for(let I=0;I<3e3;I++)f.push(...J().setFromSphericalCoords(2700,Math.acos(s()),s()*at*2));const d=new Ct;d.setAttribute("position",new ot(f,3)),u.add(new Xo(d,new Hs({color:8489121,size:1.1,sizeAttenuation:!1})));const h=Math.asin(Math.cos(t.lat*at/180)*Math.cos(t.lon*at/180));let x;if(h>0){const I=new Ph().load("./maps/2k_earth_daymap.jpg");I.colorSpace=En,x=new Ot;const K=new St(new yn(28,48,32),new kt({map:I,emissiveMap:I,emissive:8165320,roughness:.72})),he=new St(new yn(29.8,36,24),new Lt({color:5089535,transparent:!0,opacity:.26,side:Zt,blending:nr,depthWrite:!1}));x.add(K,he),x.position.set(.35*Math.cos(h),Math.sin(h),-.94*Math.cos(h)).setLength(1580),K.rotation.set(.46,-.74,-.3),u.add(x)}const M=180,g=new Float32Array(M*3),p=new Float32Array(M*3),_=new Float32Array(M),m=new Ct;m.setAttribute("position",new xn(g,3).setUsage(Er));const v=rn(64,64,I=>{const K=I.createRadialGradient(32,32,0,32,32,32);K.addColorStop(0,"rgba(225,220,210,0.65)"),K.addColorStop(.5,"rgba(175,170,162,0.22)"),K.addColorStop(1,"rgba(140,136,130,0)"),I.fillStyle=K,I.fillRect(0,0,64,64)}),S=new Hs({map:v,size:.42,transparent:!0,opacity:.55,depthWrite:!1,color:14341320}),E=new Xo(m,S);E.frustumCulled=!1,o.add(E);let w=0;function R(I,K,he,ue,q,ee){for(let me=0;me<ue;me++){const Me=w++%M,Te=Me*3,Ze=s()*at*2,Ge=.15+s()*q;g[Te]=I+Math.cos(Ze)*Ge,g[Te+1]=K+.05,g[Te+2]=he+Math.sin(Ze)*Ge;const N=.6+s()*1.8;p[Te]=Math.cos(Ze)*N*q,p[Te+1]=ee*(.45+s()*.75),p[Te+2]=Math.sin(Ze)*N*q,_[Me]=.65+s()*.55}}function y(I){let K=!1;for(let he=0;he<M;he++){const ue=he*3;if(_[he]>0){K=!0,_[he]=Math.max(0,_[he]-I),g[ue]+=p[ue]*I,g[ue+1]+=p[ue+1]*I,g[ue+2]+=p[ue+2]*I,p[ue+1]-=1.62*I;const q=a(g[ue],g[ue+2])+.02;g[ue+1]<q&&(g[ue+1]=q,_[he]=0)}else g[ue+1]=-999}E.visible=K,K&&(m.attributes.position.needsUpdate=!0)}const b=J(),T=J(),C=t.custom?0:t.china?10.9:t.rover?17:14,D={site:t,group:o,sky:u,location:t,altitude:0,speed:0,descent:0,stepped:!1,eye:b,reset:$,update:oe,dispose:G};let O=0,L=0,F=0,X=0,B=!1;D.earthrise=I=>{if(!x)return;const K=-.04+.32*jr(I,0,9);x.position.set(-.24,Math.sin(K),-Math.cos(K)).setLength(1580),x.scale.setScalar(1.52)};function $(){x&&(x.scale.setScalar(1),x.position.set(.35*Math.cos(h),Math.sin(h),-.94*Math.cos(h)).setLength(1580)),D.rise=null,D.descent=4,D.stepped=!1,O=L=F=X=0,B=!1,_.fill(0),b.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,C+14),oe(0,J(),1)}function oe(I,K,he,ue=!1){if(T.copy(b),D.stepped=!1,K.lengthSq()&&(D.descent=0),D.descent){const Ge=D.descent;D.descent=Math.max(0,D.descent-I);const N=jr(D.descent,0,4);b.z=C+14*N,b.y=1.64+(t.custom?22:6.36)*N,I>0&&D.descent>0&&D.descent<2.6&&!t.custom&&R(0,a(0,0),0,Math.ceil(3+4*(1-D.descent/2.6)),2.4,.55),Ge>0&&D.descent===0&&R(b.x,a(b.x,b.z),b.z,18,1.5,.7)}else{if(D.guided&&K.lengthSq()===0){const $e=jr(D.guided,4,10);b.z=C-(t.china?2.25:5.7)*$e,b.x=t.china?1.8+1.06*$e:1.74-1.96*$e,O=D.guided>4&&D.guided<10?Math.abs(Math.sin((D.guided-4)*2.4))*(ue?.05:.16):Ee.damp(O,0,8,I)}else{const $e=K.length(),Fe=I*Yr(he*1.9,.06,18)/Math.max(1,$e),Ue=Math.hypot(K.x,K.z),xe=a(b.x,b.z)+1.64;if(K.y>.22||b.y-O-F>xe+.65)O=Ee.damp(O,0,10,I),L=0,F=Ee.damp(F,0,10,I),B=!1,b.addScaledVector(K,Fe);else{b.x+=K.x*Fe,b.z+=K.z*Fe,K.y<-.22&&(b.y+=K.y*Fe),Ue>.04&&I>0&&(X+=I*2.8,O<=.001&&L<=0&&(L=ue?Yr(.92+Math.log1p(he)*.12,.88,1.15):Yr(1.52+Math.log1p(he)*.28,1.45,2.2),B=!0)),(O>0||L>0)&&(L-=(ue?2.4:3.1)*I,O+=L*I,O<=0&&(O=0,L=0,B&&(B=!1,F=ue?-.025:-.085,D.stepped=!0,R(b.x,a(b.x,b.z),b.z,10,.45,.62)))),F=Ee.damp(F,0,11,I);const se=a(b.x,b.z)+1.64;b.y=se+O+F}}const Ge=Math.hypot(b.x,b.z);Ge>108&&(b.x*=108/Ge,b.z*=108/Ge);const N=t.china?1.46:2.41;if(!t.custom&&b.y<(t.china?3.2:6.6)&&Math.hypot(b.x,b.z)<N){const $e=Math.atan2(b.z,b.x);b.x=Math.cos($e)*N,b.z=Math.sin($e)*N}b.y=Yr(b.y,a(b.x,b.z)+1.52,52)}I>0&&y(I);const q=t.lat*at/180,ee=Math.hypot(b.x,b.z-C)/1737e3,me=Math.atan2(b.x,C-b.z),Me=Math.asin(Yr(Math.sin(q)*Math.cos(ee)+Math.cos(q)*Math.sin(ee)*Math.cos(me),-1,1)),Te=t.lon+Math.atan2(Math.sin(me)*Math.sin(ee)*Math.cos(q),Math.cos(ee)-Math.sin(q)*Math.sin(Me))*180/at;D.location={lat:Me*180/at,lon:(Te+540)%360-180},D.altitude=Math.max(1.64,b.y-a(b.x,b.z)),D.speed=I?T.distanceTo(b)/I/1e3:0;const Ze=!ue&&O>0?Math.sin(X)*.045*Math.min(1,O*4):0;o.position.set(-(b.x+Ze),-b.y,-b.z),o.updateMatrixWorld(),c.updateMatrices(l)}function G(){const I=new Set;for(const K of[o,u])K.removeFromParent(),K.traverse(he=>{he.geometry?.dispose(),he.material&&I.add(he.material)});for(const K of I)K.map?.dispose(),K.dispose();c.dispose(),e.shadowMap.enabled=!1}return $(),D}function uy(){const n=[new z(-.97,.243,0),new z(.97,-.243,0),new z],e=[new z(.5062,.4324,.06),new z(.4422,.4324,-.06),new z(-.9484,-.8648,0)],t=new z;function i(f){for(let d=1;d<3;d++)for(let h=0;h<d;h++){t.subVectors(n[h],n[d]);const x=f/(t.lengthSq()*t.length());e[d].addScaledVector(t,x),e[h].addScaledVector(t,-x)}}function r(f){for(let d=0;d<3;d++)n[d].addScaledVector(e[d],f)}const s=1/128,o=s/(2-Math.cbrt(2)),a=s-2*o;let l=0,c=0;function u(f,d){for(l+=f;l>=s;)i(o/2),r(o),i((o+a)/2),r(a),i((o+a)/2),r(o),i(o/2),l-=s,++c%4===0&&d?.(n)}return{p:n,v:e,advance:u}}const vn={rate:1,time:0};let vu=1;const On={get value(){return vn.rate||vu},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(n){vn.rate=vu=10**(Math.max(0,Math.min(1,n))*4-2)},nudge(n){this.set(this.fraction+n/400)},pause(){vn.rate=vn.rate?0:vu}},Ko=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],Gu=J(0,1,0),sm=[];function Tc(n,e,t){for(const[i,r]of n.entries()){const s=le[r],o=le[e].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/t[i]},sm.push(s)}}Tc(Ko,"sun",[45,67,98,130,178,242,311,402]);Tc(["station","moon"],"earth",[1/0,32]);Tc(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);Tc(["titan"],"saturn",[65]);const Bh=["alpha","beta","proxima"].map(n=>le[n]),kh=le.tris.p.clone().add(J(0,38e5,-125e5)),hy=le.tris.p.clone().sub(kh),fy=le.tri.p.clone().sub(le.tris.p),md=uy(),dy=new Fn().setFromEuler(new _n(.68,-.34,.22)),om=()=>vn.time*.008;for(const n of Bh)n.trail={points:Array.from({length:128},()=>J()),next:0,count:0};function am(n,e){n.copy(e).applyQuaternion(dy).multiplyScalar(445e4).add(kh)}function py(n){for(let e=0;e<3;e++){const t=Bh[e].trail;am(t.points[t.next],n[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function lm(n){md.advance(n*2.6,py);for(let e=0;e<3;e++)am(Bh[e].p,md.p[e])}lm(0);function my(n){const e=vn.time+=n*vn.rate;for(const t of sm){const i=t.orbit;i.angle=e*i.omega,t.p.copy(i.offset).applyAxisAngle(Gu,i.angle).add(i.center)}le.tris.p.copy(hy).applyAxisAngle(Gu,om()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(kh),le.tri.p.copy(le.tris.p).add(fy),lm(n*vn.rate)}const Xs=new Fn().setFromEuler(new _n(.4,-.51,.3,"ZYX")),Ql=J(0,0,1).applyQuaternion(Xs),ec={m31:new _n(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new _n(-Math.acos(.127),0,-.1,"ZYX")},tc={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]};for(const n of zi)tc[n.id]=[.5+n.lon/360,.5+n.lat/180];const mi={blueRing:["进入蓝色星环","m31",()=>J(.19,-.57,.114).applyEuler(ec.m31).multiplyScalar(le.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>J(-.25,-.71,.066).applyEuler(ec.opo0328a).multiplyScalar(le.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>J(0,0,le.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>J(0,0,le.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>J(0,0,le.earth.r*1.36)],aurora:["极地极光","earth",()=>J(0,0,le.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>Ql.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>J(0,7.5,3.6).multiplyScalar(wn)],earthMoon:["地月公转","earth",()=>J(0,89500,24e3)],rings:["穿入土星环","saturn",()=>J(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*le.saturn.r).applyAxisAngle(J(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>J(-.21,.046,.085).multiplyScalar(le.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>J(0,0,le.tris.r*9.5).applyAxisAngle(Gu,om())],pale:["回望暗淡蓝点","voyager",()=>J(0,0,.008)],rise:["月面地出","moon",()=>J(0,0,le.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>J(0,0,le.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>J(0,4.3,6.3).multiplyScalar(le.hole.r)],home:["返回舱外","station"]};for(const n of zi)mi[n.id]=[n.name,"moon",()=>J(0,0,le.moon.r*1.008)];for(const n of["sun","earth","moon","saturn","jupiter","tris"])mi[n]=["近看"+le[n].name,n,()=>J(0,0,le[n].r*1.055)];function Za(n,e=t=>t.d){const t=(s,o,a)=>{const l=Math.max(0,Math.min(1,(s-o)/(a-o)));return 1-l*l*l*(l*(l*6-15)+10)};if(n===le.earth||n===le.moon){const s=n===le.earth,o=s?le.moon:le.earth;return 1-(s?.922:.72)*t(e(o),o.r*3.2,o.r*3.2+24e3)}if(n!==le.sun)return 1;let i=0,r=1;for(const s of Ko){const o=le[s],a=t(e(o),Math.max(76e3,o.r*6),Math.max(14e5,o.r*34));a>i&&(i=a,r=Math.min(1,.015*Math.sqrt(wn*e(n))/n.r))}return 1-(1-r)*i}const cm=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings",10],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。","三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。","suns",16],["tris","三体星","向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。","高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。"],["tri","智子实验场","前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。","抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。","lab",15],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。",!1,10],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm",10],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],jt=cm.map(([n,,,e,t=!1,i=7],r)=>[n,Ld(r,e),t,i]),ss=cm.map(([,n,e])=>[et(n),ki.startsWith("zh")?et(e):et("下一站 · ")+et(n)]);function um(n){return n>Ht?Number((n/Ht).toPrecision(3))+" 光年/s":n>Jo?Number((n/Jo).toPrecision(3)).toLocaleString("en-US")+" c":n<1?(n*1e3).toFixed(1)+" m/s":ni(n)+"/s"}const _o=J(),gy=new Fn;function hm(n,e){return _o.copy(n).normalize().applyQuaternion(gy.copy(e).invert()),{angle:Math.atan2(_o.x,_o.y),behind:_o.z>0,aligned:_o.z<-.988}}function fm(n){return n.route?n.route.p<.5?"加速":"减速":n.speed?"推进":"悬停"}const dm=-Math.atan2(.62,1.62);function vy(n){const e=rn(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=In;const t=e.image.getContext("2d"),i=new Ot;n.add(i);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new St(new un(1.12,.254),new Lt({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=dm,s.renderOrder=8090;const o=new St(new _c(.023,.07,4),new Lt({...r,color:16761451}));o.renderOrder=8091,i.add(s,o);let a="",l=0;return function(u,f,d,h,x,M,g,p,_,m=null){if(i.visible=f.active&&!f.menu&&(!!_||x>=0||!!p||f.source!=="controller"&&!!d.route),!i.visible)return;i.position.copy(f.head),i.quaternion.copy(f.orientation);const{angle:v,behind:S,aligned:E}=hm(d.route?.sight||h.delta,f.orientation),R=h.id==="voyager"&&x>=0&&jt[x][2]===!0?Ee.clamp(-h.delta.z*1e3-1.119+f.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(R/1.62),s.scale.setScalar((x>=0?1.22:1)*R/1.62),o.visible=!_&&!E&&x<0&&!p,o.rotation.z=-v,o.position.set(.53*Math.sin(v),.37*Math.cos(v),-1.35),u<l)return;l=u+(_?.progress!=null?.05:.16);const y=(Math.round(Math.atan2(f.look.x,-f.look.z)*180/Math.PI)+360)%360,b=_?_.title:p?"星际漫游  ·  旅程已中断":x>=0?"星际漫游   "+String(x+1).padStart(2,"0")+" / "+jt.length+"     "+ss[x][0]+"   ·   "+(M?"已暂停":d.route?"前往途中":"到站观景"):h.name+(S?" · 身后":"")+"    "+y+"°   "+(M?"暂停":fm(d))+"  "+um(M?0:d.speed),T=_?.hint||p||(x>=0?M?f.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":g:d.route?"距目标 "+ni(h.d):f.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),C=et(b),D=g===T?T:et(T),O=_?.progress??m,L=Math.round(448*(O||0)),F=C+D+(O!=null?L:-1);if(F===a)return;a=F,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const X=t.measureText(D).width>944,B=X?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,B,1024,232-2*B,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(C,512,B+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",X){let $=Math.ceil(D.length/2);if(D.includes(" ")){let oe=$,G=1/0;for(let I=1;I<D.length-1;I++)D[I]===" "&&Math.abs(I-$)<G&&(G=Math.abs(I-$),oe=I+1);$=oe}else{for(let oe=$-3;oe<=$+3;oe++)if("。！？，、 ".includes(D[oe])){$=oe+1;break}"。！？，、".includes(D[$])&&$++}t.fillText(D.slice(0,$).trimEnd(),512,127,952),t.fillText(D.slice($).trimStart(),512,188,952)}else t.fillText(D,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,O!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-B,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-B,L,5)),e.needsUpdate=!0}}function xy(n){const e=2*Math.min(n,1-n);return e<=0?0:.5*Math.exp(2-2/e)}const Ns=n=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(n.kind),_y=Ql.clone().multiplyScalar(.00902),xu=Xs.clone().invert();function gd(n,e,t,i,r){const s=e.x*e.x+e.y*e.y,o=n.x*e.x+n.y*e.y,a=n.x*n.x+n.y*n.y-t*t,l=o*o-s*a;if(l<0||s<1e-12&&a>0)return 1/0;let c=s<1e-12?-1/0:(-o-Math.sqrt(l))/s,u=s<1e-12?1/0:(-o+Math.sqrt(l))/s;if(Math.abs(e.z)<1e-9){if(n.z<i||n.z>r)return 1/0}else{const f=(i-n.z)/e.z,d=(r-n.z)/e.z;c=Math.max(c,Math.min(f,d)),u=Math.min(u,Math.max(f,d))}return c>=0&&c<=u?Math.max(0,c-5e-5):1/0}const yy=le.voyager.p.clone().sub(le.sun.p).setLength(17);class My{stationLocal=J();anchor=le.station;offset=J(0,0,this.anchor.r*this.anchor.view);heading=J(0,0,-1);velocity=J();speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}stopMotion(){this.velocity.setScalar(0),this.speed=0}tick(e){le.voyager.p.addScaledVector(yy,e),this.route||my(e),this.locate()}locate(){let e=1/0;for(const i of nn){i.delta.subVectors(i.p,this.anchor.p).sub(this.offset),i.d=i.delta.length();let r=Ns(i)?i.d-i.r:i.d;i.id==="milky"&&i.d<i.r*.75||r<e&&(e=r,this.nearest=i)}const t=this.stationLocal.copy(le.station.delta).negate().applyQuaternion(xu);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==le.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===le.saturn){const i=le.saturn,r=Math.abs(i.delta.x*-.188+i.delta.y*.927+i.delta.z*.325)/i.r,s=Math.hypot(i.delta.x,i.delta.y,i.delta.z)/i.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*Ee.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const i=t?.custom?J(0,0,e.r*1.008):mi[t]?.[2]?.()??(t===!0?J(0,5e-5,.00169):J(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&i.applyAxisAngle(J(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const y=t==="undock";y&&i.copy(Ql).multiplyScalar(.022);const b=this.stationLocal.clone(),T=b.distanceTo(J(0,0,y?.022:.003));this.route={target:e,detail:t,end:i,from:b,dock:!0,yaw:Math.atan2(i.x,i.z),p:0,duration:Ee.clamp(T*92+2.5,3,7),length:T};return}const s=e.d,o=y=>Ns(y)||y===le.station&&e===y&&s>.026&&t!=="cabin",a=Math.max(s,i.length()),l=Math.min(a,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(i),u=c.clone().multiplyScalar(.5),f=J(),d=(y,b)=>{const T=y.clone().normalize(),C=y.length();for(const D of nn){if(!o(D))continue;const O=b?J().subVectors(D.p,e.p).sub(i):D.delta.clone(),L=D.r*(D.id==="haumea"?1.4:1.002);if(O.addScaledVector(T,-Ee.clamp(O.dot(T),0,C)).length()<L*.999999)return!1}return!0},h=c.clone().normalize(),x=J().crossVectors(h,Math.abs(h.y)<.9?J(0,1,0):J(1,0,0)).normalize();for(let y=0;y<256&&(f.subVectors(u,c),!(d(u,!1)&&d(f,!0)));y++){const b=a*.035*1.77**Math.floor(y/32);u.copy(c).multiplyScalar(.5).addScaledVector(x.clone().applyAxisAngle(h,y*2.4),b)}f.subVectors(u,c);const M=u.length(),g=f.length(),p=u.normalize(),_=f.normalize().negate();let m=Math.min(M,g)*.91;for(const y of nn)if(o(y)){const b=y.delta.clone().addScaledVector(p,-M).length()-y.r*(y.id==="haumea"?1.4:1.002);m=Math.min(m,Math.max(0,b*.97))}const v=[0];for(let y=0;y<80;y++){const b=(y+.5)/80;v.push(v[y]+2*m/80*J().lerpVectors(p,_,b).length())}const S=M-m,E=g-m,w=S+v[80]+E,R=Math.log10(1+w/Math.min(l,i.length()));this.route={detail:t,yaw:r,target:e,end:i,origin:this.anchor,from:this.offset.clone(),u:p,v:_,arc:v,cut:m,first:S,last:E,length:w,duration:Ee.clamp(3.1+R*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const i=xy(t.p),r=(t.p<.5?i:1-i)*t.length,s=(t.p>=.5?i:1-i)*t.length;if(t.dock){this.anchor=t.target;const a=Ee.smoothstep(t.p,0,1),l=t.detail==="undock",c=Ee.smoothstep(t.p,0,l?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,f=Ee.lerp(t.from.z,l?.022:.003,a),d=u?Ee.lerp(Ee.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,Ee.smoothstep(t.p,.52,1)):f;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),d).applyQuaternion(Xs),this.heading.copy(Ql).multiplyScalar(l?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const a=r-t.first;let l=0;for(;l<79&&t.arc[l+1]<a;)l++;const c=(l+(a-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const o=2*Math.min(t.p,1-t.p);if(this.speed=o>0?4*i*t.length/(t.duration*o*o):0,this.locate(),t.p===1)return this.route=null,this.stopMotion(),t.target}move(e,t,i){const r=e.lengthSq()>0;if(!r&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const s=this.stepSpeed*(i?12:1);let o,a;if(r){o=e.clone().normalize();const c=s*Math.min(1,e.length()),u=this.velocity.length(),f=t>0&&t<.06&&u>0?1-Math.exp(-t*12):1;this.velocity.lerp(o.clone().multiplyScalar(c),f),a=this.velocity.length(),o.copy(this.velocity).divideScalar(Math.max(1e-12,a))}else{const c=Math.exp(-t*16);if(this.velocity.multiplyScalar(c),a=this.velocity.length(),a<s*.015||a<1e-6){this.stopMotion();return}o=this.velocity.clone().divideScalar(a)}this.heading.copy(o);let l=Math.min(a*t,Ht*2e7);for(const c of nn){if(!Ns(c))continue;const u=c.delta.dot(o);if(u<=0)continue;const f=c.r*(c.id==="hole"?1.18:c.id==="haumea"?1.4:1.002),d=c.delta.lengthSq()-u*u;d<f*f&&(l=Math.min(l,Math.max(0,u-Math.sqrt(f*f-d))))}if(!this.cabin&&this.anchor===le.station){const c=_y.clone().sub(this.offset),u=c.dot(o);if(u>0&&this.stationLocal.z>.00902&&c.addScaledVector(o,-Math.min(l,u)).length()<75e-5)return this.offset.addScaledVector(o,Math.min(l,Math.max(0,u-75e-5))),this.stopMotion(),this.locate(),"board";const f=o.clone().applyQuaternion(xu);l=Math.min(l,gd(this.stationLocal,f,.0022,-.0137,.0058),gd(this.stationLocal,f,.00118,.0057,.00902))}if(this.offset.addScaledVector(o,l),this.cabin&&this.anchor===le.station){this.offset.applyQuaternion(xu),this.offset.x=Ee.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=Ee.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const c=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),f=(this.offset.z>.0054?62e-5:75e-5+6e-4*Ee.smoothstep(c,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);f<1&&(this.offset.x*=f,this.offset.y*=f),this.offset.applyQuaternion(Xs)}this.speed=l/(t||1),l<1e-9&&!r&&this.stopMotion(),this.locate()}}const Sy=Math.sqrt(27)/2;function by(n=768,e=512){const t=new Uint16Array(n*e*4),i=bp.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let a=0;a<n;a++){const l=2*a/(n-1)-1,c=Sy*Math.exp(4*l*Math.abs(l));let u=0,f=1,d=4*Math.PI,h=0,x=0;for(let M=0;M<e;M++){const g=M*r;if(t[(M*n+a)*4]=i(u),!(g>=d))for(let p=0;p<4;p++){const _=1.5*u*u/c-u,m=u+s*f/2,v=f+s*_/2,S=1.5*m*m/c-m,E=u+s*v/2,w=f+s*S/2,R=1.5*E*E/c-E,y=u+s*w,b=f+s*R,T=1.5*y*y/c-y,C=u;u+=s*(f+2*v+2*w+b)/6,f+=s*(_+2*S+2*R+T)/6;const D=Math.atan2(u*Math.sqrt(Math.max(0,1-u/c)),f);for(;x<e&&x*Math.PI/2/(e-1)<=D;){const O=(x*Math.PI/2/(e-1)-h)/Math.max(1e-10,D-h);t[(x*n+a)*4+1]=i(g+s*(p+O)),x++}if(h=D,u<0||u>c){u=u<0?0:c,d=g+s*(p+(u-C)/Math.max(1e-10,Math.abs(f*s))*Math.sign(f));break}}}for(let M=0;M<e;M++)t[(M*n+a)*4+2]=i(d)}const o=new ra(t,n,e,qn,as);return o.minFilter=o.magFilter=In,o.needsUpdate=!0,o}const Ey=`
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
  }`,wy=`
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
`,pm={transparent:!0,depthWrite:!1,blending:nr},Ty=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Ay(n,e){return new An({...pm,side:Kt,forceSinglePass:!0,uniforms:{time:n},vertexShader:Ty+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function Ry(n,e){const t=Ay(e,`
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
    `),i=new Ct,r=[],s=[];for(const a of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=r.length/3;for(let u=0;u<=3;u++){const f=c+u;l&&u&&s.push(f-5,f-4,f-1,f-1,f-4,f),r.push(l*Math.PI/400,u/3,a)}}i.setAttribute("position",new ot(r,3)),i.setAttribute("polar",i.attributes.position),i.setIndex(s);const o=new St(i,t);return o.frustumCulled=!1,n.add(o),o}function Cy(n,e){const t=new Uint8Array(262144);let i=295;for(let a=0;a<t.length;a++)t[a]=(i=Math.imul(i,1664525)+1013904223)>>>24;const r=new ra(t,256,256);r.wrapS=r.wrapT=ir,r.magFilter=r.minFilter=In,r.needsUpdate=!0;const s=new An({...pm,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
    }`}),o=new rr(new Vi(1,1,1),s,16);return o.frustumCulled=!1,n.add(o),o}function Wu(n){const e={value:1};return n.traverse(t=>{const i=t.material;!i||!i.depthTest||(i.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const ui=Ee.smoothstep,_u=J(),Li=J(),yo=new Vt,vd=new tt;function Vh(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const yu=new Map;function Py(n,e){const t=n*13+e;if(yu.has(t))return yu.get(t);const i=new is(1,n),r=i.attributes.position,s=J(),o=Vh(71+e),a=[];for(let u=0;u<12;u++)a.push([J().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const l=[];for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);const{x:f,y:d,z:h}=s;let x=1+.097*Math.sin(4*f+3*h+e)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*h);x+=.028*Math.sin(12*f+4*h)*Math.cos(7*d+e)+.014*Math.cos(24*h+13*f);for(const[g,p]of a){const _=s.distanceTo(g)/p;_<1.28&&(x+=p*(.07*(1-ui(Math.abs(_-1),0,.29))-.24*(1-ui(_,.26,1))))}const M=Math.max(.26,.76+(x-1)*1.82+.08*Math.sin(22*d+10*h));l.push(M,M,M),r.setXYZ(u,...s.multiplyScalar(x))}i.setAttribute("color",new ot(l,3)),i.deleteAttribute("normal");const c=Y_(i,1e-4);return c.computeVertexNormals(),yu.set(t,c),c}function mm(n,e,t,i){const r=[],s=new kt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:i,bumpScale:t?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const l=new rr(Py(o,a),s,o===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(Er),n.add(l),r.push(l)}return{clear(){for(const o of r)o.count=0},draw(o,a,l,c,u,f,d){const h=r[o%3+(u>f*.026?3:0)];if(h.count>=h.instanceMatrix.count)return;const x=o*.75487766%1;yo.position.set(a,l,c),yo.quaternion.copy(d),yo.scale.set(u*(.76+.36*x),u*(.55+.45*(o*.317%1)),u*.92),yo.updateMatrix(),h.setMatrixAt(h.count,yo.matrix),vd.setHex(t?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),h.setColorAt(h.count++,vd.multiplyScalar(.66+.38*x))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function gm(n){return new Fn().setFromEuler(new _n(n()*6,n()*6,n()*6))}function Ly(n,e,t,i){const r=Vh(129),s=new Ot,o=[],a=[],l=[],c=mm(s,590,!0,i);for(let f=0;f<41e3;f++){const d=r()*6.283,h=1.18+r()*1.12;if(h>1.93&&h<2.01||Math.sin(h*122)>.83&&r()<.8)continue;const x=J(h*Math.cos(d),h*Math.sin(d),(r()+r()-1)*.055);o.push(...x),a.push(.94,.87,.75),f<19200&&l.push({p:x,size:.0014+.013*r()**6,q:gm(r)})}const u=t(s,o,a,2.7);return n.add(s),()=>{Li.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(_u.set(0,0,1),-.2).applyAxisAngle(_u.set(1,0,0),1.24);const f=Math.hypot(Li.x,Li.y),d=Math.hypot(Li.z,Math.max(0,1.18-f,f-2.3)),h=1-ui(d,.035,.45);if(s.visible=h>0,n.material.uniforms.strength.value=1-h*.98,!!s.visible){u.material.opacity=.84*h,s.rotation.z=vn.time*.006,Li.applyAxisAngle(_u.set(0,0,1),-s.rotation.z),c.clear();for(let x=0;x<l.length;x++){const{p:M,size:g,q:p}=l[x],_=M.distanceToSquared(Li);if(_>.48||_>g*g*42e3)continue;const m=Math.sqrt(_),v=h*(1-ui(m,.36,.69))*ui(m/g,1.05,2.6);v>.01&&c.draw(x,M.x,M.y,M.z,g*v,m,p)}c.flush()}}}const Xu=Fh(2.1),vm=Fh(3.28);function Dy(n){const e=Math.hypot(n.x,n.z);return Math.hypot(n.y,Math.max(0,Xu-e,e-vm))}function Iy(n,e,t){const i=Vh(837),r=[],s=[],o=new Ot;n.add(o);for(let h=0;h<16200;h++){const x=6.283*i(),M=(Xu+i()*(vm-Xu))/wn;r.push(Math.cos(x)*M,(i()+i()-1)*.103,Math.sin(x)*M),s.push(.83,.68,.53)}const a=e(o,r,s,2.85),l=Wu(o),c=[];function u(h,x){const M=new Ot,g=[],p=mm(M,240,!1,t);for(let m=0;m<520;m++){const v=J(i()*2-1,i()*2-1,i()*2-1);g.push({p:v,q:gm(i),r:.002+.039*i()**5})}n.add(M);const _=Math.min(1e3,1060/h);M.scale.setScalar(h*_),Wu(M).value=1/_,c[x]={group:M,field:p,seeds:g,radius:h}}const f=[18e5,9e4,4200,210,11],d=h=>h-2*Math.floor((h+1)*.5);return(h,x)=>{const M=le.sun,g=M.d/wn;if(o.visible=g<32,!o.visible){for(const m of c)m&&(m.group.visible=!1);return}const p=1260/Math.max(3,g);o.scale.setScalar(p),o.position.copy(M.delta).multiplyScalar(p/wn),l.value=wn/p;const _=Dy(M.delta);a.material.opacity=(.14+.57*h+.66*(1-ui(_,13e4,19e5)))*(1-ui(g,17,32));for(let m=0;m<f.length;m++){const v=f[m],S=(1-ui(_,1e5+v*.09,32e4+v*.47))*(1-ui(x/v,.35,2.5))*(1-h);if(S<=0){c[m]&&(c[m].group.visible=!1);continue}c[m]||u(v,m);const{field:E,group:w,seeds:R}=c[m];w.visible=!0,Li.copy(M.delta).divideScalar(v),E.clear();for(let y=0;y<R.length;y++){const{p:b,r:T,q:C}=R[y],D=d(Li.x+b.x),O=d(Li.y+b.y),L=d(Li.z+b.z),F=D*D+O*O+L*L;if(F>1)continue;const X=Math.sqrt(F),B=(1-ui(X,.63,1))*ui(X/T,1.2,3.6),$=m===f.length-1?1:.48;B>.02&&E.draw(y,D,O,L,T*B*S*$,X,C)}E.flush()}}}const Uy=new Ph,Mu=new Map,Ny={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},qu=new Map;function xd(n){for(const e of n||[])qu.get(e)?.()}function fi(n){if(!Mu.has(n)){const e=Ny[n],t="./maps/"+n,i=e?new cn:Uy.load(t);if(e){let r=!1,s=!1;const o=c=>{i.image&&i.dispose(),i.image=c,i.needsUpdate=!0},a=()=>{if(r=!0,!s)return;qu.delete(i);const c=new Image;c.fetchPriority="low",c.onload=()=>o(c),c.src=t};qu.set(i,a);const l=new Image;l.fetchPriority="high",l.onload=()=>{o(l),s=!0,r&&a()},l.onerror=()=>{s=!0,a()},l.src="./maps/preview/"+e+".webp"}i.colorSpace=En,i.wrapS=ir,i.anisotropy=4,Mu.set(n,i)}return Mu.get(n)}const Qn=n=>fi("2k_"+n+".jpg"),qs=new yn(1,112,72),Ys=new un(2,2),Nn={transparent:!0,depthWrite:!1,blending:nr},$o={value:0};function Gt(n,e,t){const i=new St(e,t);return n.add(i),i}const Fy=`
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
}`;function Oi(n,e,t={}){return new An({uniforms:{time:$o,...n},vertexShader:Fy,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const xm=rn(256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,i])=>e.addColorStop(t,"rgba(255,255,255,"+i+")")),n.fillStyle=e,n.fillRect(0,0,256,256)});function yr(n,e,t,i=1){const r=new yh(new mc({...Nn,map:xm,color:e,opacity:i}));return r.scale.setScalar(t),n.add(r),r}function ua(n=837){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function ti(n,e,t,i){const r=new Ct;r.setAttribute("position",new ot(e,3)),r.setAttribute("color",new ot(t,3));const s=new Xo(r,new Hs({...Nn,vertexColors:!0,map:xm,size:i,sizeAttenuation:!1}));return n.add(s),s}function zy(n){n.background=new tt(132368);const e=new Ot;n.add(e);const t=Gt(e,qs,new Lt({map:Qn("stars_milky_way"),side:Zt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const i=ua(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...J().setFromSphericalCoords(4250,Math.acos(2*i()-1),i()*6.283));let a=.15+Math.pow(i(),6)*1.8;s.push(a*(.55+i()*.55),a*.85,a*(.65+i()*.8))}ti(e,r,s,3.25),ti(e,r.slice(0,651),s.slice(0,651),7);for(const[o,a,l,c,u,f,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const h=Gt(e,Ys,Oi({pic:{value:fi(o+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Nn));h.position.set(a,l,c).setLength(3e3),h.lookAt(0,0,0),h.scale.set(u*3e3,f*3e3,1),h.renderOrder=-4}return e.renderOrder=-100,e.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),e}const _m=`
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
`,_d=.132;function Oy(n){const e=[];for(const o of Ko){const a=le[o].orbit,l=Math.hypot(a.offset.x,a.offset.z)/wn;for(let c=0;c<192;c++)for(const u of[c,c+1]){const f=u*Math.PI/96;e.push(l*Math.cos(f),a.offset.y/wn,l*Math.sin(f))}}const t=new Ct;t.setAttribute("position",new ot(e,3));const i=new xc(t,new cs({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));n.add(i);const r=new xi(.991,1.01,128),s=new St(r,new Lt({side:Kt,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,n.add(s),s}function By(n,e,t){const{id:i}=e,r=i==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;i==="tris"?o=Qn("mercury"):i==="jupiter"?o=fi("jupiter-opal.jpg"):r?o=t?Qn("earth_daymap"):fi("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(i)?o=fi(i+".webp"):o=Qn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[i]||i);const a=Oi({polarNight:{value:!1},nearby:{value:0},moon:{value:i==="moon"},tris:{value:i==="tris"},io:{value:i==="io"},europa:{value:i==="europa"},sunA:{value:J(1,0,0)},sunB:{value:J(-1,0,0)},sunC:{value:J(0,1,0)},day:{value:o},night:{value:r?Qn("earth_nightmap"):null},clouds:{value:r?t?Qn("earth_clouds"):fi("clouds.webp"):null},tint:{value:new tt(s[i]||16777215)},earth:{value:r},saturn:{value:i==="saturn"},jupiter:{value:i==="jupiter"}},`
    ${_m}
    uniform bool moon,tris,io,europa; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${wy}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=Ni,n.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const l=Gt(n,qs,a);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[i]??.75,i==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),i==="haumea"&&l.scale.set(1.38,.65,.84),r&&(l.rotation.x=1.03,Gt(n,qs,Oi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Nn,side:Zt})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(i)){const M=i==="saturn",g=M?1.18:1.72,p=M?2.3:1.86,_=new xi(g,p,240,1),m=_.attributes.position;for(let S=0;S<m.count;S++)_.attributes.uv.setXY(S,(Math.hypot(m.getX(S),m.getY(S))-g)/(p-g),.5);const v=Gt(n,_,Oi({rings:{value:fi("2k_saturn_ring_alpha.png")},strength:{value:M?1:.42}},`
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
      }`,{transparent:!0,side:Kt,depthWrite:!1}));v.rotation.x=-1.24,M&&(c=Ly(v,e,ti,Qn("moon"))),n.rotation.z=i==="uranus"?1.33:.2}const u=i==="tris"?qy(n):null,f=r?Ry(l,$o):null,d=i==="jupiter"?.022:r?.014:i==="moon"?.003:.011;let h=l.rotation.x,x=l.rotation.y;n.userData.tick=()=>{if(a.uniforms.nearby.value=1-Ee.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=x+vn.time*d,l.rotation.x=h,f&&(f.visible=e.d/e.r<7,a.uniforms.polarNight.value=n.userData.focus?.[1]>.8),n.userData.focus){const[M,g]=n.userData.focus;if(l.rotation.set(Math.atan(Math.tan((g-.5)*Math.PI)*l.scale.y),(.25-M)*Math.PI*2,0),n.userData.approachFrom){const{rotation:p,path:_}=n.userData.approachFrom;_.p>=.43?n.userData.approachFrom=null:l.quaternion.slerp(p,1-Ee.smootherstep(_.p,0,.43))}!n.userData.approachFrom&&(i==="mars"||i==="jupiter"||!n.userData.holdFocus)&&(h=l.rotation.x,x=l.rotation.y-vn.time*d,n.userData.holdFocus||(n.userData.focus=null))}i==="tris"&&(a.uniforms.sunA.value.subVectors(le.alpha.p,e.p),a.uniforms.sunB.value.subVectors(le.beta.p,e.p),a.uniforms.sunC.value.subVectors(le.proxima.p,e.p)),c?.(),u?.($o.value)}}let Ei;function ky(){if(Ei)return Ei;const n=ua(412),e=Float32Array.from({length:2048},()=>.09+.82*n()),t=new Uint8Array(256*256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let s=5,o=5;for(let a=(i>>3)-1;a<=(i>>3)+1;a++)for(let l=(r>>3)-1;l<=(r>>3)+1;l++){const c=((a&31)*32+(l&31))*2,u=(l+e[c]-r/8)**2+(a+e[c+1]-i/8)**2;o=Math.min(o,Math.max(s,u)),s=Math.min(s,u)}t[i*256+r]=255*Math.min(1,(Math.sqrt(o)-Math.sqrt(s))*2.8)}return Ei=new ra(t,256,256,ia),Ei.generateMipmaps=!0,Ei.wrapS=Ei.wrapT=ir,Ei.minFilter=$i,Ei.magFilter=In,Ei.needsUpdate=!0,Ei}function Vy(n,e){const t=e.id==="sun",i={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;yr(n,i,6.8,1);const r=yr(n,16768940,19,.59),s=t?fi("sun-detail.jpg"):Qn("sun");t&&(s.anisotropy=1,s.wrapT=Oo,n.userData.maps=[s]);const o=Array.from({length:11},()=>new qt),a=Gt(n,qs,Oi({spots:{value:o},cells:{value:t?ky():null},closeUp:{value:0},pic:{value:s},tint:{value:new tt(i)},solar:{value:t}},`
    uniform sampler2D pic;
    ${_m}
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
    }`));if(!t){const u=Gt(n,Ys,Oi({tint:{value:new tt(i)}},`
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
      }`,Nn));n.userData.tick=f=>{a.rotation.y=f*.024;const d=n.position.length()/Math.max(1e-6,n.scale.x);r.visible=e.d>38*e.r,u.visible=d<48,u.visible&&(u.lookAt(0,0,0),u.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(d*d)))))};return}const l=Gt(n,Ys,Oi({pic:{value:Qn("sun")}},`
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
    }`,Nn)),c=Cy(n,$o);n.userData.tick=u=>{for(let h=0;h<o.length;h++){const x=u*(.041+.025*(.37*h%1))+h*.287,M=Math.floor(x),g=h*5+M;o[h].set(h?(.15+h*.141+M*.381)%1:.25+.003*Math.sin(g),h?.49+.131*Math.sin(g):.503+.001*Math.cos(g),g,x-M)}const f=n.position.length()/n.scale.x,d=f<19;r.visible=!d,a.material.uniforms.closeUp.value=1-Ee.smoothstep(f,1.05,1.7),a.rotation.y=.14*Math.sin(vn.time*.026)+vn.time*.004,l.lookAt(0,0,0),l.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(f*f)))),c.material.uniforms.samples.value=f<1.65?5:9,c.visible=d,c.rotation.y=a.rotation.y}}function Hy(n){const e={value:1},t=Gt(n,qs,Oi({paths:{value:by()},noise:{value:Qn("sun")},sky:{value:Qn("stars_milky_way")},origin:{value:n.position},unit:e},Ey,{transparent:!0,side:Zt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,n.userData.tick=()=>{e.value=n.scale.x;const i=Math.min(12.1*e.value,3200);t.scale.setScalar(i/e.value),t.position.copy(n.position).multiplyScalar((i/(12.1*e.value)-1)/e.value)}}function Gy(n){const e=new Ot,t=J(),i={value:0},r=ua(97241),s=new Vt;n.add(e);function o(){for(const[a,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:fi(a+".jpg")},eye:{value:t},fade:i,tilt:{value:a==="m31"}},u=new An({...Nn,side:Zt,uniforms:c,vertexShader:`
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
        }`}),f=new rr(Ys,u,128);f.frustumCulled=!1;for(let d=0;d<f.count;d++){const h=d<25?320:d<65?880:2400,x=(d<25?.055:d<65?.027:.014)*(.5+r()*.75);s.position.set(r()*h,r()*h,r()*h),s.rotation.z=r()*6.28,s.scale.set(x,x*l*(.38+.62*r()),h),s.updateMatrix(),f.setMatrixAt(d,s.matrix),f.setColorAt(d,new tt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(f)}}return a=>{const l=le.sun,c=Math.log1p(l.d/2e9),u=Ee.smoothstep(c,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||o(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),i.value=u*(.59+.14*a))}}function ym(n,e,t,i){const r=Math.min(1350,e.length/3),s=new Xp().copy(Ys);s.instanceCount=r;const o=(l,c,u)=>s.setAttribute(l,new Yl(new Float32Array(c),u));o("center",e.slice(0,r*3),3),o("tint",t.slice(0,r*3),3),o("radius",Array.from({length:r},()=>24e-5+.001*i()**6),1);const a=Gt(n,s,new An({...Nn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return a.frustumCulled=!1,a}function Wy(n,e,t,i){const r=e.id==="m31",s=new Ot;s.rotation.copy(ec[e.id]),n.add(s);const o=Gt(s,new yn(1.38,36,22),new An({transparent:!0,depthWrite:!1,side:Zt,uniforms:{survey:{value:t},blue:{value:r}},vertexShader:`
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
      }`,blending:eh,blendSrc:th,blendDst:Fo}));o.renderOrder=-2;const a=[],l=[],c=new tt;for(let h=0;h<56e3;h++){const x=i()<(r?.13:.39),M=i()*Math.PI*2,g=i()+i()+i()-1.5,p=x?i()**1.6*(r?.29:.54):r?(i()<.63?.59:.85)+g*.118-.035*Math.sin(2*M+g+7.7):.24+i()*.73,_=(i()+i()+i()-1.5)*(x?.045+.69*p:r?.048:.027);a.push(Math.cos(M)*p,Math.sin(M)*p,_),c.setHex(x||!r?i()<.35?16764050:16774122:i()<.13?16169983:i()<.46?11919103:4750846),l.push(...c.multiplyScalar(.14+.85*i()**4))}const u=ti(s,a,l,3.1),f=ti(s,a.slice(0,11250),l.slice(0,11250),16),d=ym(s,a,l,i);n.userData.tick=()=>{const h=n.position.length()/n.scale.x,x=1-Ee.smoothstep(h,.56,2.9),M=Ee.smoothstep(1/h,.035,.36);u.material.opacity=(r?.43:.17)*M+.98*x,f.material.opacity=(r?.11:.028)*M+.125*x,f.material.size=15+36*x,d.visible=x>.01,d.material.uniforms.gain.value=x}}function Xy(n,e){const t=ua(369),i=[],r=[];if(e.id==="milky"){for(let h=0;h<54e3;h++){const x=t()**.84,M=h%4*Math.PI/2+(x-.52)*5.6+(t()+t()-1)*(.57+.22/x)+.085*Math.sin(48*x+h%4),g=(t()+t()-1)*(.046+.2*Math.exp(-12*x));i.push(x*Math.cos(M),x*Math.sin(M),g);const p=new tt(x<.21?16768933:t()<.09?16742297:t()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+t()*.8))}ti(n,i,r,3.3),ti(n,i.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,yr(n,16766626,.79,1.45),yr(n,16772520,.24,1.3);const c=yr(n,16757061,.092,2);c.position.x=.52;const u=Gt(n,new an(.026,.0024,6,36),new Lt({color:16760131}));u.position.x=.52;const f=rn(512,88,h=>{h.fillStyle="#ffdc88",h.font="bold 54px system-ui",h.textAlign="center",h.fillText(et("太阳 · 猎户臂"),256,64,478)}),d=new yh(new mc({map:f,transparent:!0,depthWrite:!1}));n.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),n.rotation.x=-.79,n.userData.tick=()=>{const h=le.sun.d/Ht,x=Math.max(n.userData.approach||0,Ee.smoothstep(Math.log10(1+h),1.1,4.63));c.visible=u.visible=x>.34,d.visible=x>.52&&!n.userData.quiet;for(const M of n.children)M.isPoints&&(M.material.opacity=(M.material.size>5?.19:1.7)*x);for(const M of n.children)M.isSprite&&M!==d&&M!==c&&(M.visible=x>.12)};return}const s=fi(e.id+".jpg");if(ec[e.id])return Wy(n,e,s,t);const o=Gt(n,Ys,Oi({mixPhoto:{value:1},pic:{value:s}},`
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
    }`,{...Nn,side:Kt})),a={heic0506a:.694,heic0602a:.782}[e.id];o.scale.set(1.32,1.32*a,1);const l=()=>{const c=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});c.canvas.width=c.canvas.height=256,c.drawImage(s.image,0,0,256,256);const u=c.getImageData(0,0,256,256).data;for(let M=0;M<196e3;M++){const g=t(),p=t(),_=4*((g*256|0)+(p*256|0)*256),m=Math.hypot(g-.5,p-.5);m>.47||t()<Math.max(0,(m-.3)*5.9)||u[_+1]<t()*265+15||(i.push((g-.5)*2.64,(.5-p)*2.64*a,(t()+t()-1)*.14),r.push(u[_]/255,u[_+1]/255,u[_+2]/220))}const f=ti(n,i,r,3.2),d=ti(n,i.slice(0,18e3),r.slice(0,18e3),20),h=ti(n,i.slice(0,4200),r.slice(0,4200),7),x=ym(n,i,r,t);n.userData.tick=()=>{const M=1-Ee.smoothstep(n.position.length()/n.scale.x,.82,2.21);o.material.uniforms.mixPhoto.value=1-M,o.visible=M<1,f.material.opacity=.68+M*1.7,d.material.opacity=.045+.23*M,d.material.size=18+65*M,h.material.opacity=M*1.65,x.visible=M>.01,x.material.uniforms.gain.value=M}};s.image?l():s.onUpdate=()=>{s.onUpdate=null,l()}}function qy(n){const e={value:0},t={value:0},i=Gt(n,qs,Oi({amount:e,exterior:t},`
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
    }`,{...Nn,side:Kt}));return i.material.forceSinglePass=!0,i.scale.setScalar(1.083),r=>{const s=le.tri.obj?.userData.start;i.visible=s!=null&&r>s+.85,t.value=Ee.smoothstep(le.tris.d/le.tris.r,1.1,1.7),i.visible&&(e.value=Math.min(1,(r-s-.85)/5.8))}}function Yy(n){const e=ua(417),t=new Vi(.18,1,.18),i=new rr(t,new kt({color:1055272,metalness:.72,roughness:.32}),220),r=new Vt,s=[],o=[];for(let T=0;T<220;T++){const C=T/220*Math.PI*2+(e()-.5)*.08,D=2.35+e()**1.3*3.4,O=Math.cos(C)*D,L=Math.sin(C)*D,F=Math.sin(C*5+1.2)*.5+.5,X=.32+e()**2.1*(.85+F*1.35),B=.45+e()*.9;if(r.position.set(O,X*.5-.62,L),r.rotation.set(0,-C,0),r.scale.set(B,X,B*.72),r.updateMatrix(),i.setMatrixAt(T,r.matrix),e()<.55){const $=X-.62;s.push(O,$+.02,L),o.push(e()<.28?1:.45,e()<.28?.72:.88,e()<.28?.38:1)}}n.add(i),ti(n,s,o,3.6),yr(n,1917560,3.6,.24).position.set(0,-.15,-1.6);const l=new kt({color:923684,metalness:.78,roughness:.22}),c=new kt({color:2834002,metalness:.7,roughness:.28}),u=new Lt({color:7923967}),f=new Lt({color:16763512}),d=new Lt({...Nn,color:14218495,opacity:.32}),h=Gt(n,new tn(1.62,1.88,.14,64),l);h.position.y=-.54;const x=Gt(n,new tn(1.18,1.28,.06,64),c);x.position.y=-.45;for(const T of[-Math.PI*.5,Math.PI*.15,Math.PI*.85]){const C=Gt(n,new an(1.38,.026,8,36,Math.PI*.36),c);C.rotation.set(0,-T,.18),C.position.set(Math.cos(T)*.72,-.46,Math.sin(T)*.72);const D=Gt(n,new an(1.35,.006,6,36,Math.PI*.34),u);D.rotation.copy(C.rotation),D.position.copy(C.position)}for(let T=0;T<7;T++){const C=Gt(n,new an(.28+.185*T,.0028,6,96),T%3===0?f:u);C.rotation.x=Math.PI/2,C.position.y=-.418}const M=[];for(let T=0;T<3;T++){const C=ny([8189439,16763764,11838719][T],T);C.position.set((T-1)*.84,-.46,T===1?-.74:.32),C.scale.setScalar(T===1?1.92:1.74),n.add(C),M.push(C)}const g=Gt(n,new tn(.24,.38,.22,24),l);g.position.y=-.34;const p=Gt(n,new an(.245,.012,8,48),f);p.rotation.x=Math.PI/2,p.position.y=-.23;const _=Gt(n,new tn(.016,.095,.72,32,1,!0),d);_.position.y=.08;const m=new Ot;n.add(m),m.position.set(0,.26,.22);const v=[];for(let T=0;T<4;T++){const C=Gt(m,new an(.16+T*.036,.0032,6,72),T%2?u:f);C.rotation.set(T*1.12,.7+T*.62,0),Gt(C,new yn(.012,10,8),f).position.x=.16+T*.036,v.push(C)}const S=Gt(n,new is(.065,2),new Lt({color:15924223}));S.position.copy(m.position),yr(S,10217727,.75,1.35);const E=Gt(S,new is(.112,1),new Lt({...Nn,color:16764794,wireframe:!0})),w=[],R=[];for(let T=0;T<72;T++){const C=T*2.4;for(let D=0;D<32;D++)for(const O of[D,D+1]){const L=O/32,F=.012+L*L*(1.25+Math.sin(C*2)*.55);w.push(F*Math.cos(C+L*1.6),L*5.2,F*Math.sin(C+L*1.6)),R.push(.65+.35*L,.88,1)}}const y=new Ct;y.setAttribute("position",new ot(w,3)),y.setAttribute("color",new ot(R,3));const b=new xc(y,new cs({...Nn,vertexColors:!0}));n.add(b),b.position.set(0,.26,.22),n.userData.tick=T=>{const C=T-(n.userData.start??1/0),D=Ee.smoothstep(C,0,2.2);M.forEach((L,F)=>{L.rotation.y=(1-F)*.68+.015*Math.sin(T*.38+F),L.userData.animate(T,D)});const O=1+D*3.2;v.forEach((L,F)=>{L.rotation.x+=.008*(F+1)*O,L.rotation.y+=.01*(F%2?1:-1)*O}),m.scale.setScalar(1+Math.sin(D*Math.PI)*.85-D*.82),S.rotation.y=T*.7,E.rotation.set(T*1.2,T*.8,0),S.position.y=.26+2.6*D*D,S.scale.setScalar(1-D*.975),_.material.opacity=.22+.48*Math.sin(D*Math.PI),b.visible=D>0,b.scale.setScalar(.02+.98*D),b.rotation.y=T*.55,b.material.opacity=(.18+.72*Math.sin(D*Math.PI))*D}}function jy(n){const e=["alpha","beta","proxima"].map((i,r)=>{const s=le[i].trail.points.length+1,o=new Ct,a=new tt([16768141,16750675,16731447][r]),l=new xn(new Float32Array(3*s),3).setUsage(Er),c=[];for(let f=0;f<s;f++)c.push(...a.clone().multiplyScalar((1-f/s)**1.5));o.setAttribute("color",new ot(c,3)),o.setAttribute("position",l);const u=new vc(o,new cs({...Nn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,n.add(u),{star:le[i],line:u,vertices:l}}),t=J();return()=>{const i=le.tris.d<2e6;for(const{star:r,line:s,vertices:o}of e){if(s.visible=i,!i)continue;const{points:a,next:l,count:c}=r.trail;for(let u=0;u<=c;u++)t.copy(r.delta),u&&t.sub(r.p).add(a[(l-u+a.length)%a.length]),t.setLength(1250+14*Math.log1p(t.length())),o.setXYZ(u,t.x,t.y,t.z);o.needsUpdate=!0,s.geometry.setDrawRange(0,c+1)}}}function Zy(n,e,t,i=n){const r=zy(n),s=Gy(n),o=jy(n),a=new Jl(16773852,3.45);a.position.set(-4,6,4);const l=new Jl(8960767,2);l.position.set(3,-4,-1),n.add(new Dh(13492223,6257579,1.17),a,l,e);const c=Q_(),u=J();i.add(c);const f=K_(),d=J(),h=new Fn;let x=0;e.add(f),f.scale.setScalar(.39);const M=[-1,1].map(G=>{const I=yr(f,4574975,.5,1);return I.position.set(G*.3,-.34,.26),I}),g=new Ct,p=new Float32Array(1080);g.setAttribute("position",new xn(p,3).setUsage(Er));const _=new xc(g,new cs({...Nn,color:10079999,opacity:.4}));_.frustumCulled=!1,n.add(_);const m=J(0,0,-1),v=new Ot;n.add(v);const S=Oy(v),E=S.clone();S.geometry=new xi(.954,1.046,128),n.add(E);let w=0,R=0,y=null;const b=J(),T=J(),C=Iy(n,ti,Qn("moon"));function D(G){const I=new Ot;if(G.id==="station"){const K=J_(),he=ty();K.quaternion.copy(Xs),he.quaternion.setFromRotationMatrix(new It().lookAt(J(0,0,1).applyQuaternion(Xs),J(),J(0,1,0))),I.add(K,he),I.userData.tick=ue=>{he.visible=G.d<.11,he.visible&&he.userData.tick(ue)}}else if(G.id==="voyager"){const K=$_(fi("record.jpg"));I.add(K),I.userData.tick=he=>K.userData.tick?.(he),I.userData.ping=he=>{K.userData.pingAt=he}}else G.id==="tri"?Yy(I):G.id==="hole"?Hy(I):G.id==="horizon"?I.name="Observable horizon":G.id==="belt"?I.name="Main belt waypoint":G.section===4?Xy(I,G):G.kind==="恒星"?Vy(I,G):By(I,G,t);G.section<3&&(I.userData.kmPerUnit=Wu(I)),G.obj=I,n.add(I)}const O=new Map;let L=!1;function F(G,I){let{d:K,r:he,id:ue}=G;const q=w>0&&(Ko.includes(ue)||ue==="moon"||ue==="sun"),ee=y?.presentation&&y.target===le.tris&&(ue==="alpha"||ue==="beta"||ue==="proxima"),me=ee||y?.target===G||!(w>.02&&!q&&G.section<3)&&!(ue==="milky"&&le.sun.d<Ht*12)&&(q||(he/K>.0012||G.kind==="恒星"&&he/K>14e-5)&&!(ue==="milky"&&K<he*.06));if(G.section===4&&ue!=="hole"&&he/K<.074&&y?.target!==G||!me){G.obj&&(G.obj.visible=!1);return}G.obj||D(G);const Me=G.obj;if(Me.visible=!0,he/K>.06&&xd(Me.userData.maps),Me.userData.maps)for(const Ge of Me.userData.maps)O.set(Ge,I);const Te=Math.min(1e3,(1250+14*Math.log1p(K))/Math.max(K,he));Me.position.copy(G.delta).multiplyScalar(Te);const Ze=G.section<3?Za(G):1;if(Me.scale.setScalar(Te*(ue==="station"||ue==="voyager"?.001:he*Ze)),ue==="moon"&&Me.scale.multiplyScalar(1+.7*R),q){const Ge={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[ue];Me.scale.lerp(b.setScalar(Ge*v.scale.x),w),ue==="moon"?(T.subVectors(G.p,le.earth.p),T.y=0,T.setLength(_d*v.scale.x).addScaledVector(S.position,v.scale.x).add(v.position)):T.copy(G.delta).multiplyScalar(v.scale.x/wn),Me.position.lerp(T,w)}if(ee){const Ge=Ee.smoothstep(y.p,.14,1),N=T.subVectors(G.p,le.tris.p);N.sub(y.end);const $e=1250+14*Math.log1p(N.length());Me.position.copy(N).setLength($e),Me.scale.setScalar($e*he*Ge/N.length()),Me.visible=Ge>0}else if(y?.target===G&&y.presentation){const{direction:Ge,start:N,end:$e}=y.presentation,Fe=Ee.smoothstep(y.p,0,1),Ue=Ee.lerp(N,$e,Fe*(.26+.74*Fe)),xe=Math.min(K,Math.max(he,he/Ue)),_t=Math.min(1e3*xe,1250+14*Math.log1p(xe));Me.position.copy(Ge).multiplyScalar(_t),Me.scale.setScalar(_t*Ue*(ue==="station"||ue==="voyager"?.001/he:1))}else if(y?.target===G&&y.disc){const Ge=y.disc,N=Ee.smoothstep(y.p,0,1),$e=Math.log(Ge.initial/K)/Ge.logDistance,Fe=Number.isFinite($e)&&Math.abs(Ge.logDistance)>.2?Ee.clamp($e,0,1):N;Ge.last=Math.max(Ge.last,.72*Fe+.28*N),Me.scale.setScalar(Me.position.length()*Ge.start*Math.exp(Ge.logAngle*Ge.last))}if(y?.target===G&&y.sight&&!y.presentation&&!w){const Ge=Me.position.length();Me.position.copy(y.sight).multiplyScalar(Ge)}ee&&!Me.visible||(Me.userData.kmPerUnit&&(Me.userData.kmPerUnit.value=K/Math.max(1e-9,Me.position.length()),G.angularRadius=Me.scale.x*(ue==="station"?he*1e3:1)/Me.position.length()),Me.userData.approach=y?.target===G&&y.presentation?Ee.smoothstep(y.p,.08,.46):0,Me.userData.quiet=L,Me.userData.tick?.(I))}let X=0,B;function $(G,I,K){if(K){if(K.diagram=w,K.moonBoost=R,!K.dock&&I!=="system"&&G.id!=="belt"&&G.id!=="horizon"&&G.d>K.end.length()*5){const he=q=>J().subVectors(q.p,G.p).sub(K.end).length(),ue=G.r*Za(G,he)/K.end.length();K.presentation={direction:K.sight||K.end.clone().normalize().negate(),start:Math.min(ue,G.r/G.d),end:ue}}if(G.section<3&&(Ko.includes(G.id)||G.id==="moon"||G.id==="sun")&&I!=="system"){const he=ee=>J().subVectors(ee.p,G.p).sub(K.end).length(),ue=G.obj?.visible&&G.angularRadius||Za(G)*G.r/G.d,q=Za(G,he)*G.r/K.end.length();K.disc={initial:G.d,start:ue,logAngle:Math.log(q/ue),logDistance:Math.log(G.d/K.end.length()),last:0}}}if(B&&(B.userData.focus=null),G.obj||D(G),B=G.obj,G.id==="moon"||G.id==="earth"){const he=K&&(K.landing||!I&&!K.guided);B.userData.approachFrom=he?{rotation:G.obj.children[0].quaternion.clone(),path:K}:null}B.userData.holdFocus=K?.guided||!!I,B.userData.focus=tc[I]??{jupiter:tc.storm,mars:[.284,.45]}[G.id]??(!I&&!K?.guided?{moon:[.5,.54],earth:[.89,.73]}[G.id]:null),xd(G.obj.userData.maps)}function oe(G,I,K,he,ue){c.visible=!e.userData.hideBody&&!G.menu&&(G.active||!e.userData.suit),c.visible&&c.userData.pose(G.active?G.head:e.position,G.active?G.look:e.getWorldDirection(u),G.active?I:null,K,G.active?G.suitRotation:null,he,ue)}return{draw:F,prepare:$,pose:oe,update(G,I,K,he,ue,q,ee,me=0,Me=null){y=Me,L=I.active&&I.source==="controller";const Te=Me?d.set(0,0,-1).applyQuaternion(I.active?I.suitRotation:e.quaternion):ee;if(oe(I,K,ue,he,Te),_.visible=q>.012,_.visible){X=(X+he*(.14+q*1.46))%1,_.quaternion.setFromUnitVectors(m,Me?.sight||ee),_.material.opacity=q*(I.active?.37:.68);for(let se=0;se<180;se++){const qe=se*2.4,Tt=(se*.61803+X)%1,bt=1.4+se*.3781%1*4.5;for(let U=0;U<2;U++){const A=se*6+U*3;p[A]=Math.cos(qe)*bt,p[A+1]=Math.sin(qe)*bt,p[A+2]=Tt*19-15+U*(.04+q*1.85)}}g.attributes.position.needsUpdate=!0}for(const[se,qe]of O)G-qe>(t?4:12)&&(se.dispose(),O.delete(se));$o.value=G;const Ze=le.sun.d/wn;o(),s(q),r.visible=!0;const Ge=le.sun.d>Ht*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Ee.smoothstep(le.sun.d/Ht,1e3,38e3)),r.userData.far!==Ge){r.userData.far=Ge,r.children[0].visible=!Ge;for(const se of r.children.slice(1))se.isPoints?se.material.opacity=Ge?.32:1:se.visible=!Ge}let $e=Ee.smoothstep(Math.abs(le.sun.delta.y)/wn,.65,3.4)*(1-Ee.smoothstep(Ze,16,38));if($e>0)for(const se of nn)(se.section===2||se.section===1)&&($e*=Ee.smoothstep(se.d/se.r,12,85));const Fe=le.earth,Ue=le.moon.orbit.offset,xe=Ee.smoothstep(Fe.d,52e3,82e3)*(1-Ee.smoothstep(Fe.d,25e4,42e4))*Ee.smoothstep(Math.abs(Fe.delta.y),34e3,76e3);if(y){const se=Ee.smootherstep(y.p,0,1);w=y.diagram*(1-se)+(y.detail==="system"?se:0),R=y.moonBoost*(1-se)+(y.detail==="earthMoon"?se:0)}else w=he>0?Ee.damp(w,$e,4.5,he):$e,R=he>0?Ee.damp(R,xe,4.5,he):xe;if(E.visible=R>.01,E.visible){const se=(1250+14*Math.log1p(Fe.d))/Fe.d;E.position.copy(Fe.delta),E.position.y+=Ue.y,E.position.multiplyScalar(se),E.scale.setScalar(Math.hypot(Ue.x,Ue.z)*se)}C(w,me),v.visible=w>.01,v.visible&&(v.scale.setScalar(1260/Math.max(Ze,3)),S.position.subVectors(le.earth.p,le.sun.p).divideScalar(wn),S.position.y+=le.moon.orbit.offset.y/wn,S.scale.setScalar(_d),v.position.copy(le.sun.delta).multiplyScalar(v.scale.x/wn));const _t=Math.min(1,e.aspect/1.26);if(f.position.set(-1.42*e.aspect,-.85+.026*Math.sin(G*1.4),-3.6),f.scale.setScalar(.39*_t*(y?.landing?1-Ee.smoothstep(y.p,.28,.56):1)),f.visible=!I.active&&e.userData.suit&&!e.userData.cabin&&!y?.landing?.transfer,f.visible){x=Ee.damp(x,ue,6,he),d.copy(Te).applyQuaternion(h.copy(e.quaternion).invert());const se=ue*d.x;f.rotation.x=Ee.damp(f.rotation.x,-.35-x*.46+ue*d.y*.49,6,he),f.rotation.y=Ee.damp(f.rotation.y,.6-.9*se,6,he),f.rotation.z=Ee.damp(f.rotation.z,-.32-.38*se+.045*Math.sin(G*.97),6,he),M.forEach(qe=>{qe.scale.set(.38,.52+x*.82,1),qe.material.opacity=.72+x*.95})}}}}const Jy=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((n,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>n+"-"+t));function Ky(){const n=new Ot,e=new yn(1,10,8),t=new kt({roughness:.68}),i=[0,1].map(()=>{const h=new rr(e,t,32);return h.frustumCulled=!1,h.userData.wrist=new z,h.userData.toward=new z,h.instanceMatrix.setUsage(Er),n.add(h),h}),r=new tt,s=new Vt,o=new z(0,1,0),a=new z,l=a.clone(),c=a.clone(),u=a.clone(),f=a.clone();function d(h,x,M,g,p){for(const m of i)m.visible=!1;for(const m of g||M){let w=function(R,y,b,T){s.scale.set(y,b,T),s.updateMatrix(),S.setMatrixAt(E,s.matrix),S.setColorAt(E++,r.setHex(R))};var _=w;const v=g?m.s:m;if(!g&&!v.hand)continue;const S=i[v.handedness==="left"?0:1];let E=0;if(v.hand){const R=T=>{const C=v.hand.get(T);return C&&h.getJointPose(C,x)?.transform.position},y=R("wrist"),b=R("middle-finger-phalanx-proximal");if(!y||!b)continue;u.copy(y),f.subVectors(b,u).normalize();for(const T of Jy){a.copy(u);for(let C=0;C<T.length;C++){const D=R(T[C]);if(!D)break;l.copy(D);const O=C<2?.019:.0115;s.position.lerpVectors(a,l,.5),s.quaternion.setFromUnitVectors(o,c.subVectors(l,a).normalize()),w(C===T.length-1?6385798:14936559,O,a.distanceTo(l)*.5+.009,O),a.copy(l)}}}else{const R=v.gripSpace&&h.getPose(v.gripSpace,x)?.transform;if(!R)continue;s.position.copy(R.position),s.quaternion.copy(R.orientation),w(14476780,.05,.065,.052),f.set(0,.6,-.8).applyQuaternion(s.quaternion),u.copy(s.position).addScaledVector(f,-.066);const y=v.handedness==="left"?-1:1;for(let b=0;b<4;b++)s.position.set(.009*y,.045-b*.027,-.039+.004*b).applyQuaternion(s.quaternion).add(R.position),w(15134453,.041,.014,.025);s.position.set(-.036*y,.034,-.011).applyQuaternion(s.quaternion).add(R.position),w(13029853,.023,.032,.044)}p&&u.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(o,f),s.position.copy(u).addScaledVector(f,.019),w(15265268,.047,.048,.047),s.position.copy(u),w(6583948,.052,.021,.052),S.userData.wrist.copy(u),S.userData.toward.copy(f),S.count=E,S.visible=!0,S.instanceMatrix.needsUpdate=S.instanceColor.needsUpdate=!0)}}return{group:n,draw:d}}const Ja=new z,Ls=new z,Su=new Fn;function Yu(n,e,t,i=0){if(Su.copy(n.quaternion).invert(),Ls.subVectors(e,n.position).applyQuaternion(Su),Ja.copy(t).applyQuaternion(Su),Ja.z>=-.001||Ls.z<=0)return 1/0;const r=-Ls.z/Ja.z;return Ls.addScaledVector(Ja,r),Math.abs(Ls.x)<=n.scale.x/2+i&&Math.abs(Ls.y)<=n.scale.y/2+i?r:1/0}function $y(n,e,t){const i=Object.entries(tc).map(([v,[S,E]])=>{const w=(E-.5)*Math.PI,R=S*2*Math.PI,y=J(-Math.cos(R)*Math.cos(w),Math.sin(w),Math.sin(R)*Math.cos(w));return{key:v,body:mi[v][1],title:et(mi[v][0]),normal:y}});i.push({key:"cabin",body:"station",title:et(mi.cabin[0]),local:J(0,0,9.02)},{key:"record",body:"voyager",title:et("近看唱片"),local:J(0,.05,1.119)},{key:"rings",body:"saturn",title:et(mi.rings[0]),local:J(1.7,0,0)});const r=J(),s=J(),o=J(),a=J(),l=J(),c=J(0,1,0),u=J(),f=[],d=new Ot;n.add(d);const h=new un(1,1),x={transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1},M=new Lt({...x,color:16766608}),g=new xi(.2,.35,20);function p(v){const S=rn(512,122,y=>{y.fillStyle="#071625ef",y.strokeStyle="#ffd690",y.lineWidth=4,y.beginPath(),y.roundRect(3,3,506,116,38),y.fill(),y.stroke(),y.fillStyle="#fff4da",y.textBaseline="middle",y.font="600 54px system-ui",y.fillText(v.title,28,59,377),y.beginPath(),y.moveTo(430,79),y.lineTo(468,41),y.moveTo(436,41),y.lineTo(468,41),y.lineTo(468,73),y.stroke()}),E=new St(h,new Lt({...x,map:S}));E.name="site-"+v.key,E.scale.set(.49,.117,1);const w=new St(g,M);w.scale.set(.04,.04,1);const R=new vc(new Ct().setFromPoints([J(),J()]),new cs({...x,color:16767898,opacity:.78}));R.frustumCulled=!1,R.renderOrder=8001,w.renderOrder=8002,E.renderOrder=8003,d.add(R,w,E),Object.assign(v,{line:R,dot:w,name:E})}function _(v,S,E,w,R){if(!v.tag){const L=document.createElement("button");L.dataset.landmark=v.key;const F=document.createElement("span");F.textContent=v.title+"  ↗",L.append(F),L.onclick=()=>t(v.key),document.getElementById("markers").append(L),v.tag=L}const y=v.tag,b=innerWidth,T=innerHeight,C=w*Math.min(b*.15,158),D=Ee.clamp(S+C,68,b-68),O=Ee.clamp(Math.min(E-20,R.last-39),104,T-(b<690?288:188));O>R.last-35||(R.last=O,y.hidden=!1,y.style.transform="translate("+D+"px,"+O+"px) translate(-50%,-50%)",y.style.setProperty("--length",Math.hypot(S-D,E-O)+"px"),y.style.setProperty("--angle",Math.atan2(E-O,S-D)+"rad"))}function m(v,S){f.length=0;for(const y of i)y.tag&&(y.tag.hidden=!0),y.name&&(y.name.visible=y.dot.visible=y.line.visible=!1);if(!v?.obj?.visible||v.d>7*v.r||!i.some(y=>y.body===v.id))return;const E=v.id==="saturn"?v.obj:v.obj.children[0];if(r.copy(v.obj.position).normalize(),S.active&&S.source==="controller"&&r.dot(S.rayDirection)<.76)return;s.crossVectors(r,c),s.lengthSq()<1e-6?s.set(1,0,0):s.normalize(),o.crossVectors(s,r),E.updateWorldMatrix(!0,!1),a.copy(S.active?S.head:e.position),E.worldToLocal(a),S.active||e.updateMatrixWorld();for(const y of i)if(y.body===v.id){if(y.normal){if(a.dot(y.normal)<=1.01)continue}else if(y.key==="rings"){if(l.subVectors(y.local,a),u.copy(a).addScaledVector(l,Ee.clamp(-a.dot(l)/l.lengthSq(),0,1)).lengthSq()<1)continue}else if(a.z<y.local.z||y.key==="record"&&v.d<.0025)continue;if(u.copy(y.normal||y.local).applyMatrix4(E.matrixWorld),S.active){if(u.sub(S.head).normalize(),u.dot(S.look)<.38||u.dot(r)<.15)continue;const b=2.5/u.dot(r);y.x=u.dot(s)*b,y.y=u.dot(o)*b,(!y.side||Math.abs(y.x)>.035)&&(y.side=y.x<0?-1:1)}else{if(l.subVectors(u,e.position),l.transformDirection(e.matrixWorldInverse).z>=0||(u.project(e),Math.abs(u.x)>.99||Math.abs(u.y)>.99||u.z>1))continue;y.x=(1+u.x)*innerWidth/2,y.y=(1-u.y)*innerHeight/2,(!y.side||Math.abs(u.x)>.03)&&(y.side=u.x<0?-1:1)}f.push(y)}f.sort((y,b)=>S.active?y.y-b.y:b.y-y.y);let w=1/0,R;for(const y of[-1,1]){const b={last:1/0};let T=-1/0;for(const C of f){if(C.side!==y)continue;if(!S.active){_(C,C.x,C.y,y,b);continue}C.name||p(C);const{name:D,dot:O,line:L,x:F,y:X}=C;D.visible=O.visible=L.visible=!0,O.position.copy(S.head).addScaledVector(r,2.5).addScaledVector(s,F).addScaledVector(o,X),O.lookAt(S.head);const B=Math.max(T+.154,X+.053);T=B,D.position.copy(O.position).addScaledVector(s,y*.39).addScaledVector(o,B-X),D.lookAt(S.head);const $=L.geometry.attributes.position;if($.setXYZ(0,...O.position),$.setXYZ(1,...D.position),$.needsUpdate=!0,D.material.color.setHex(16777215),!S.trackingLabel)continue;const oe=Math.min(Yu(D,S.rayOrigin,S.rayDirection,.009),Yu(O,S.rayOrigin,S.rayDirection));oe<w&&(w=oe,R=C)}}return R&&(R.name.material.color.setHex(7798752),S.placeCursor(w)),R?.key}return m}function Qy(n){const e=new n.Vector3,t=new n.Vector3,i=new n.Vector3,r=new n.Vector3,s=new n.Vector3;let o=null,a=null,l=-1/0,c=-1/0;function u(){o=a=null,l=c=-1/0}function f(d,h,x,M,g){let p=!1,_=!1,m=!1,v=!1;for(const E of M){if(!E.hand)continue;const w=oe=>{const G=E.hand.get(oe);return G&&h.getJointPose(G,x)?.transform.position},R=w("wrist"),y=w("index-finger-phalanx-proximal"),b=y||w("middle-finger-phalanx-proximal")||R,T=E.handedness==="left",C=(T?a:o)!=null;if(!b){T?v=!0:E.handedness==="right"&&(m=!0);continue}const D=Math.hypot(b.x-g.x,b.z-g.z),O=g.y-b.y,L=D>=.16&&O<=(D>.3?.55:.36)+(C?.05:0);if(T){_=L;continue}if(E.handedness!=="right")continue;const F=w("index-finger-phalanx-intermediate"),X=y||F,B=w("index-finger-tip")||w("index-finger-phalanx-distal");if(!B||!X){m=!0;continue}e.subVectors(B,X);const $=e.length();if($>(y?.034:.017)&&$<.15){if(e.normalize(),y&&F){if(s.subVectors(F,y).normalize().dot(e)<.79||s.subVectors(B,F).normalize().dot(e)<.79)continue}else if(R&&r.subVectors(X,R).normalize().dot(e)<-.12&&Math.abs(e.y)<.55)continue;if(!L){const oe=Math.max(D,R?Math.hypot(R.x-g.x,R.z-g.z):0);if(!(O<(C?-.07:-.12)&&e.y>.8)&&(O>.91||oe<(C?.095:.13)||e.y>(C?-.39:-.53))||$<(y?.048:.025))continue}o==null||d-l>110||t.dot(e)<-.95?t.copy(e):t.lerp(e,1-Math.exp((l-d)/18)).normalize(),p=!0}}if(!p)return(!m||d-l>110)&&u(),null;if(l=d,o??=d,_?(a??=d,c=d):(!v||d-c>110)&&(a=null),d-o<180)return null;const S=n.MathUtils.smoothstep(Math.hypot(t.x,t.z),.18,.42);return i.set(t.x*S,t.y,t.z*S).normalize(),{direction:i,boost:_&&a!=null&&d-a>=180}}return{sample:f,reset:u,get pointing(){return o!=null}}}function Mm(n){return n.targetRayMode==="tracked-pointer"&&!n.hand&&(n.gamepad||n.gripSpace)&&!n.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function e2(){const n=new Map;let e=null;function t(){n.clear(),e=null}function i(r,s,o,a,l=null,c=null){const u=[];for(const h of n.keys())a.includes(h)||n.delete(h);for(const h of a){if(!Mm(h))continue;const x=s.getPose(h.targetRaySpace,o)?.transform;if(!x){n.delete(h);continue}const M=h.gripSpace&&s.getPose(h.gripSpace,o)?.transform||x,{position:g,orientation:p}=M;let _=n.get(h);_||(_={p:g,q:p,last:-1/0},n.set(h,_));const m=Math.hypot(g.x-_.p.x,g.y-_.p.y,g.z-_.p.z),v=Math.abs(p.x*_.q.x+p.y*_.q.y+p.z*_.q.z+p.w*_.q.w),S=c&&g.y>c.y-.49&&Math.hypot(g.x-c.x,g.z-c.z)>.12,E=r-_.last<2800||h===e&&S,w=E?m>.008||v<.9998:m>.035||v<.996,R=h.gamepad?.buttons||[],y=h.gamepad?.axes||[],b=h===l||R.some(C=>C.pressed||C.value>.15),T=b||R.some(C=>C.touched)||y.some(C=>Math.abs(C)>.18);if((w||T)&&(_.last=r,_.p=g,_.q=p),E||w||T){const C=R[0]?.pressed||h===l?5:R[5]?.pressed?4:h===e?3:b?2:1;u.push({s:h,ray:x,buttons:R,axes:y,priority:C})}}let f=null;for(const h of u)(!f||h.priority>f.priority||h.priority===f.priority&&h.s===e)&&(f=h);const d=e!==(f?.s??null);return e=f?.s??null,{pointer:f,active:u,changed:d}}return{sample:i,reset:t}}const t2=1e3,n2=.87,i2=.045,r2=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],s2=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function o2(n,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let i;try{i=r2.map(R=>{const y=e.hand.get(R);return y?n.getJointPose?.(y,t)?.transform.position:null})}catch{return null}if(!i.every(s2))return null;const[r,s,o,a,l,c]=i,u=o.x-a.x,f=o.y-a.y,d=o.z-a.z,h=s.x-r.x,x=s.y-r.y,M=s.z-r.z,g=Math.hypot(u,f,d),p=Math.hypot(h,x,M);if(g<.025||g>.16||p<.025||p>.19)return null;const _=f*M-d*x,m=d*h-u*M,v=u*x-f*h,S=Math.hypot(_,m,v);if(S<g*p*.45)return null;const E=m/S*(e.handedness==="left"?-1:1),w=(R,y)=>{const b=R.x-y.x,T=R.y-y.y,C=R.z-y.z;return(b*h+T*x+C*M)/p>=p*.48};return{normalY:E,openFingers:w(l,s)&&w(c,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function a2(){let n=null,e=null,t=0,i=null;const r=()=>{n=null,e=null,i=null,t=0};function s(o,a,l,c,u){let f=null,d=null,h=!1,x=!1;const M=u.position,g=u.matrix,p=-(g?.[8]??0),_=-(g?.[10]??1),m=Math.hypot(p,_);for(const S of c){const E=o2(a,S,l);if(!E)continue;h=!0;const{point:w,normalY:R,openFingers:y}=E,b=w.x-M.x,T=w.z-M.z,C=w.y-M.y,D=m<.2||(b*p+T*_)/m>.15,O=y&&R>=n2&&C>=-.48&&C<=.24&&D&&Math.hypot(b,T)<1.05;if(S.handedness===i&&!O&&(i=null),!!O){if(S.handedness===i){x=!0;continue}(!f||S===n)&&(f=S,d=w)}}if(!f)return n=null,e=null,{tracked:h,held:x,progress:0,anchor:null,open:!1};(n!==f||!e||o<t||Math.hypot(d.x-e.x,d.y-e.y,d.z-e.z)>i2)&&(n=f,e=d,t=o);const v=Math.max(0,Math.min(1,(o-t)/t2));return v===1?(i=f.handedness,n=null,e=null,{tracked:h,progress:v,anchor:d,open:!0}):{tracked:h,progress:v,anchor:d,open:!1}}return{reset:r,sample:s}}function yd(){let n=null,e=0,t=!1;return(i,r,s=!1)=>{(n!==i||r<e)&&(n=i,e=r,t=!1);const o=n==null?0:Math.min(1,(r-e)/1e3),a=n!=null&&!t&&(s||o===1);return a&&(t=!0),{progress:o,fire:a}}}function bu(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function l2(n,e,t,i){const r=d=>{const h=e.hand.get(d);return h&&n.getJointPose(h,t)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),l=r("pinky-finger-metacarpal"),c=r("wrist"),u=r("middle-finger-phalanx-proximal"),f=c&&u?bu(c,u):a&&l?bu(a,l):0;return!!(s&&o&&f>.025&&bu(s,o)/f<(i?.46:.28))}const wi=n=>et(n.split("|")[0]),Ti=Math.PI*2,Md=n=>Math.abs(n)>.18?n:0;function c2(n,e,t,i,r){const[s,o,a]=r.colors,l=new n.Group,c=new n.PerspectiveCamera(60,1,.045,i.far);c.layers.mask=i.layers.mask,l.add(c),r.gloves&&l.add(r.gloves.group),l.renderOrder=1e4;const u=()=>new n.Vector3,f=u(),d=u(),h=u(),x=u(),M=u();let g;const p=new n.Quaternion,_=new n.Vector3(0,1,0),m=new n.Quaternion,v=u().set(1,0,0),S=r.aimLimit??0,E={position:f,orientation:new n.Quaternion},w={orientation:new n.Quaternion},R=u(),y=u(),b=u();function T(ne,ae,ve=1){if(ne.copy(ae.orientation),!S||!ve)return;y.set(0,0,-1).applyQuaternion(ne);const Y=Math.hypot(y.x,y.z);if(Y<1e-6)return;const pe=Math.atan2(y.y,Y),be=Math.min(Math.abs(pe),S,(Math.PI/2-Math.abs(pe))*.5);R.crossVectors(y,_).multiplyScalar(1/Y),ne.premultiply(m.setFromAxisAngle(R,Math.sign(pe)*be*ve))}let C=-1/0,D=!1,O=!1;const L=a2(),F=yd(),X=yd(),B=new Map,$=e2();let oe=null,G=null;const I={head:u(),look:u(),suitRotation:new n.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new n.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:it,draw:Je,pulse(ne=.25,ae=30){I.source==="controller"&&G?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(ne,ae)}};I.openMenu=()=>{g&&Ye(g)};let K,he=!1,ue=0,q=!0,ee=!1,me=!1,Me=!1,Te=!1,Ze=!1,Ge=-1,N=-1/0,$e,Fe,Ue,xe=null,_t;const se=document.createElement("button");se.type="button",se.className="pico-enter";const qe=wi("进入全空间|Enter VR");se.textContent=qe,r.entryParent||(se.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),se.title=wi("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),se.setAttribute("aria-label",qe+" · "+se.title),se.onpointerdown=ne=>ne.stopPropagation(),se.onclick=async ne=>{if(ne.stopPropagation(),he||K)return;he=!0,se.textContent=wi("连接中…|Connecting…");let ae;try{if(ae=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),K=ae,K.supportedFrameRates?.includes(90)&&K.updateTargetFrameRate?.(90).catch(()=>{}),$e=e.xr.enabled,Fe=e.autoClear,K.addEventListener("end",Ve,{once:!0}),K.addEventListener("visibilitychange",Se),K.addEventListener("selectstart",He),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.resolution??.72),await e.xr.setSession(K),e.xr.setFoveation?.(.65),K!==ae)return;Ue=e.xr.getReferenceSpace(),Ue.addEventListener?.("reset",Se),q=!0,I.roomYaw=I.turn=I.pitch=0,ue=0,t.add(l),I.active=!0,se.style.display="none",r.enter?.()}catch(ve){console.warn("PICO XR",ve),ae&&await ae.end().catch(()=>{}),se.style.display="block",se.textContent=wi("重试全空间|Retry VR")}finally{he=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(ne=>{ne&&(r.entryParent||document.body).append(se)}).catch(()=>{});const Tt=Qy(n),bt=u(),U=u(),A=u();let W=null,Q=!1,fe=!1;function te(ne,ae){if(!ne){W=null;return}const ve=ae.getJointPose(ne.hand.get("index-finger-tip"),Ue)?.transform.position;if(!ve){W=null;return}if(U.subVectors(ve,f),ne!==W){W=ne,Q=!1,bt.copy(U),A.set(1,0,0).applyQuaternion(g.orientation).setY(0).normalize();return}U.sub(bt);const Y=U.dot(A),pe=U.y,be=Math.hypot(Y,pe);if(!Q&&be<=.012)return;const Et=Q?1:1-.012/be;bt.add(U),Q=!0,I.turn-=n.MathUtils.clamp(Y*3.2*Et,-.085,.085),I.pitch=n.MathUtils.clamp(I.pitch+n.MathUtils.clamp(pe*2.6*Et,-.07,.07),-1.48,1.48)}function ke(){W=null,fe=!1,Tt.reset(),C=-1/0,D=!1,B.clear(),I.x=I.y=I.drive=I.steer=I.thrust=0,I.action=I.pressed=I.grip=!1,me=!0,I.primaryHeld=ee=Ze=Te=!1,xe=null,F(null,0),X(null,0),L.reset()}function Se(){$.reset(),oe=null,ke(),q=!0,I.menu=!1,I.source="head",r.release?.()}function Ve(){K.removeEventListener("visibilitychange",Se),K.removeEventListener("selectstart",He),Ue?.removeEventListener?.("reset",Se),Ue=K=null,I.active=!1,Se(),l.removeFromParent(),e.xr.enabled=$e,e.autoClear=Fe,se.textContent=qe,se.style.display="block",r.leave?.()}function He(ne){const ae=ne.inputSource;if(!(!I.active||!Ue||K.visibilityState!=="visible")){if(Mm(ae)){oe=ae;return}ae.hand||I.source==="controller"||(xe=ne.frame.getPose(ae.targetRaySpace,Ue)?.transform,Te=!0)}}function _e(ne,ae,ve){const Y=new n.Mesh(ne,new n.MeshBasicMaterial({color:ae,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:n.DoubleSide}));return Y.frustumCulled=!1,Y.renderOrder=1e4+ve,l.add(Y),Y}function Pe(ne,ae,ve,Y,pe){const be=document.createElement("canvas");be.width=ne,be.height=ae;const Et=_e(new n.PlaneGeometry(ve,Y),16777215,pe),ct=new n.CanvasTexture(be);return ct.colorSpace=n.SRGBColorSpace,ct.generateMipmaps=!1,ct.minFilter=n.LinearFilter,Et.material.map=ct,{m:Et,c:be.getContext("2d"),map:ct}}function Ke(ne,ae,ve,Y,pe){ne.add(ae),ae.position.set(ve,Y,pe)}const Ne=new n.Group,Ae=new n.Group;l.add(Ne,Ae),Ne.renderOrder=Ae.renderOrder=1e4;const ht=_e(new n.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);ht.rotation.x=Math.PI/2,Ke(Ne,ht,0,0,0);const k=_e(new n.TorusGeometry(.083,.004,6,48),o,2);Ke(Ne,k,0,0,.024);const ye=Pe(256,256,.145,.145,3);Ke(Ne,ye.m,0,0,.027);const we=!!r.atlas,Le=we?912:640,ce=we?560:0,re=1152+ce,Be=re*1.08/1152,lt=Le*1.08/1152,Pt=Pe(re,Le,Be,lt,1);Ke(Ae,Pt.m,0,0,0);const mt=Pe(192,192,.058,.058,9),Mn=new n.Line(new n.BufferGeometry().setFromPoints([u(),u()]),new n.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Mn.frustumCulled=!1,Mn.renderOrder=10008,l.add(Mn);const Rn=u(),Pr=u();I.placeCursor=ne=>{if(mt.m.visible=!0,mt.m.position.copy(Rn).addScaledVector(Pr,ne),mt.m.scale.setScalar(Math.max(.55,ne*.53)),Mn.visible){const ae=Mn.geometry.attributes.position;ae.setXYZ(0,...Rn),ae.setXYZ(1,...mt.m.position),ae.needsUpdate=!0}};const Cn=Pe(192,192,.14,.14,10),Si=Pe(192,192,.068,.068,8);Ne.visible=Ae.visible=mt.m.visible=Cn.m.visible=Si.m.visible=!1;function Qs(ne,ae){const ve=ne.c;ve.translate(ae/2,ae/2),ve.scale(ae/100,ae/100),ve.lineJoin=ve.lineCap="round",ve.lineWidth=4,ve.strokeStyle=a,ve.shadowColor=o,ve.shadowBlur=14,ve.stroke(new Path2D(r.icon)),ne.map.needsUpdate=!0}Qs(ye,256),Qs(Si,192);function eo(ne,ae){const ve=Math.round(ae*60);if(ne.last===ve)return;ne.last=ve;const Y=ne.c;Y.clearRect(0,0,192,192),Y.beginPath(),Y.arc(96,96,76,0,Ti),Y.strokeStyle=s,Y.lineWidth=18,Y.stroke(),Y.strokeStyle=a,Y.lineWidth=ne===mt?11:5,Y.stroke(),Y.beginPath(),Y.arc(96,96,76,-Math.PI/2,Ti*ae-Math.PI/2),Y.strokeStyle=o,Y.lineWidth=14,Y.stroke(),ne===mt&&(Y.beginPath(),Y.arc(96,96,22,0,Ti),Y.fillStyle=a,Y.fill(),Y.strokeStyle=s,Y.lineWidth=5,Y.stroke()),ne.map.needsUpdate=!0}const ar=we?9:3,zn=[...r.actions,...Array(ar-3).fill(["",()=>{}]),["回正|Recenter",()=>{I.roomYaw=I.turn=I.pitch=0,q=!0,ze()}],["收起|Close",ze],["退出全空间|Exit VR",()=>K?.end()]].map(([ne,ae],ve)=>({text:wi(ne),run:ae,x:ce+36+ve%3*364,y:we?[106,246,520,660][Math.floor(ve/3)]:ve<3?116:372,w:352,h:we?122:136})),to=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:ar+2,x:626,y:741,w:460,h:106}];let no="",lr=!1,Lr=!1,cr=!1;const Hi=ce+212,Dr=728,io=ce+176,P=91;function V(ne){const ae=r.page?.();if(ae)for(const[je,[nt,rt]]of ae.actions.entries())zn[je].text=nt,zn[je].run=rt;lr=!!ae?.chart,Lr=ae?.slider!=null;const ve=String(ae?.chart?.image.naturalWidth)+ne+I.source+(ae?.object?.id??"")+(ae?.range??"")+(ae?.title??"")+(ae?.hint??"")+zn.map(je=>je.text).join();if(no===ve)return;no=ve;const Y=Pt.c;Y.clearRect(0,0,re,Le);function pe(je,nt,rt,gt,ft,wt,zt){Y.beginPath(),Y.roundRect(je,nt,rt,gt,ft),Y.fillStyle=wt,Y.fill(),Y.lineWidth=4,Y.strokeStyle=zt,Y.stroke()}function be(je,nt,rt,gt,ft,wt){Y.fillStyle=ft,Y.font="600 "+gt+"px system-ui,sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.fillText(et(je),nt,rt,wt)}if(pe(6,6,re-12,Le-12,r.sides===4?12:58,s,o),ae?.choice){be(ae.title,re/2,102,62,a,1310);const je=I.source==="controller";be(je?"指向选项，按扳机确认":"用圆点对准选项，停留一秒或捏合确认",re/2,171,34,o,1320);for(const[nt,rt]of to.entries()){const gt=rt.x+rt.w/2,ft=ne===rt.id;if(pe(rt.x,rt.y,rt.w,rt.h,38,ft?"#123f50":"#0b2438",ft?a:"#2e7885"),nt===2){be("退出全空间",gt,794,37,ft?a:o,400);continue}const wt=361,zt=Y.createRadialGradient(gt-29,wt-34,0,gt,wt,69);if(zt.addColorStop(0,"#e4fffa"),zt.addColorStop(.34,nt?"#7aa5ff":o),zt.addColorStop(1,"#08152e"),Y.fillStyle=zt,Y.beginPath(),Y.arc(gt,wt,65,0,Ti),Y.fill(),Y.strokeStyle=nt?"#93bdff":o,Y.lineWidth=4,Y.beginPath(),Y.ellipse(gt,wt,135,38,-.31,0,Ti),Y.stroke(),nt)Y.beginPath(),Y.moveTo(gt-5,wt+13),Y.lineTo(gt+37,wt-33),Y.lineTo(gt+19,wt+28),Y.lineTo(gt+10,wt+8),Y.fillStyle=a,Y.fill();else for(const Ut of[.2,2.4,4.2])Y.beginPath(),Y.arc(gt+128*Math.cos(Ut)+12*Math.sin(Ut),wt-41*Math.cos(Ut)+36*Math.sin(Ut),10,0,Ti),Y.fillStyle=a,Y.fill();be(zn[nt].text,gt,504,59,a,606),be(ae.choice[nt],gt,595,36,o,608)}Pt.map.needsUpdate=!0;return}if(be(ae?.title||wi(r.title),ce+576,61,46,a,1e3),we){pe(28,28,525,Le-56,34,"#102d40","#245062");const je=ae.object;be(ae.article?"目标档案":"当前位置",290,87,32,o,438);const nt=ae.color,rt=Y.createRadialGradient(256,173,7,293,224,109);rt.addColorStop(0,"#ffffff"),rt.addColorStop(.33,nt),rt.addColorStop(1,"#061522"),Y.fillStyle=rt,Y.beginPath(),Y.arc(290,219,90,0,Ti),Y.fill(),Y.strokeStyle=o,Y.lineWidth=3,Y.beginPath(),Y.ellipse(290,219,163,47,-.34,0,Ti),Y.stroke(),be(je.name,290,366,55,a,468),be(je.kind+"   ·   "+ae.range,290,429,32,o,466),Y.textAlign="left",Y.textBaseline="middle",Y.fillStyle=a,Y.font="34px system-ui,sans-serif";let gt="",ft=508;const wt=et(je.info),zt=wt.includes(" ")?wt.match(/\S+\s*/g)||[wt]:Array.from(wt);for(const Ut of zt)gt&&Y.measureText(gt+Ut).width>446&&(Y.fillText(gt.trimEnd(),70,ft),gt="",ft+=49),gt+=Ut;gt&&Y.fillText(gt.trimEnd(),70,ft),be(I.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,o,452)}if(ae?.chart){const{image:je,sites:nt,point:rt}=ae.chart;je.naturalWidth&&Y.drawImage(je,io,P,800,400);for(const gt of[...nt,rt])Y.beginPath(),Y.arc(io+400+gt.lon*800/360,P+200-gt.lat*400/180,gt===rt?15:6,0,Ti),Y.fillStyle=o,Y.strokeStyle="#ffcc68",Y.lineWidth=5,gt===rt?Y.stroke():Y.fill()}if(Lr){for(const[nt,rt]of[[0,ce+36],[2,ce+980]])pe(rt,106,136,122,28,nt===ne?o:s,o),be(zn[nt].text,rt+68,167,55,nt===ne?s:a,110);pe(Hi,146,Dr,9,5,"#244d61","#244d61");const je=ae.slider*Dr;Y.fillStyle=o,Y.fillRect(Hi,146,je,9),Y.beginPath(),Y.arc(Hi+je,150,ne===1?21:16,0,Ti),Y.fill();for(const[nt,rt]of["0.01×","0.1×","1×","10×","100×"].entries())be(rt,Hi+nt*Dr/4,205,27,a,105)}for(const[je,nt]of zn.entries()){if(Lr&&je<3||lr&&je<6||!nt.text)continue;pe(nt.x,nt.y,nt.w,nt.h,r.sides===4?8:36,je===ne?o:s,je===ne?a:o);const rt=nt.text.split(`
`);be(rt[0],nt.x+nt.w/2,nt.y+nt.h/2-(rt[1]?21:0),41,je===ne?s:a,320),rt[1]&&be(rt[1],nt.x+nt.w/2,nt.y+nt.h/2+25,28,je===ne?s:o,329)}const Et={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[I.source];lr||be(wi(Et)+"  ·  "+wi(I.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),ce+543,Le/2,33,o,300),lr||be(wi("移出 1 秒收起|Aim away 1 s to hide"),ce+901,Le/2,29,o,358);const ct=et(ae?.hint)||wi(I.source==="controller"&&r.controllerHint||r.hint);if(ae?.article)be("选择「飞往目标」启航   ·   从星图选择其他目的地",ce+576,Le-72,31,o,1030);else if(ct.length<=34)be(ct,ce+576,Le-72,31,a,1050);else{const je=Math.ceil(ct.length/2);be(ct.slice(0,je),ce+576,Le-92,29,a,1050),be(ct.slice(je),ce+576,Le-52,29,a,1050)}Pt.map.needsUpdate=!0}const j=new n.Quaternion,Z=u(),H=u();function ge(ne,ae){if(j.copy(ne.quaternion).invert(),Z.copy(ae.position).sub(ne.position).applyQuaternion(j),H.set(0,0,-1).applyQuaternion(ae.orientation).applyQuaternion(j),H.z>=-.001||Z.z<=0)return-2;if(h.copy(Z).addScaledVector(H,-Z.z/H.z),ne===Ne)return h.lengthSq()<(fe?.136:.108)**2?6:-2;const ve=(h.x/Be+.5)*re,Y=(.5-h.y/lt)*Le;if(ve<0||Y<0||ve>re||Y>Le)return-2;if(O){if(h.distanceToSquared(b)<.052**2)return-1;O=!1}return r.choosing?.()?to.find(pe=>ve>=pe.x&&ve<=pe.x+pe.w&&Y>=pe.y&&Y<=pe.y+pe.h)?.id??-1:Lr&&(cr||Y>=106&&Y<=228)?(I.fraction=Math.max(0,Math.min(1,(ve-Hi)/Dr)),cr||ve>=Hi-32&&ve<=Hi+Dr+32?1:ve>=ce+36&&ve<=ce+172?0:ve>=ce+980&&ve<=ce+1116?2:-1):lr&&Y<512?(I.mapX=(ve-io)/800,I.mapY=(Y-P)/400,I.mapX>=0&&I.mapX<=1&&I.mapY>=0&&I.mapY<=1?0:-1):zn.findIndex(pe=>pe.text&&ve>=pe.x&&ve<=pe.x+pe.w&&Y>=pe.y&&Y<=pe.y+pe.h)}function De(ne,ae,ve,Y,pe){ne.quaternion.copy(ae.orientation),ne.position.set(ve,Y,pe).applyQuaternion(ne.quaternion).add(f)}function ze(){I.menu=!1,cr=!1,me=!0,F(null,0),X(null,0),Ge=-1}function Oe(ne,ae){O=!ae,T(w.orientation,ne,ae?0:.5),De(Ae,w,0,0,-1.25),O&&(T(w.orientation,ne),j.copy(Ae.quaternion).invert(),b.set(0,0,-1).applyQuaternion(w.orientation).applyQuaternion(j),b.multiplyScalar(-1.25/b.z))}function Ye(ne,ae=I.source==="controller"){ze(),I.menu=!0,r.menuOpen?.(),Oe(ne,ae),r.release?.()}function it(ne,ae=e.xr.getFrame()){if(!I.active||!ae||!Ue)return!1;const ve=ae.getViewerPose(Ue)?.transform;if(!ve||K.visibilityState!=="visible")return Se(),!1;f.copy(ve.position),I.roomLook.set(0,0,-1).applyQuaternion(ve.orientation),g=ve,I.dt=ue?Math.min(.05,Math.max(0,(ne-ue)/1e3)):0,(ne-ue>550||ue>ne)&&(ke(),r.release?.()),ue=ne,q&&(x.copy(f),De(Ne,ve,.87,-.56,-1.26),Ne.quaternion.setFromUnitVectors(d.set(0,0,1),h.subVectors(f,Ne.position).normalize()),q=!1);const Y=Array.from(K.inputSources),{pointer:pe,active:be,changed:Et}=$.sample(ne,ae,Ue,Y,oe,f);G=pe,r.gloves?.draw(ae,Ue,Y,pe?be:null,f);const ct=!!pe&&oe===pe.s;oe=null,Et&&(ke(),me=!pe,r.release?.());let je={},nt,rt,gt=!1,ft=!1,wt=!1,zt=!1,Ut=!1,dn=!1,Ir=!1,si=0,Uc=0,$h=0,Qh=0;const fa=r.choosing?.();fa&&!I.menu?(Ye(ve,!!pe),V(-1)):Et&&I.menu&&Oe(ve,!!pe);const Nc=I.menu?Ae:Ne;if(pe){zt=!!pe.buttons[0]?.pressed||ct,Ut=!!pe.buttons[5]?.pressed;for(const{s:pn,buttons:Ur,axes:oo}of be)if(Ir||=!!Ur[3]?.pressed,wt||=!!Ur[4]?.pressed,dn||=!!Ur[1]?.pressed,oo.length>=2){const af=Md(oo[oo.length-2]),lf=-Md(oo[oo.length-1]);pn.handedness==="right"?($h=af,Qh=lf):(si=af,Uc=lf)}}else for(const pn of Y)if(pn.hand){const Ur=l2(ae,pn,Ue,B.get(pn));B.set(pn,Ur),pn.handedness==="left"?ft||=Ur:Ur&&(gt=!0,rt=pn)}else pn.targetRayMode==="gaze"&&(nt=ae.getPose(pn.targetRaySpace,Ue)?.transform);const ef=!pe&&!I.menu&&!gt&&!ft&&!xe&&!r.guided?.();ef||Tt.reset();const ro=ef&&Tt.sample(ne,ae,Ue,Y,f),zm=Tt.pointing&&r.practising?.(),da=!pe&&ne<C;ft||gt||zm||da||ro?.boost?L.reset():pe||(je=L.sample(ne,ae,Ue,Y,ve));const us=ft||gt||Ut||zt||Te,Om=us&&!ee,Bm=(ft||Ut)&&!I.primaryHeld;I.primaryHeld=ft||Ut,ee=us,!us&&!dn&&!si&&!Uc&&(me=!1);const pa=wt&&!Ze;Ze=wt;const ma=nt||ve;E.position=ma.position,T(E.orientation,ma);const ga=!!xe;let hs=pe?.ray||(nt?E:xe||E);I.source=pe?"controller":nt?"gaze":ga?"select":"head",us||(cr=!1);const tf=!I.menu&&!pe&&!ga&&ge(Ne,ma)>=0;tf&&(hs=ma);const so=tf||!I.menu&&!pe&&ge(Ne,hs)>=0;fe=so,!I.menu&&!so&&!xe&&!pe&&(D=!1);const km=so&&!D&&!da&&!Tt.pointing&&!je.anchor&&!us,Gi=I.menu?ge(Ae,hs):km?6:-2,Fc=Gi!==-2,nf=(Om||Te)&&(!me||Et&&!!pe);xe=null,Te=!1;const zc=F(!pe&&Gi>=0?I.source+Gi:null,ne,nf);fa&&(pa||je.open)?Ye(ve,!!pe):pa&&!fa?I.menu?ze():Ye(ve):I.menu?!fa&&X(Fc?null:"away",ne).fire?ze():cr&&Gi===1?zn[1].run():Gi>=0&&(pe?nf:zc.fire)&&(cr=Lr&&Gi===1&&us,r.feedback?.(),pe?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,28),N=ne,zn[Gi].run(),Gi<ar&&r.dismiss?.()&&ze(),me=!0):je.open?Ye(ve):zc.fire&&(D=!0,Ye(nt||ve));const va=Nc===(I.menu?Ae:Ne)&&Fc;if(Ge=va?Gi:-1,Ne.visible=!I.menu&&!pe,Ae.visible=I.menu,k.scale.setScalar(1+.05*Math.sin(ne*.003)),ye.m.position.z=.031+.006*Math.sin(ne*.003),I.menu&&(V(Ge),De(Si.m,ve,0,0,-1.16),Si.m.rotateZ(.14*Math.sin(ne*.004)),Si.m.scale.setScalar(1+.1*Math.sin(ne*.005)+(ne-N<230?.2:0))),Si.m.visible=I.menu&&!!pe&&!lr,I.trackingLabel=!I.menu&&!so&&!je.anchor&&!pa&&!gt,Mn.visible=!!pe,Rn.copy(hs.position),Pr.set(0,0,-1).applyQuaternion(hs.orientation),mt.m.visible=va||I.menu||!!pe,mt.m.quaternion.copy(ve.orientation),mt.m.visible){const pn=va?h.applyQuaternion(Nc.quaternion).add(Nc.position).distanceTo(hs.position):I.menu?1.24:3;I.placeCursor(pn)}eo(mt,va?zc.progress:0),Cn.m.visible=!I.menu&&!!je.anchor,Cn.m.visible&&(Cn.m.position.copy(je.anchor),Cn.m.position.y+=.055,Cn.m.quaternion.copy(ve.orientation),eo(Cn,je.progress));const bi=!I.menu&&!me&&!Fc&&!je.anchor&&!je.held&&!pa;te(bi&&!ft?rt:null,ae),I.quick=bi&&Ir&&!Me,Me=Ir;const rf=pn=>Math.sign(pn)*Math.pow(Math.max(0,(Math.abs(pn)-.18)/.82),1.45);if(bi&&pe){const pn=Math.min(I.dt,.03333333333333333);I.turn-=rf($h)*pn*.79,I.pitch=n.MathUtils.clamp(I.pitch+rf(Qh)*pn*.62,-1.48,1.48)}i.getWorldDirection(M);const Vm=Math.atan2(-M.x,-M.z)+I.turn;p.setFromAxisAngle(_,Vm).multiply(m.setFromAxisAngle(v,I.pitch)),I.suitRotation.copy(p),p.multiply(m.setFromAxisAngle(_,-I.roomYaw)),l.quaternion.copy(p),l.position.copy(i.position).sub(h.copy(x).applyQuaternion(p)),I.orientation.copy(ve.orientation).premultiply(p),I.head.copy(f).applyQuaternion(p).add(l.position),I.look.set(0,0,-1).applyQuaternion(I.orientation),I.rayOrigin.copy(Rn).applyQuaternion(p).add(l.position),I.rayDirection.copy(Pr).applyQuaternion(p),d.copy(Pr),I.aim=Math.atan2(d.x,-d.z)-I.turn,I.aim=Math.atan2(Math.sin(I.aim),Math.cos(I.aim)),I.elevation=d.y,I.action=bi&&!da&&(ft||Ut||ga),I.pressed=!gt&&!zt&&bi&&!so&&!da&&(Bm||ga),je.held&&Tt.reset(),bi&&ro&&(C=ne+320,I.rayDirection.copy(ro.direction).applyQuaternion(p)),I.grip=bi&&(dn||!!ro?.boost),I.stickFlight=bi&&!!pe&&!zt,I.steer=bi&&!zt?si:0,I.thrust=bi?zt||ro?1:Uc:0;const sf=Math.cos(I.aim),of=Math.sin(I.aim);return I.x=I.steer*sf+I.thrust*of,I.y=I.thrust*sf-I.steer*of,I.drive=I.steer||(I.thrust?Math.sign(I.aim)*Math.min(1,Math.max(0,Math.abs(I.aim)-.09)*1.6):0),_t=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(I),!0}function Je(){if(!I.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==_t&&e.setRenderTarget(_t),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const ne=e.xr,ae=ne.cameraAutoUpdate;ne.updateCamera(c);for(const ve of ne.getCamera().cameras){const{near:Y,far:pe,projectionMatrix:be}=ve;be.elements[10]=Y/(pe-Y),be.elements[14]=Y*pe/(pe-Y),ve.projectionMatrixInverse.copy(be).invert()}ne.cameraAutoUpdate=!1;try{e.render(t,c)}finally{ne.cameraAutoUpdate=ae}}return I}const ie=n=>document.getElementById(n);document.documentElement.lang=ki;document.title=et(document.title);sc(ie("hud"));sc(ie("panel"));sc(ie("startup"));if(!ki.startsWith("zh")){for(const n of nn){const e=jt.findIndex(([t])=>t===n.id);n.info=cf[n.id]||jt[e][1]}for(const n of zi)n.info=cf[n.id]||jt.find(e=>e[2]===n.id)[1]}const Re=new My,Ac=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Bi=new Qp({logarithmicDepthBuffer:!0,antialias:!Ac,powerPreference:"high-performance",alpha:!1});document.body.prepend(Bi.domElement);const Qo=Bi.domElement,Un=new Rp,Mt=new Wn(60,1,.036,6e3);Mt.rotation.order="YXZ";Mt.userData.suit=!0;let sl=Math.min(devicePixelRatio,Ac?1:1.6);function Rc(){Bi.xr.isPresenting||(Bi.setPixelRatio(sl),Bi.setSize(innerWidth,innerHeight),Mt.aspect=innerWidth/innerHeight,Mt.fov=Mt.aspect<1?82:60,Mt.updateProjectionMatrix())}Rc();window.addEventListener("resize",Rc);const Ar=new Ot;Un.add(Ar);const ol=Zy(Ar,Mt,Ac,Un);Un.background=Ar.background;let We=null,Xt=null,ju=-1;const u2=vy(Un);let Mr=!0,_r=null,Cc=!1,Ii,nc=!1,ut=le.station,$n=0;const h2={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},Pc=n=>h2[n.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][n.section],Pi=new Set;function js(){Pi.clear(),_r=null,Cc=!1}window.addEventListener("blur",js);document.addEventListener("visibilitychange",js);function Kr(n){const e=ie("power");e.value=String(n),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Re.throttle=10**e.value,Re.locate(),ie("factor").textContent="×"+Number(Re.throttle.toPrecision(2))}ie("less").onclick=()=>Kr(Number(ie("power").value)-.5);ie("more").onclick=()=>Kr(Number(ie("power").value)+.5);ie("power").oninput=n=>Kr(n.target.value);Qo.onwheel=n=>Kr(Number(ie("power").value)-Math.sign(n.deltaY)*.18);Qo.onpointerdown=n=>{if(!ie("panel").hidden){_i();return}_r=[n.clientX,n.clientY],Qo.setPointerCapture(n.pointerId)};Qo.onpointermove=n=>{_r&&(Mt.rotation.y-=(n.clientX-_r[0])*.004,Mt.rotation.x=Ee.clamp(Mt.rotation.x-(n.clientY-_r[1])*.004,-1.57079,1.57079),_r=[n.clientX,n.clientY])};Qo.onlostpointercapture=()=>_r=null;ie("fly").onpointerdown=n=>{Cc=!0,n.currentTarget.setPointerCapture(n.pointerId)};ie("fly").onlostpointercapture=()=>Cc=!1;window.onkeydown=n=>{if(n.code==="Escape"){_i(),ri();return}n.target.id==="orbitRate"||n.repeat||(n.code==="KeyR"&&ie("panel").hidden&&Am(),n.code==="KeyM"&&(ie("panel").hidden?ha():_i()),n.code==="KeyH"&&(ie("hud").hidden=!ie("hud").hidden),n.code==="KeyF"&&(nc=!nc,Lm()),n.code==="KeyV"&&Sm(),n.code==="Space"&&(ri(),n.preventDefault()),n.code==="Home"&&jn(le.station),ie("panel").hidden&&Pi.add(n.code))};window.onkeyup=n=>Pi.delete(n.code);const Hh=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",Gh={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function $s(n,e,t,i=!1){const r=document.createElement("button");r.id=n,r.title=et(e),r.setAttribute("aria-label",et(e)),r.innerHTML=Hh(Gh[n]),r.onclick=t,r.classList.toggle("active",i),ie("tools").append(r)}function Sm(){Mt.userData.suit=!Mt.userData.suit,ie("suit").classList.toggle("active",Mt.userData.suit)}function bm(){Mr=!Mr,ie("labels").classList.toggle("active",Mr)}$s("labels","天体标注",bm,!0);$s("suit","切换第一 / 第三人称 (V)",Sm,!0);$s("sound","背景音乐与音效",Em,!0);$s("settings","飞行设置",()=>{sr(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const n=document.createElement("select");n.id="languages",n.setAttribute("aria-label","Language");for(const[i,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())n.add(new Option(r,$u[i]));n.value=ki,n.onchange=()=>{try{localStorage.setItem("picopako.language",n.value)}catch{}const i=new URL(location.href);i.searchParams.set("lang",n.value),location.replace(i)},ie("content").prepend(n);const e=ie("orbitRate");function t(){e.value=On.fraction,e.style.setProperty("--level",e.value*100+"%"),ie("rateValue").value=(vn.rate?"":et("暂停")+" · ")+On.label,e.setAttribute("aria-valuetext",ie("rateValue").value),ie("freeze").textContent=et(vn.rate?"暂停运转":"继续运转")}e.oninput=()=>{On.set(+e.value),t()},ie("freeze").onclick=()=>{On.pause(),t()},ie("normalRate").onclick=()=>{On.set(.5),t()},ie("slower").onclick=()=>{On.nudge(-1),t()},ie("faster").onclick=()=>{On.nudge(1),t()},t(),ie("body").onclick=()=>{Mt.userData.hideBody=!Mt.userData.hideBody,_i()}});$s("help","操作指南",m2);$s("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Fs("当前浏览器不支持全屏")));ie("atlas").innerHTML=Hh(Gh.map)+et("星图导航");ie("atlas").onclick=ha;ie("here").onclick=()=>We?sr("<small>"+We.site.coords+"</small><h2>"+We.site.name+"</h2><p>"+We.site.info+"</p>"+Wh(ta(ut))):qh(ut);ie("stop").onclick=ri;ie("close").onclick=_i;let Tn,Zr=!0;function Lc(){!Zr||!window.AudioContext||(Tn||(Tn=sy()),Tn.enable(!0))}function Em(){Zr=!Zr,Zr?Lc():Tn?.enable(!1),ie("sound").classList.toggle("active",Zr)}window.addEventListener("pointerdown",n=>{n.target.closest("#sound")||Lc()},{capture:!0,once:!0});window.addEventListener("keydown",Lc,{once:!0});document.addEventListener("visibilitychange",()=>Tn?.enable(!document.hidden&&Zr));document.addEventListener("click",n=>{n.target.closest("button")&&Tn?.cue("click")});function sr(n){js(),ie("panel").hidden=!1,ie("content").innerHTML=n,sc(ie("content")),ie("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>os(e.dataset.stop)}function _i(){ie("panel").hidden=!0}function os(n){if(n==="record")return jn(le.voyager,!0);if(n==="landing")return d2();if(n==="rise"&&We?.site.id==="ce3"){_i(),ri(),jh();return}if(n==="reset"){_i(),We.reset(),Mt.rotation.set(0,0,0),de.roomYaw=de.turn=de.pitch=0;return}const[,e,t]=mi[n];jn(le[e],t?n:!1)}function Wh(n){return'<div class="quick">'+n.map(e=>'<button data-stop="'+e+'">'+mi[e][0]+"</button>").join("")+"</div>"}let Di=wc(14,36);const Eu=new Image;function f2(){return Eu.src||(Eu.src="./maps/2k_moon.jpg"),{image:Eu,point:Di,sites:zi}}function wm(){Di=wc(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function d2(){sr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+zi.map((t,i)=>'<button data-pin="'+i+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(We?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+zi.map((t,i)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(We?Oh(We.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=ha;const n=document.querySelector(".lunarMap");function e(){n.style.setProperty("--u",50+Di.lon/3.6+"%"),n.style.setProperty("--v",50-Di.lat/1.8+"%"),ie("coordinates").textContent=et("选址　"+Di.coords)}e(),n.onclick=t=>{if(t.target!==n)return;const i=n.getBoundingClientRect();Di=wc(90-180*(t.clientY-i.top)/i.height,360*(t.clientX-i.left)/i.width-180),e()},ie("randomPoint").onclick=()=>{wm(),e()},ie("choosePoint").onclick=()=>Uo(Di),zi.forEach((t,i)=>{document.querySelector('[data-pin="'+i+'"]').onclick=()=>Uo(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Uo(t)})}function Uo(n){jn(le.moon,n.custom?n:n.id)}let ei=null,wu=!1;const Gn=new St(new yn(460,32,20),new Lt({color:66317,transparent:!0,side:Zt,depthWrite:!1}));Gn.renderOrder=92;function p2(n,e,t){const i=new Ot;Un.add(i,Gn);const r=n?cy(i,Bi,n,Ac):ry(i,e),s=e==="pale"?140:680,o=Ar.children.filter(x=>x.isLight).map(x=>[x,x.intensity]);function a(x){const M=new Set;return x.traverse(g=>{g.isGroup&&(g.renderOrder=100),g.material&&(g.material.transparent=!0,M.add(g.material))}),M}const l=n&&a(i);if(!n)for(const x of i.children)x.renderOrder=100;let c,u;t&&(c=new Ot,c.add(t.group,t.sky),Un.add(c),u=a(c));function f(){t&&(t.dispose(),c.removeFromParent(),t=u=c=null,Bi.shadowMap.enabled=!0)}function d(x){if(n){const g=t?1-Ee.smootherstep(x,.13,.35):0;if(t){const E=Ee.smoothstep(x,0,.41);c.position.set(0,-44*E,-82*E);for(const w of u)w.opacity=g;g||f()}const p=Ee.smootherstep(x,.47,.74);i.visible=p>0;const _=1-Ee.smoothstep(x,.42,1),m=-44*_**2,v=-110*_**2,S=Re.route;if(S?.landing){const E=S.duration*(x-S.landing.last);if(E>0){const w=Math.hypot(m-i.position.y,v-i.position.z)/E/1e3;Re.speed=Ee.lerp(Re.speed,w,p)}S.landing.last=x,S.landing.altitude=r.altitude-m}i.position.set(0,m,v);for(const[E,w]of o)E.intensity=w*(1-p-g);for(const E of l)E.opacity=p;Gn.material.opacity=g+Ee.smoothstep(x,.53,.74),Gn.visible=p+g>0,Gn.scale.setScalar(11),Gn.material.depthFunc=zo,Gn.material.depthWrite=!0;return}const M=Ee.smoothstep(x,.37,1);i.visible=M>0,i.position.z=-s*(1-M)**2,Gn.material.opacity=Ee.smoothstep(x,.43,.82),r.update(0),e==="pale"&&(ie("aim").hidden=!0)}function h(x){if(f(),n){Gn.visible=!0,Gn.scale.setScalar(1),Gn.material.depthFunc=Sr,Gn.material.depthWrite=!1;for(const M of l)M.transparent=!1,M.opacity=1;i.traverse(M=>{M.isGroup&&(M.renderOrder=0)})}for(const[M,g]of o)M.intensity=g;return x?r.dispose():Un.add(...i.children.slice()),Un.remove(i,Gn),ei=null,ie("aim").hidden=!1,r}return d(0),{approach:d,finish:h,site:n}}function Xh(n=!1){ei?.finish(!0),!(!We&&!Xt)&&(Xt?.dispose(),Xt=null,ju=-1,ie("aim").hidden=!1,n||We?.dispose(),We=null,Ar.visible=!0,Un.background=Ar.background,Js="")}function ha(){let n='<small>STAR ATLAS</small><h2>星图导航</h2><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+Wh(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[e,t]of Kl.entries()){n+="<h3>"+t+"</h3>";for(const i of nn.filter(r=>r.section===e))n+='<button class="row" data-id="'+i.id+'"><i class="orb" style="--dot:'+Pc(i)+'"></i>'+i.name+"<span>"+ni(i.d)+"</span> ›</button>"}sr(n),ie("guidebook").onclick=Tm;for(const e of document.querySelectorAll(".row"))e.onclick=()=>qh(le[e.dataset.id])}function qh(n){sr('<button class="back">‹ 星图导航</button><small>'+n.kind+"</small><h2>"+n.name+"</h2><p>"+n.info+"</p>"+Wh(ta(n))+"<h3>距目标中心</h3>"+ni(n.d)+(Ns(n)?"<h3>参考半径</h3>"+ni(n.r):"")+'<button id="go" class="primary">'+Hh(Gh.map)+"飞往"+n.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=ha,ie("go").onclick=()=>jn(n),ie("look").onclick=()=>{ri(),Xh(),_i(),Ii=n,Mt.lookAt(n.delta),Mr=!0,ie("labels").classList.add("active")}}function m2(){if(!ki.startsWith("zh")){sr('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),ie("home").onclick=()=>jn(le.station);return}sr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手捏合拖动转向，左手捏合选取标注，金色箭头可直接飞往。翻掌或注视右下角徽记一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),ie("home").onclick=()=>jn(le.station)}let Sd;function Fs(n){ie("message").textContent=et(n),ie("message").hidden=!1,clearTimeout(Sd),Sd=setTimeout(()=>ie("message").hidden=!0,4e3)}let dt=-1,Yn=!1,Ui=0,on=0,Vr=0,yi=!1,ea=0;const Ka=Math.ceil(jt.length/5);try{const n=localStorage.getItem("starflight.route8");on=Number(n)||0,yi=n!=null&&!!jt[on]}catch{}(!Number.isInteger(on)||!jt[on])&&(on=0);function g2(n){on=n;try{localStorage.setItem("starflight.route8",String(n))}catch{}}function gi(n){_i(),dt=n-1,Dc()}function Tm(){sr("<small>STARFLIGHT   /   "+jt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(on+1)+" 站 · "+ss[on][0]+"</button>"+ss.map(([n],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+n+"<span>›</span></button>").join("")),ie("resumeTour").onclick=()=>gi(on);for(const n of document.querySelectorAll("[data-leg]"))n.onclick=()=>gi(+n.dataset.leg)}function Yh(){ie("tour").textContent=et(yi?"继续漫游 · "+(on+1):"自动漫游")}function bd(){return yi&&!gn.lengthSq()&&de.source==="controller"&&$n<ea&&!Re.route}function Am(){if(dt>=0){Zs();return}if(yi){gi(on);return}ut===le.station&&!Re.cabin&&!Re.route&&os("cabin")}Yh();function Rm(){ea=0,dt>=0&&(yi=!0,We&&(We.guided=0,We.rise=null)),Yh(),dt=-1,Yn=!1,Ui=0,ie("journey").hidden=!0,ie("tour").hidden=!1}function Zs(){Yn=!Yn,ie("pause").textContent=et(Yn?"继续":"暂停")}function jh(){We.guided=0,We.rise=0,We.earthrise(0)}function Dc(){if(dt+1===jt.length){ri(),yi=!1,on=0,ea=0,Yh(),Xt?.mode==="horizon"&&(Jh=$n+5);try{localStorage.removeItem("starflight.route8")}catch{}return}Yn&&Zs();const[n,e,t]=jt[++dt];g2(dt),yi=!1,ea=0;const i=le[n];ie("journey").hidden=!1,ie("tour").hidden=!0,ie("stage").textContent=dt+1+" / "+jt.length+"　"+ss[dt][0],ie("caption").textContent=ss[dt][1],ie("skip").textContent=et(dt===jt.length-1?"完成":"下一站"),ie("pause").textContent=et("暂停"),Ui=0,t==="rise"&&We?.site.id==="ce3"&&!Re.route?(ie("caption").textContent=e,jh(),Ui=jt[dt][3],ie("special").replaceChildren(),Js=""):dt===0&&ut===i&&i.d<.08&&!Re.route&&!Re.cabin?(ie("special").replaceChildren(),Js="",Ii=i,Ui=6,ie("caption").textContent=e):jn(i,t,!0)}ie("tour").onclick=()=>gi(yi?on:0);ie("prev").onclick=()=>gi(Math.max(0,dt-1));ie("legs").onclick=Tm;ie("pause").onclick=Zs;ie("leaveTour").onclick=ri;ie("skip").onclick=Dc;function ri(){ei?.finish(!0),Rm(),Re.route=null,Re.stopMotion(),ie("path").hidden=!0}const $a=n=>Math.atan2(Math.sin(n),Math.cos(n)),Tu=n=>Math.atan2(-n.x,-n.z),Au=n=>Math.atan2(n.y,Math.hypot(n.x,n.z));function v2(n){const e=n.end.clone().normalize().negate(),t=n.dock||!n.target.d?e:n.target.delta,i=de.active?de.roomYaw:0,r=de.active?$a(Tu(de.roomLook)-i):0,s=de.active?Au(de.roomLook):0,o=Mt.rotation.y+(de.active?de.turn:0),a=de.active?de.pitch:Mt.rotation.x,l=Tu(t),c=Au(t),u=Tu(e),f=Au(e),d=$a(u-o-r),h=f-s-a,x=$a(l-o-r-d*.5);n.turn={yaw:o,pitch:a,room:i,recenter:r,tilt:s,dy:d,dp:h,start:l,lift:c,bend:x,sweep:$a(u-l),rise:f-c},n.dock||(n.sight=t.clone().normalize()),n.duration=Math.max(n.duration,3.3+Math.abs(d)*1.37),de.active&&(Mt.rotation.y=o,de.turn=0)}function x2(n){const e=n.turn,t=Ee.smootherstep(n.p,0,.46),i=e.start+e.sweep*t,r=e.lift+e.rise*t;n.sight?.set(-Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r));const s=.38*t*(1-t),o=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let a=e.pitch+(e.dp+(n.target===le.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(n.landing){const l=Ee.smoothstep(n.p,.34,.64),c=Ee.smoothstep(n.p,.64,1);a+=l*Ee.lerp(-.26,n.landing.pitch,c)}Mt.rotation.set(de.active?0:a,o,0),de.active&&(de.roomYaw=e.room+e.recenter*t,de.pitch+=a-(e.lastPitch??e.pitch),e.lastPitch=a)}function jn(n,e=!1,t=!1){t||Rm(),n===le.voyager&&rm();const i=e?.custom?e:zi.find(u=>u.id===(e==="rise"?"ce3":e)),r=i&&We;Xh(!!r),_i(),js(),Ii=n,Tn?.cue("launch");const s=Re.cabin&&e!=="cabin",o=e==="cabin"&&(n.d>=.15||Re.stationLocal.z<.00902&&!Re.cabin),a=s||o?[n,e,t]:null;a&&(n=le.station,e=s?"undock":!1),Re.goto(n,e);const l=Re.route;l.next=a,l.guided=t,Re.stopMotion(),v2(l);const c=a?null:i;(c||e==="pale"||n===le.horizon)&&(ei=p2(c,e==="pale"?"pale":"horizon",r),l.duration=Math.max(c?8.4:5.8,l.duration),c&&(l.landing={pitch:e==="rise"?.08:c.custom?-.31:c.china?-.063:.045,start:r?.9:Math.min(.99,n.r/n.d),last:0,transfer:r?Oh(r.location,c).km:0})),ol.prepare(n,e,Re.route),c&&(n.obj.userData.focus=[.5+c.lon/360,.5+c.lat/180]),ie("path").hidden=t,ie("target").textContent=et("飞往 "+(c?.name||n.name)),ie("special").replaceChildren(),Js=""}function Zu(n){if(n.id==="tri"){const e=n.obj.userData;e.start=e.start==null?$n:null,e.start!=null&&(Tn?.cue("unfold"),de.pulse(.35,140)),Fs(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(n.id==="voyager"){if(de.active){jn(n,!0);return}sr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),ie("zoom").onclick=()=>jn(n,!0),ie("ping").onclick=()=>Pm(ie("answer"))}}let Cm="";function Pm(n){const e=i=>{Cm=i,n?n.textContent=et(i):Fs(i)};e("上行信号已发送 · 等待模拟回波…");const t=ni(le.voyager.d);le.voyager.obj?.userData.ping?.($n),de.pulse(.22,35),Tn?.cue("ping"),setTimeout(()=>{e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),de.pulse(.18,28)},1450)}let Ju="",Js="";function Lm(){const n=ut,e=We?.site;if(Re.route?.landing&&Re.route.p>=.65?(ie("region").textContent=et(le.moon.name),ie("place").textContent=et(ei.site.name),ie("meta").textContent=et("高度 "+Re.route.landing.altitude.toFixed(1)+" m")):e?(ie("region").textContent=et(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),ie("place").textContent=et(e.name),ie("meta").textContent=et(e.coords+" · 高度 "+We.altitude.toFixed(1)+" m"+(nc?" · "+Ju:""))):(ie("region").textContent=et(Kl[n.section]+"  /  "+n.kind),ie("place").textContent=et(Re.cabin?"天和核心舱":n.name),ie("meta").textContent=et((n.id==="station"?"轨道高度 "+ni(le.earth.d-le.earth.r):Ns(n)?"距表面 "+ni(Math.max(0,n.d-n.r)):"距中心 "+ni(n.d))+(nc?" · "+Ju:""))),!Re.route){const i=dt<0&&!Re.speed?e?.id||(Re.cabin?"home":n.id):"";if(Js!==i){if(Js=i,ie("special").replaceChildren(),i)for(const r of ta(n)){const s=document.createElement("button");s.textContent=et(e&&r==="landing"?"月面路标":mi[r][0]),s.onclick=()=>os(r),ie("special").append(s)}if(i==="voyager"||i==="tri"){const r=document.createElement("button");if(r.textContent=et(i==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>Zu(n),ie("special").append(r),i==="tri"){const s=document.createElement("button");s.textContent=et("从轨道看"),s.onclick=()=>os("outside"),ie("special").append(s)}}}}}let en="main",Zh=0,Ku=!1,Ci=null,Ru=0,Hr=0;const Ai=n=>()=>{en=n},Ed=n=>()=>{Zh=nn.indexOf(n),en="info"},Qt=n=>()=>{Ku=!0,n()},ln=n=>n==="landing"?["月面着陆",Ai("landing")]:[mi[n][0],Qt(()=>os(n))],ta=n=>({station:[Re.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:We?["landing","reset","orbit",...We.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[n.id]||[];let No=!1,Jt=-1,Ki=0,Jh=0;function wd(n){No=!1,n?dt<0?gi(0):Yn&&Zs():(ri(),Jt=0,Ki=0)}const Dm=.24;function _2(n){if(Jt<0||Jt>=2||de.menu)return;Ki=de.thrust>0&&(de.source!=="controller"||!de.stickFlight)&&(!Jt||de.grip)?Ki+n:Math.max(0,Ki-n),Ki>=Dm&&(Jt++,Ki=0,Tn?.cue("arrive"))}const Kh="这里可以循环飞行。要离开，请从星图选择目的地。";function Im(){if(Jt<0)return Xt?.mode==="horizon"&&$n<Jh?{title:ut.name,hint:Kh}:null;const e=de.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(Jt+1)+" / 3",hint:e[Jt],progress:Jt<2?Ki/Dm:null}}function y2(){const n=nn[Zh],e=h=>Array.from({length:9},(x,M)=>h[M]||["",()=>{}]),t=["主菜单",Ai("main")],i=["星图导航",Ai("groups")],r=["操作帮助",Ai("help")],s=["飞行设置",Ai("settings")],o=We?ln("orbit"):["本站介绍",Ed(ut)],a=ut.id==="tri"?[["展开 / 收回",Qt(()=>Zu(ut))],ln("outside")]:ut.id==="voyager"?[["近看唱片",Qt(()=>Zu(ut))],["模拟通信",()=>Pm()],ln("pale")]:ta(ut).map(ln),l=de.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达":"右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航",u=(h,x,M,g=!1)=>{const p=g?n:We?.site||ut;return{title:h,hint:x,actions:e(M),article:g,object:p,color:Pc(p.coords?le.moon:p),range:p.coords||ni(p.d)}};if(No)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",Qt(()=>wd(!0))],["自由活动",Qt(()=>wd(!1))]])};if(en==="practice"||en==="graduated"){const h=en==="graduated",x=()=>{Jt=-1,Ki=0};return u(h?"教学完成":"飞行教学",h?"从星图选择目的地，点「飞往目标」即可出发。":Im().hint,[[h?"开始探索":"继续练习",Qt(()=>{h&&x()})],h?["星图导航",()=>{x(),en="groups"}]:["跳过教学",Qt(x)],["重新练习",Qt(()=>{Jt=0,Ki=0})]])}const f=["自动漫游",()=>{Vr=Math.floor(on/5),en="journey"}],d=yi?["继续漫游 · "+(on+1),Qt(()=>gi(on))]:f;if(en==="journey"){const h=Vr*5,M=ss.slice(h,h+5).map(([g],p)=>[h+p+1+" · "+g,Qt(()=>gi(h+p))]);for(;M.length<5;)M.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(Vr+1)+" / "+Ka,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[yi||on?"继续第 "+(on+1)+" 站":"从天宫出发",Qt(()=>gi(on))],...M,["上一页",()=>Vr=(Vr+Ka-1)%Ka],t,["下一页",()=>Vr=(Vr+1)%Ka]])}if(en==="chart"){const h=f2();return{...u("自由选址  /  "+Di.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Di=wc(90-de.mapY*180,de.mapX*360-180)}],null,null,null,null,null,["在此着陆",Qt(()=>Uo(Di))],["随机选址",wm],["月面路标",Ai("landing")]]),chart:h}}if(en==="landing")return u(We?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...zi.map(h=>[h.name+(We?`
`+Oh(We.location,h).text:""),Qt(()=>Uo(h))]),["自由选址",Ai("chart")]]);if(en==="groups")return u("星图导航   /   "+nn.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...Kl.map((h,x)=>[h,()=>{Ru=x,Hr=0,en="catalog"}]),ln("system"),ln("galaxy"),ln("core"),t]);if(en==="catalog"){const h=nn.filter(x=>x.section===Ru);return u(Kl[Ru]+"  /  "+(1+Hr/6)+" · "+Math.ceil(h.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(h.slice(Hr,Hr+6).map(x=>[x.name,Ed(x)])).slice(0,6),i,h.length>6?[Hr?"上一页":"下一页",()=>{Hr=Hr?0:6}]:r,t])}return en==="info"?u(n.name+"  /  "+n.kind+"  ·  "+ni(n.d),n.info,[["飞往目标",Qt(()=>jn(n))],i,t,...n===ut?a:ta(n).map(ln)],!0):en==="settings"?{...u("自转与公转   "+(vn.rate?"":"暂停 · ")+On.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>On.nudge(-1)],["滑杆",()=>On.set(de.fraction)],["+",()=>On.nudge(1)],[vn.rate?"暂停运转":"继续运转",()=>On.pause()],["恢复 1×",()=>On.set(.5)],t,["推力 ÷ 10",()=>Kr(Number(ie("power").value)-1)],["背包 ×"+Number(Re.throttle.toPrecision(2))+`
重置为 1×`,()=>Kr(0)],["推力 × 10",()=>Kr(Number(ie("power").value)+1)]]),slider:On.fraction}:en==="help"?u("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[i,f,s,[Mt.userData.hideBody?"显示身体":"隐藏身体",()=>Mt.userData.hideBody=!Mt.userData.hideBody],[Mr?"关闭标注":"开启标注",bm],t,[Zr?"关闭声音":"开启声音",Em],ln("rings"),ln("lab")]):Xt?.mode==="horizon"?u(ut.name,Kh,[i,f,s,o,r,dt>=0?[Yn?"继续":"暂停",Qt(Zs)]:[Mt.userData.hideBody?"显示身体":"隐藏身体",()=>Mt.userData.hideBody=!Mt.userData.hideBody]]):en==="leave"&&dt>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Ai("main")],null,null,null,null,null,["自由飞行",Qt(ri)]]):dt>=0?u("自动漫游  "+(dt+1)+" / "+jt.length,jt[dt][1],[[Yn?"继续":"暂停",Qt(Zs)],[dt===jt.length-1?"完成":"下一站",Qt(Dc)],["自由飞行",l?Qt(ri):Ai("leave")],["行程目录",f[1]],["重游本站",Qt(()=>gi(dt))],s,i,o,r]):We?u("月面漫游  /  "+We.site.kind+" · "+(We.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[i,["月面路标",Ai("landing")],ln("orbit"),ln("reset"),r,s,d,f,We.site.id==="ce3"?ln("rise"):ln("system")]):u("星图导航  /  "+(Re.cabin?"天和核心舱":ut.name),ut.id==="voyager"&&Cm||c,[i,o,r,a[0]||ln("system"),a[1]||ln("galaxy"),ut.id==="milky"?ln("arm"):ut.id==="moon"?ln("earthMoon"):ln("landing"),Re.route?["停止航行",Qt(ri)]:d,s,[Mt.userData.hideBody?"显示身体":"隐藏身体",()=>Mt.userData.hideBody=!Mt.userData.hideBody]])}const al=Ky(),de=c2(X_,Bi,Un,Mt,{aimLimit:Math.abs(dm),entryParent:document.querySelector("header"),practising:()=>Jt===0||Jt===1,title:"星海漫游",atlas:!0,gloves:al,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",ha],["速度",()=>{}],["互动",()=>{}]],choosing:()=>No,guided:()=>Jt===2||dt>=0&&Xt?.mode!=="horizon",page:y2,feedback:()=>Tn?.cue("click"),menuOpen:()=>{en=Jt===2?"graduated":Jt>=0?"practice":"main",Jt===2&&(Jt=-1)},dismiss:()=>{const n=Ku;return Ku=!1,n},enter:()=>{Lc(),_i(),js(),No=!0,en="main",ie("hud").hidden=!0},leave:()=>{No=!1,Jt=-1,ie("hud").hidden=!1,Rc()},release:js,resolution:.81}),Um=[];for(let n=-12;n<=12;n++){const e=document.createElement("i");n%3===0&&(e.className="major"),ie("ticks").append(e),Um.push(e)}for(const n of nn){const e=document.createElement("button");e.style.setProperty("--dot",Pc(n)),e.innerHTML="<i></i>"+et(n.name)+"<small></small>",e.onclick=()=>qh(n),e.hidden=!0,n.tag=e,ie("markers").append(e)}function M2(n){const e=rn(512,104,i=>{i.fillStyle="#05121ecc",i.beginPath(),i.roundRect(0,0,512,104,32),i.fill(),i.fillStyle=Pc(n),i.beginPath(),i.arc(47,52,12,0,Math.PI*2),i.fill(),i.fillStyle="white",i.font="600 57px system-ui",i.textBaseline="middle",i.fillText(et(n.name),84,52,411)}),t=new St(new un(1,1),new Lt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,Un.add(t),n.sprite=t}const S2=$y(Un,Mt,os);let ic;const Mo=J(),Hn=J(),Gr=[],Td=new Fn;function Ad(){const n=Ci;Gr.length=0,Ci=null;let e=1/0,t=1/0;for(const s of nn)s.wasShown=s.show,s.show=!1;const i=de.active&&de.source==="controller";if(!Xt&&!We&&i&&de.trackingLabel&&!Re.cabin){for(const s of nn){if(!s.obj?.visible||s.id==="milky"&&le.sun.d<Ht*18e3)continue;Hn.subVectors(s.obj.position,de.rayOrigin);const o=s.obj.scale.x*(s.id==="station"||s.id==="voyager"?s.r*1e3:1),a=Hn.dot(de.rayDirection),l=Hn.lengthSq()-a*a;if(a<=0||l>o*o)continue;const c=a-Math.sqrt(o*o-l),u=c*s.d/s.obj.position.length();c>0&&u<t&&(Ci=s,e=c,t=u)}Ci&&(e=Math.min(3,e))}if(dt<0&&!Xt&&!We&&!i&&Mr&&!Re.cabin&&!Re.speed&&!Re.route&&le.voyager.d>.0025){const s=le.sun.d>Ht*14e3,o=s?[Ii,ut,le.hole,...nn]:[Ii,ut,le.moon,le.sun,le.earth,...nn];Td.copy(Mt.quaternion).invert();for(const a of o)if(!(!a||a.show||!a.d||Gr.length>=3)&&!(s&&a.id==="sun")&&!(a===ut&&a.d/a.r<1.45)&&!(ut===le.station&&a!==ut&&a.r/a.d<.04)&&!((ut.id==="tri"||ut.id==="voyager")&&a!==ut)&&!(a===ut&&ut.id==="tri")&&!(Math.abs(le.sun.delta.y)>14e5&&le.sun.d<8e7&&a!==le.sun)&&!(a!==ut&&a!==Ii&&(s&&a.section<4&&a.id!=="sun"||a.id==="milky"&&a.d<a.r*.7||a.d>Ht*1e3&&ut.section<4&&!s||a.section===3&&a.id!=="voyager"&&le.sun.d<rl*60||a.section===2&&a.kind==="卫星"&&a.d>rl*.3||a.d>rl*6&&a.r/a.d<1e-6&&ut.section<3&&a.id!=="voyager"||a.id==="station"&&a.d>1e4))&&(Hn.copy(a.delta).normalize(),!nn.some(l=>l!==a&&Ns(l)&&l.obj?.visible&&l.d<a.d&&l.delta.dot(Hn)>l.d*Math.sqrt(Math.max(0,1-(l.angularRadius??l.r/l.d)**2)))))if(de.active){if(a!==Ii&&a!==ut&&Hn.dot(de.rayDirection)<.98||(a===ut&&(Hn.y+=.37),Hn.normalize(),de.menu||Hn.dot(de.look)<(a.wasShown?.28:.37))||Gr.some(u=>u.dot(Hn)>(a.wasShown?.976:.97)))continue;a.sprite||M2(a);const l=a.sprite;l.position.copy(Hn).multiplyScalar(3).add(de.head),l.lookAt(de.head);const c=Yu(l,de.rayOrigin,de.rayDirection,a===n?.009:0);de.trackingLabel&&c<e&&(Ci=a,e=c),a.show=!0,Gr.push(Hn.clone())}else{if(Mo.copy(Hn).applyQuaternion(Td),Mo.z>=0)continue;Mo.applyMatrix4(Mt.projectionMatrix);let l=innerWidth*(.5+Mo.x*.5)+21,c=innerHeight*(.5-Mo.y*.5)-48;(a===ut||a.d<a.r*5)&&(l+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*a.r/a.d*.45));const u=innerWidth<690?113:184;if(l<26||c<88||l>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(l=Math.min(l,innerWidth-u),Gr.some(h=>Math.abs(h.x-l)<202&&Math.abs(h.y-c)<55))||Gr.length>=(innerWidth<690?3:6))continue;Gr.push({x:l,y:c}),a.show=!0,a.tag.style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)";const f=a.tag.lastChild,d=et(ni(a.d));f.textContent!==d&&(f.textContent=d)}}Ci&&de.placeCursor(e);const r=Mr&&dt<0&&!Xt&&!We&&!Re.cabin&&!Re.speed&&!Re.route&&!de.menu&&Jt<0;ic=S2(r?ut:null,de),ic&&(Ci=null);for(const s of nn)s.sprite&&(s.sprite.visible=de.active&&s.show,s.sprite.material.color.setHex(s===Ci?8781789:16777215)),de.active||(s.tag.hidden=!s.show)}let Rd=0,Cd=0,Pd=0,Cu=0,Qa=0,Pu=0;const gn=J(),b2=J(1,0,0);function Nm(){const n=Re.speed;ie("speed").textContent=et(um(Yn?0:n));const e=Ii||ut,{angle:t,behind:i,aligned:r}=hm(Re.route?.sight||e.delta,Mt.quaternion),s=ie("pointer");s.hidden=!!ei||!!Xt||!!We||r||!Mr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=et(e.name+(i?" · 身后":""))),ie("state").textContent=et(We?.descent?"着陆中":Yn?"暂停":!Re.route&&!n&&ut.id==="voyager"?"跟飞":fm(Re));const o=(-Mt.rotation.y*180/Math.PI%360+360)%360;if(ie("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",Um.forEach((l,c)=>l.style.left=50+(c-12-o%15/5)*5+"%"),Re.route&&(document.querySelector("progress").value=Re.route.p),dt>=0){const l=jt[dt][3]||7,c=!Re.route&&Ui>0?Math.max(0,Math.min(100,(1-Ui/l)*100)):0;ie("dwellBar").style.setProperty("--dwell",c.toFixed(1)+"%"),ie("prev").disabled=dt<=0}const a=!de.active&&(!!_r||Re.speed>0||!!gn.lengthSq())&&dt<0&&!Re.route;ie("aim").classList.toggle("idle",!a),Lm()}function Fm(n,e){if(de.active&&!de.begin(n,e))return;const t=Math.min(.05,Math.max(0,(n-Rd)/1e3));if(Rd=n,$n+=t,Qa++,n-Cu>=1200){const u=Qa*1e3/(n-Cu);Ju=Math.round(u)+" FPS",!de.active&&u<49&&Qa>10&&sl>.8&&!document.hidden?++Pu>=2&&(sl=Math.max(.8,sl*.85),Rc(),Pu=0):Pu=0,Cu=n,Qa=0}if(de.active)de.stickFlight?gn.set(de.steer,0,-de.thrust).applyQuaternion(de.suitRotation):gn.copy(de.rayDirection).multiplyScalar(de.thrust),Ad(),dt>=0&&Xt?.mode!=="horizon"&&de.source!=="controller"&&gn.setScalar(0),_2(t),Jt>=0?(de.pressed&&de.source==="controller"&&de.openMenu(),Jt===2||de.menu?gn.setScalar(0):gn.multiplyScalar(.16)):de.quick&&(dt>=0||!yi||bd())?(Am(),gn.setScalar(0)):de.pressed&&ic?(gn.setScalar(0),os(ic)):de.pressed&&(Ci||de.source==="controller")&&(Zh=nn.indexOf(Ci||ut),gn.setScalar(0),de.openMenu(),en=We?"main":"info");else{const u=f=>Number(Pi.has("Key"+f));gn.set(u("D")-u("A"),0,u("S")-u("W")-Number(Cc)).applyQuaternion(Mt.quaternion),gn.y+=u("E")-u("Q")}wu&&(gn.lengthSq()?gn.setScalar(0):wu=!1);const i=Xt?.mode==="horizon";if(gn.lengthSq()&&!i){if(Re.route||dt>=0){const u=dt>=0&&de.active&&de.source==="controller";ri(),u&&(ea=$n+6)}Xt&&Xh()}const r=!de.menu&&!Yn&&ie("panel").hidden&&(de.active||!document.hidden),s=de.active?de.menu&&en==="settings":!ie("panel").hidden&&!!ie("orbitRate");if(!We&&!Xt&&(r||s&&!Yn&&!Re.route)&&Re.tick(t),r&&dt>=0&&!Re.route&&(Ui-=t)<=0&&Dc(),Re.route&&r){const u=Re.route,f=u.detail,d=Re.cruise(t);if(u.landing?.transfer&&(Re.speed=u.landing.transfer*6*u.p*(1-u.p)/u.duration),x2(u),ei?.approach(u.p),d&&u.next){jn(...u.next),de.active&&de.draw();return}if(d){Tn?.cue("arrive"),ut=d,Ii=d,dt>=0&&(ie("caption").textContent=jt[dt][1],Ui=jt[dt][3],d===le.tri&&(d.obj.userData.start=$n,Tn?.cue("unfold"),de.pulse(.35,140))),ie("path").hidden=!0,(f==="pale"||d===le.horizon)&&(Xt=ei.finish(!1),ie("aim").hidden=!0,Ar.visible=!1,Un.background=new tt(66317));const h=f?.custom?f:zi.find(x=>x.id===(f==="rise"?"ce3":f));h&&(We=ei.finish(!1),Ar.visible=!1,Un.background=new tt(66054),f==="rise"&&(We.descent=0,We.eye.set(2.86,1.64,8.65),jh()),!de.active&&dt<0&&Fs(h.custom?"自由着陆 · 选择月面路标前往历史任务现场":h.kind+" · "+h.year+" 年任务现场"))}}else if(We){const u=We.descent;r&&dt>=0&&We.rise==null&&(We.guided=(We.guided||0)+t),r&&We.rise!=null&&We.earthrise(We.rise+=t),r&&We.update(t,gn,Re.throttle*(de.grip||Pi.has("ShiftLeft")||Pi.has("ShiftRight")?4:1),de.active),u&&!We.descent&&We.altitude<1.7?(Tn?.cue("touchdown"),de.pulse(.45,85)):We.stepped&&(Tn?.cue("step"),de.pulse(.16,22)),Re.speed=We.speed}else if(i){const u=de.grip||Pi.has("ShiftLeft")||Pi.has("ShiftRight");Re.speed=r?Xt.fly(gn,t,Re.throttle*(u?4:1)):0}else r&&Re.move(gn,t,de.grip||Pi.has("ShiftLeft")||Pi.has("ShiftRight"))==="board"&&(wu=!0,jn(le.station,"cabin"));if(Xt){const u=Xt.update(r?t:0);if(Xt.mode==="horizon"&&u!==ju){ju=u;const f=u<0?jt.at(-1)[1]:Ld(jt.length+u,iy[u]);dt>=0?ie("caption").textContent=f:u<0&&!Xt.helpShown?(Xt.helpShown=!0,Jh=$n+5,de.active||Fs(Kh)):u>=0&&!de.active&&Fs(f)}}!We&&!Xt&&!Re.route&&Re.speed>0&&ut.d>ut.r*5&&ut!==Re.nearest&&(ut=Re.nearest);const o=Number(r&&Re.speed>0),a=!r||Re.route?.dock?0:Re.route?Math.sin(Re.route.p*Math.PI)**2*(ei?1-Ee.smoothstep(Re.route.p,.32,.67):1):o*(.26+.74*Math.min(1,Math.log1p(Re.speed/Jo)*.25));if(Tn?.update(a,Ee.smoothstep(le.hole.r/le.hole.d,.012,.22)),al.group.visible=!Mt.userData.hideBody&&!de.menu,Mt.userData.cabin=Re.cabin,!We&&!Xt){ol.update($n,de,al.group,t,o,a,Re.heading,Re.speed,Re.route);for(const u of nn)ol.draw(u,$n);if(ei?.site){const{p:u,landing:f}=Re.route,d=le.moon.obj,h=Ee.lerp(f.start,.992,Ee.smootherstep(u,0,.72)),x=Ee.smootherstep(u,.27,.65)+(f.transfer?1-Ee.smootherstep(u,.21,.44):0);d.position.setLength(2700).applyAxisAngle(b2,-(Math.asin(h)+.08)*x),d.scale.setScalar(2700*h)}ei&&Re.route?.detail==="pale"&&(le.voyager.obj.position.y-=10*Ee.smoothstep(Re.route.p,.12,.74))}else ol.pose(de,al.group,o,t);!de.active&&n-Cd>45&&(Ad(),Cd=n),!de.active&&n-Pd>90&&(Nm(),Pd=n);const l=bd()?"按下摇杆继续 · "+ss[on][0]:"",c=dt>=0&&!Re.route&&Ui>0?Math.max(0,Math.min(1,1-Ui/(jt[dt][3]||7))):null;u2($n,de,Re,Ii||ut,dt,Yn,ie("caption").textContent,l,Im(),c),de.active?de.draw():Bi.render(Un,Mt)}Nm();Fm(performance.now());ie("startup").hidden=!0;ie("hud").hidden=!1;Bi.setAnimationLoop(Fm);
