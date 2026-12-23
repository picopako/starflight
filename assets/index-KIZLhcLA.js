(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Xd={万:"萬",畅:"暢",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},hc=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function u0(n){for(const e of n){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(hc.includes(t))return t}return"en"}function h0(){let n;try{n=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return u0([new URLSearchParams(globalThis.location?.search).get("lang"),n,...e].filter(Boolean))}const ci=h0(),pl=hc.indexOf(ci)-2,rs=new Map;function fc(n){for(const e of n.trim().split(`
`)){const[t,...i]=e.split("|");if(i.length!==6)throw Error("Translation columns: "+t);rs.set(t,i[pl]||i[0])}}fc(`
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
`);fc(`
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
`);const f0=`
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
`).map(n=>n.split("|"));function qd(n,e){return pl<0?ze(e):f0[n][pl]}fc(`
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
`);for(const[n,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))rs.set(n,rs.get(e));fc(`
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
`);const d0={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[n,e]of Object.entries(d0))rs.set(n,e);const bf=Object.fromEntries(`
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
`).map(n=>{const[e,...t]=n.split("|");return[e,t[pl]]})),p0=new RegExp([...rs.keys()].sort((n,e)=>e.length-n.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function ze(n){return!n||ci==="zh-CN"||!/[一-鿿]/u.test(n)?n:ci==="zh-TW"?n.replace(/[一-鿿]/gu,e=>Xd[e]||e):rs.get(n)??n.replace(p0,e=>rs.get(e))}function dc(n){if(ci==="zh-CN")return;const e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=ze(t.nodeValue)}for(const t of["aria-label","alt"])for(const i of n.querySelectorAll("["+t+"]"))i.setAttribute(t,ze(i.getAttribute(t)))}const pc="180",jd=0,Gu=1,Yd=2,fh=1,Zd=2,Li=3,or=0,Yt=1,Qt=2,Oi=0,ns=1,lr=2,Wu=3,Xu=4,dh=5,Er=100,Jd=101,Kd=102,$d=103,Qd=104,ep=200,ph=201,tp=202,np=203,ml=204,ka=205,ip=206,rp=207,sp=208,ap=209,op=210,lp=211,cp=212,up=213,hp=214,gl=0,Ba=1,vl=2,Lr=3,xl=4,_l=5,yl=6,Ml=7,mh=0,fp=1,dp=2,rr=0,pp=1,mp=2,gp=3,vp=4,xp=5,_p=6,yp=7,gh=300,ss=301,as=302,Sl=303,bl=304,ro=306,cr=1e3,Tr=1001,Va=1002,Bn=1003,Mp=1004,wa=1005,Un=1006,sl=1007,ir=1008,yi=1009,vh=1010,xh=1011,Xs=1012,mc=1013,Dr=1014,gi=1015,ps=1016,gc=1017,vc=1018,qs=1020,_h=35902,yh=35899,Mh=1021,Sh=1022,Yn=1023,js=1026,Ys=1027,so=1028,xc=1029,bh=1030,_c=1031,yc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Ll=37808,Dl=37809,Il=37810,Ul=37811,Nl=37812,Fl=37813,zl=37814,Ol=37815,kl=37816,Bl=37817,Vl=37818,Hl=37819,Gl=37820,Wl=37821,Xl=36492,ql=36494,jl=36495,Yl=36283,Zl=36284,Jl=36285,Kl=36286,Sp=3200,bp=3201,wh=0,wp=1,er="",Tn="srgb",os="srgb-linear",Ha="linear",Ut="srgb",Jr=7680,qu=519,Ep=512,Tp=513,Ap=514,Eh=515,Rp=516,Cp=517,Pp=518,Lp=519,$l=35044,Ir=35048,ju="300 es",vi=2e3,Ga=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wf=1234567;const La=Math.PI/180,Wa=180/Math.PI;function ki(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function Th(n,e){return(n%e+e)%e}function m0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function g0(n,e,t){return n!==e?(t-n)/(e-n):0}function Da(n,e,t){return(1-t)*n+t*e}function v0(n,e,t,i){return Da(n,e,1-Math.exp(-t*i))}function x0(n,e=1){return e-Math.abs(Th(n,e*2)-e)}function _0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function M0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function S0(n,e){return n+Math.random()*(e-n)}function b0(n){return n*(.5-Math.random())}function w0(n){n!==void 0&&(wf=n);let e=wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(n){return n*La}function T0(n){return n*Wa}function A0(n){return(n&n-1)===0&&n!==0}function R0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function C0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function P0(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),m=a((e-i)/2),f=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*m,o*c);break;case"YZY":n.set(l*m,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*m,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Se={DEG2RAD:La,RAD2DEG:Wa,generateUUID:ki,clamp:yt,euclideanModulo:Th,mapLinear:m0,inverseLerp:g0,lerp:Da,damp:v0,pingpong:x0,smoothstep:_0,smootherstep:y0,randInt:M0,randFloat:S0,randFloatSpread:b0,seededRandom:w0,degToRad:E0,radToDeg:T0,isPowerOfTwo:A0,ceilPowerOfTwo:R0,floorPowerOfTwo:C0,setQuaternionFromProperEuler:P0,normalize:Nt,denormalize:mi};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const m=s[a+0],f=s[a+1],_=s[a+2],S=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=m,e[t+1]=f,e[t+2]=_,e[t+3]=S;return}if(h!==S||l!==m||c!==f||u!==_){let d=1-o;const p=l*m+c*f+u*_+h*S,x=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const M=Math.sqrt(g),w=Math.atan2(M,p*x);d=Math.sin(d*w)/M,o=Math.sin(o*w)/M}const v=o*x;if(l=l*d+m*v,c=c*d+f*v,u=u*d+_*v,h=h*d+S*v,d===1-o){const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],m=s[a+1],f=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*f-c*m,e[t+1]=l*_+u*m+c*h-o*f,e[t+2]=c*_+u*f+o*m-l*h,e[t+3]=u*_-o*h-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),m=l(i/2),f=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=m*u*h+c*f*_,this._y=c*f*h-m*u*_,this._z=c*u*_+m*f*h,this._w=c*u*h-m*f*_;break;case"YXZ":this._x=m*u*h+c*f*_,this._y=c*f*h-m*u*_,this._z=c*u*_-m*f*h,this._w=c*u*h+m*f*_;break;case"ZXY":this._x=m*u*h-c*f*_,this._y=c*f*h+m*u*_,this._z=c*u*_+m*f*h,this._w=c*u*h-m*f*_;break;case"ZYX":this._x=m*u*h-c*f*_,this._y=c*f*h+m*u*_,this._z=c*u*_-m*f*h,this._w=c*u*h+m*f*_;break;case"YZX":this._x=m*u*h+c*f*_,this._y=c*f*h+m*u*_,this._z=c*u*_-m*f*h,this._w=c*u*h-m*f*_;break;case"XZY":this._x=m*u*h-c*f*_,this._y=c*f*h-m*u*_,this._z=c*u*_+m*f*h,this._w=c*u*h+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+o+h;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=a*h+this._w*m,this._x=i*h+this._x*m,this._y=r*h+this._y*m,this._z=s*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ef.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yc=new F,Ef=new Fn;class vt{constructor(e,t,i,r,s,a,o,l,c){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],f=i[5],_=i[8],S=r[0],d=r[3],p=r[6],x=r[1],g=r[4],v=r[7],M=r[2],w=r[5],E=r[8];return s[0]=a*S+o*x+l*M,s[3]=a*d+o*g+l*w,s[6]=a*p+o*v+l*E,s[1]=c*S+u*x+h*M,s[4]=c*d+u*g+h*w,s[7]=c*p+u*v+h*E,s[2]=m*S+f*x+_*M,s[5]=m*d+f*g+_*w,s[8]=m*p+f*v+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,m=o*l-u*s,f=c*s-a*l,_=t*h+i*m+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=h*S,e[1]=(r*c-u*i)*S,e[2]=(o*i-r*a)*S,e[3]=m*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=f*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zc=new vt;function Dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ip(){const n=Xa("canvas");return n.style.display="block",n}const Tf={};function qa(n){n in Tf||(Tf[n]=!0,console.warn(n))}function L0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Af=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){const n={enabled:!0,workingColorSpace:os,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ut&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(r.r=Vs(r.r),r.g=Vs(r.g),r.b=Vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?Ha:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return qa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return qa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[os]:{primaries:e,whitePoint:i,transfer:Ha,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}const Et=D0();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ys;class Up{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=Xa("canvas")),ys.width=e.width,ys.height=e.height;const r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=sr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let I0=0;class Mc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jc(r[a].image)):s.push(Jc(r[a]))}else s=Jc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Up.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U0=0;const Kc=new F;class hn extends ms{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=Tr,r=Tr,s=Un,a=ir,o=Yn,l=yi,c=hn.DEFAULT_ANISOTROPY,u=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ki(),this.name="",this.source=new Mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=gh;hn.DEFAULT_ANISOTROPY=1;class jt{constructor(e=0,t=0,i=0,r=1){jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],f=l[5],_=l[9],S=l[2],d=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-S)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+S)<.1&&Math.abs(_+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,v=(f+1)/2,M=(p+1)/2,w=(u+m)/4,E=(h+S)/4,C=(_+d)/4;return g>v&&g>M?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=w/i,s=E/i):v>M?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=E/s,r=C/s),this.set(i,r,s,t),this}let x=Math.sqrt((d-_)*(d-_)+(h-S)*(h-S)+(m-u)*(m-u));return Math.abs(x)<.001&&(x=1),this.x=(d-_)/x,this.y=(h-S)/x,this.z=(m-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Np extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new hn(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Mc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ur extends Np{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ah extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fp extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(s,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),wo.subVectors(this.max,ua),Ms.subVectors(e.a,ua),Ss.subVectors(e.b,ua),bs.subVectors(e.c,ua),xr.subVectors(Ss,Ms),_r.subVectors(bs,Ss),Vr.subVectors(Ms,bs);let t=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-Vr.z,Vr.y,xr.z,0,-xr.x,_r.z,0,-_r.x,Vr.z,0,-Vr.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-Vr.y,Vr.x,0];return!$c(t,Ms,Ss,bs,wo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Ms,Ss,bs,wo))?!1:(Eo.crossVectors(xr,_r),t=[Eo.x,Eo.y,Eo.z],$c(t,Ms,Ss,bs,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yi=[new F,new F,new F,new F,new F,new F,new F,new F],ui=new F,bo=new Fr,Ms=new F,Ss=new F,bs=new F,xr=new F,_r=new F,Vr=new F,ua=new F,wo=new F,Eo=new F,Hr=new F;function $c(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Hr.fromArray(n,s);const o=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=e.dot(Hr),c=t.dot(Hr),u=i.dot(Hr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const N0=new Fr,ha=new F,Qc=new F;class zr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):N0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);const t=ha.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Qc)),this.expandByPoint(ha.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Zi=new F,eu=new F,To=new F,yr=new F,tu=new F,Ao=new F,nu=new F;class Sc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){eu.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(eu);const s=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=yr.dot(this.direction),l=-yr.dot(To),c=yr.lengthSq(),u=Math.abs(1-a*a);let h,m,f,_;if(u>0)if(h=a*l-o,m=a*o-l,_=s*u,h>=0)if(m>=-_)if(m<=_){const S=1/u;h*=S,m*=S,f=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m=-s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m<=-_?(h=Math.max(0,-(-a*s+o)),m=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c):m<=_?(h=0,m=Math.min(Math.max(-s,-l),s),f=m*(m+2*l)+c):(h=Math.max(0,-(a*s+o)),m=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c);else m=a>0?-s:s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(eu).addScaledVector(To,m),f}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){tu.subVectors(t,e),Ao.subVectors(i,e),nu.crossVectors(tu,Ao);let a=this.direction.dot(nu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yr.subVectors(this.origin,e);const l=o*this.direction.dot(Ao.crossVectors(yr,Ao));if(l<0)return null;const c=o*this.direction.dot(tu.cross(yr));if(c<0||l+c>a)return null;const u=-o*yr.dot(nu);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,r,s,a,o,l,c,u,h,m,f,_,S,d){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,m,f,_,S,d)}set(e,t,i,r,s,a,o,l,c,u,h,m,f,_,S,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=m,p[3]=f,p[7]=_,p[11]=S,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const m=a*u,f=a*h,_=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=m-S*c,t[9]=-o*l,t[2]=S-m*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){const m=l*u,f=l*h,_=c*u,S=c*h;t[0]=m+S*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=S+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*u,f=l*h,_=c*u,S=c*h;t[0]=m-S*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=S-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*u,f=a*h,_=o*u,S=o*h;t[0]=l*u,t[4]=_*c-f,t[8]=m*c+S,t[1]=l*h,t[5]=S*c+m,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=S-m*h,t[8]=_*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+_,t[10]=m-S*h}else if(e.order==="XZY"){const m=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+S,t[5]=a*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*u,t[10]=S*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,z0)}lookAt(e,t,i){const r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Mr.crossVectors(i,Hn),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Mr.crossVectors(i,Hn)),Mr.normalize(),Ro.crossVectors(Hn,Mr),r[0]=Mr.x,r[4]=Ro.x,r[8]=Hn.x,r[1]=Mr.y,r[5]=Ro.y,r[9]=Hn.y,r[2]=Mr.z,r[6]=Ro.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],f=i[13],_=i[2],S=i[6],d=i[10],p=i[14],x=i[3],g=i[7],v=i[11],M=i[15],w=r[0],E=r[4],C=r[8],y=r[12],b=r[1],T=r[5],R=r[9],D=r[13],O=r[2],L=r[6],N=r[10],j=r[14],k=r[3],$=r[7],ae=r[11],X=r[15];return s[0]=a*w+o*b+l*O+c*k,s[4]=a*E+o*T+l*L+c*$,s[8]=a*C+o*R+l*N+c*ae,s[12]=a*y+o*D+l*j+c*X,s[1]=u*w+h*b+m*O+f*k,s[5]=u*E+h*T+m*L+f*$,s[9]=u*C+h*R+m*N+f*ae,s[13]=u*y+h*D+m*j+f*X,s[2]=_*w+S*b+d*O+p*k,s[6]=_*E+S*T+d*L+p*$,s[10]=_*C+S*R+d*N+p*ae,s[14]=_*y+S*D+d*j+p*X,s[3]=x*w+g*b+v*O+M*k,s[7]=x*E+g*T+v*L+M*$,s[11]=x*C+g*R+v*N+M*ae,s[15]=x*y+g*D+v*j+M*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],f=e[14],_=e[3],S=e[7],d=e[11],p=e[15];return _*(+s*l*h-r*c*h-s*o*m+i*c*m+r*o*f-i*l*f)+S*(+t*l*f-t*c*m+s*a*m-r*a*f+r*c*u-s*l*u)+d*(+t*c*h-t*o*f-s*a*h+i*a*f+s*o*u-i*c*u)+p*(-r*o*u-t*l*h+t*o*m+r*a*h-i*a*m+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],f=e[11],_=e[12],S=e[13],d=e[14],p=e[15],x=h*d*c-S*m*c+S*l*f-o*d*f-h*l*p+o*m*p,g=_*m*c-u*d*c-_*l*f+a*d*f+u*l*p-a*m*p,v=u*S*c-_*h*c+_*o*f-a*S*f-u*o*p+a*h*p,M=_*h*l-u*S*l-_*o*m+a*S*m+u*o*d-a*h*d,w=t*x+i*g+r*v+s*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=x*E,e[1]=(S*m*s-h*d*s-S*r*f+i*d*f+h*r*p-i*m*p)*E,e[2]=(o*d*s-S*l*s+S*r*c-i*d*c-o*r*p+i*l*p)*E,e[3]=(h*l*s-o*m*s-h*r*c+i*m*c+o*r*f-i*l*f)*E,e[4]=g*E,e[5]=(u*d*s-_*m*s+_*r*f-t*d*f-u*r*p+t*m*p)*E,e[6]=(_*l*s-a*d*s-_*r*c+t*d*c+a*r*p-t*l*p)*E,e[7]=(a*m*s-u*l*s+u*r*c-t*m*c-a*r*f+t*l*f)*E,e[8]=v*E,e[9]=(_*h*s-u*S*s-_*i*f+t*S*f+u*i*p-t*h*p)*E,e[10]=(a*S*s-_*o*s+_*i*c-t*S*c-a*i*p+t*o*p)*E,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*f-t*o*f)*E,e[12]=M*E,e[13]=(u*S*r-_*h*r+_*i*m-t*S*m-u*i*d+t*h*d)*E,e[14]=(_*o*r-a*S*r-_*i*l+t*S*l+a*i*d-t*o*d)*E,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*m+t*o*m)*E,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,m=s*c,f=s*u,_=s*h,S=a*u,d=a*h,p=o*h,x=l*c,g=l*u,v=l*h,M=i.x,w=i.y,E=i.z;return r[0]=(1-(S+p))*M,r[1]=(f+v)*M,r[2]=(_-g)*M,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(m+p))*w,r[6]=(d+x)*w,r[7]=0,r[8]=(_+g)*E,r[9]=(d-x)*E,r[10]=(1-(m+S))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ws.set(r[0],r[1],r[2]).length();const a=ws.set(r[4],r[5],r[6]).length(),o=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hi.copy(this);const c=1/s,u=1/a,h=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=vi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),m=(t+e)/(t-e),f=(i+r)/(i-r);let _,S;if(l)_=s/(a-s),S=a*s/(a-s);else if(o===vi)_=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Ga)_=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=vi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),f=-(i+r)/(i-r);let _,S;if(l)_=1/(a-s),S=a/(a-s);else if(o===vi)_=-2/(a-s),S=-(a+s)/(a-s);else if(o===Ga)_=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ws=new F,hi=new Dt,F0=new F(0,0,0),z0=new F(1,1,1),Mr=new F,Ro=new F,Hn=new F,Cf=new Dt,Pf=new Fn;class Sn{constructor(e=0,t=0,i=0,r=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class Rh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let O0=0;const Lf=new F,Es=new Fn,Ji=new Dt,Co=new F,fa=new F,k0=new F,B0=new Fn,Df=new F(1,0,0),If=new F(0,1,0),Uf=new F(0,0,1),Nf={type:"added"},V0={type:"removed"},Ts={type:"childadded",child:null},iu={type:"childremoved",child:null};class Bt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new F,t=new Sn,i=new Fn,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new vt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Lf.copy(e).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Co.copy(e):Co.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(fa,Co,this.up):Ji.lookAt(Co,fa,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Ji),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nf),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nf),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,B0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),m=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Bt.DEFAULT_UP=new F(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new F,Ki=new F,ru=new F,$i=new F,As=new F,Rs=new F,Ff=new F,su=new F,au=new F,ou=new F,lu=new jt,cu=new jt,uu=new jt;class jn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fi.subVectors(e,t),r.cross(fi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fi.subVectors(r,t),Ki.subVectors(i,t),ru.subVectors(e,t);const a=fi.dot(fi),o=fi.dot(Ki),l=fi.dot(ru),c=Ki.dot(Ki),u=Ki.dot(ru),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const m=1/h,f=(c*l-o*u)*m,_=(a*u-o*l)*m;return s.set(1-f-_,_,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return lu.setScalar(0),cu.setScalar(0),uu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,i),uu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lu,s.x),a.addScaledVector(cu,s.y),a.addScaledVector(uu,s.z),a}static isFrontFacing(e,t,i,r){return fi.subVectors(i,t),Ki.subVectors(e,t),fi.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),fi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return jn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;As.subVectors(r,i),Rs.subVectors(s,i),su.subVectors(e,i);const l=As.dot(su),c=Rs.dot(su);if(l<=0&&c<=0)return t.copy(i);au.subVectors(e,r);const u=As.dot(au),h=Rs.dot(au);if(u>=0&&h<=u)return t.copy(r);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(As,a);ou.subVectors(e,s);const f=As.dot(ou),_=Rs.dot(ou);if(_>=0&&f<=_)return t.copy(s);const S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Rs,o);const d=u*_-f*h;if(d<=0&&h-u>=0&&f-_>=0)return Ff.subVectors(s,r),o=(h-u)/(h-u+(f-_)),t.copy(r).addScaledVector(Ff,o);const p=1/(d+S+m);return a=S*p,o=m*p,t.copy(i).addScaledVector(As,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Po={h:0,s:0,l:0};function hu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class rt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=Th(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=hu(a,s,e+1/3),this.g=hu(a,s,e),this.b=hu(a,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const i=zp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Et.workingToColorSpace(En.copy(this),e),Math.round(yt(En.r*255,0,255))*65536+Math.round(yt(En.g*255,0,255))*256+Math.round(yt(En.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(En.copy(this),t);const i=En.r,r=En.g,s=En.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Tn){Et.workingToColorSpace(En.copy(this),e);const t=En.r,i=En.g,r=En.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Po);const i=Da(Sr.h,Po.h,t),r=Da(Sr.s,Po.s,t),s=Da(Sr.l,Po.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new rt;rt.NAMES=zp;let H0=0;class fr extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ns,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=ka,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==or&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ml&&(i.blendSrc=this.blendSrc),this.blendDst!==ka&&(i.blendDst=this.blendDst),this.blendEquation!==Er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Rt extends fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tr=G0();function G0(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function W0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=yt(n,-65504,65504),tr.floatView[0]=n;const e=tr.uint32View[0],t=e>>23&511;return tr.baseTable[t]+((e&8388607)>>tr.shiftTable[t])}function X0(n){const e=n>>10;return tr.uint32View[0]=tr.mantissaTable[tr.offsetTable[e]+(n&1023)]+tr.exponentTable[e],tr.floatView[0]}class Op{static toHalfFloat(e){return W0(e)}static fromHalfFloat(e){return X0(e)}}const ln=new F,Lo=new Ae;let q0=0;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$l,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}}class Ch extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ph extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let j0=0;const ti=new Dt,fu=new Bt,Cs=new F,Gn=new Fr,da=new Fr,vn=new F;class At extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?Ph:Ch)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new vt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Gn.min,da.min),Gn.expandByPoint(vn),vn.addVectors(Gn.max,da.max),Gn.expandByPoint(vn)):(Gn.expandByPoint(da.min),Gn.expandByPoint(da.max))}Gn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)vn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(e,c),vn.add(Cs)),r=Math.max(r,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;const c=new F,u=new F,h=new F,m=new Ae,f=new Ae,_=new Ae,S=new F,d=new F;function p(C,y,b){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),m.fromBufferAttribute(s,C),f.fromBufferAttribute(s,y),_.fromBufferAttribute(s,b),u.sub(c),h.sub(c),f.sub(m),_.sub(m);const T=1/(f.x*_.y-_.x*f.y);isFinite(T)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(T),d.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(T),o[C].add(S),o[y].add(S),o[b].add(S),l[C].add(d),l[y].add(d),l[b].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,y=x.length;C<y;++C){const b=x[C],T=b.start,R=b.count;for(let D=T,O=T+R;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const g=new F,v=new F,M=new F,w=new F;function E(C){M.fromBufferAttribute(r,C),w.copy(M);const y=o[C];g.copy(y),g.sub(M.multiplyScalar(M.dot(y))).normalize(),v.crossVectors(w,y);const T=v.dot(l[C])<0?-1:1;a.setXYZW(C,g.x,g.y,g.z,T)}for(let C=0,y=x.length;C<y;++C){const b=x[C],T=b.start,R=b.count;for(let D=T,O=T+R;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let m=0,f=e.count;m<f;m+=3){const _=e.getX(m+0),S=e.getX(m+1),d=e.getX(m+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,d),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,d),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u);let f=0,_=0;for(let S=0,d=l.length;S<d;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let p=0;p<u;p++)m[_++]=c[f++]}return new Mn(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const m=c[u],f=e(m,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let m=0,f=h.length;m<f;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zf=new Dt,Gr=new Sc,Do=new zr,Of=new F,Io=new F,Uo=new F,No=new F,du=new F,Fo=new F,kf=new F,zo=new F;class Mt extends Bt{constructor(e=new At,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(du.fromBufferAttribute(h,e),a?Fo.addScaledVector(du,u):Fo.addScaledVector(du.sub(t),u))}t.add(Fo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(Do.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Do,Of)===null||Gr.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(zf.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(zf),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,m=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=m.length;_<S;_++){const d=m[_],p=a[d.materialIndex],x=Math.max(d.start,f.start),g=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let v=x,M=g;v<M;v+=3){const w=o.getX(v),E=o.getX(v+1),C=o.getX(v+2);r=Oo(this,p,e,i,c,u,h,w,E,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let d=_,p=S;d<p;d+=3){const x=o.getX(d),g=o.getX(d+1),v=o.getX(d+2);r=Oo(this,a,e,i,c,u,h,x,g,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=m.length;_<S;_++){const d=m[_],p=a[d.materialIndex],x=Math.max(d.start,f.start),g=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let v=x,M=g;v<M;v+=3){const w=v,E=v+1,C=v+2;r=Oo(this,p,e,i,c,u,h,w,E,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let d=_,p=S;d<p;d+=3){const x=d,g=d+1,v=d+2;r=Oo(this,a,e,i,c,u,h,x,g,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function Y0(n,e,t,i,r,s,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===or,o),l===null)return null;zo.copy(o),zo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:n}}function Oo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Io),n.getVertexPosition(l,Uo),n.getVertexPosition(c,No);const u=Y0(n,e,t,i,Io,Uo,No,kf);if(u){const h=new F;jn.getBarycoord(kf,Io,Uo,No,h),r&&(u.uv=jn.getInterpolatedAttribute(r,o,l,c,h,new Ae)),s&&(u.uv1=jn.getInterpolatedAttribute(s,o,l,c,h,new Ae)),a&&(u.normal=jn.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new F,materialIndex:0};jn.getNormal(Io,Uo,No,m.normal),u.face=m,u.barycoord=h}return u}class Gi extends At{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let m=0,f=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function _(S,d,p,x,g,v,M,w,E,C,y){const b=v/E,T=M/C,R=v/2,D=M/2,O=w/2,L=E+1,N=C+1;let j=0,k=0;const $=new F;for(let ae=0;ae<N;ae++){const X=ae*T-D;for(let V=0;V<L;V++){const ee=V*b-R;$[S]=ee*x,$[d]=X*g,$[p]=O,c.push($.x,$.y,$.z),$[S]=0,$[d]=0,$[p]=w>0?1:-1,u.push($.x,$.y,$.z),h.push(V/E),h.push(1-ae/C),j+=1}}for(let ae=0;ae<C;ae++)for(let X=0;X<E;X++){const V=m+X+L*ae,ee=m+X+L*(ae+1),z=m+(X+1)+L*(ae+1),re=m+(X+1)+L*ae;l.push(V,ee,re),l.push(ee,z,re),k+=6}o.addGroup(f,k,y),f+=k,m+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const i=Zs(n[t]);for(const r in i)e[r]=i[r]}return e}function Z0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const Bp={clone:Zs,merge:Ln};var J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends fr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Lh extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const br=new F,Bf=new Ae,Vf=new Ae;class qn extends Lh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,Vf),t.subVectors(Vf,Bf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(La*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Ls=1;class Vp extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(Ps,Ls,e,t);r.layers=this.layers,this.add(r);const s=new qn(Ps,Ls,e,t);s.layers=this.layers,this.add(s);const a=new qn(Ps,Ls,e,t);a.layers=this.layers,this.add(a);const o=new qn(Ps,Ls,e,t);o.layers=this.layers,this.add(o);const l=new qn(Ps,Ls,e,t);l.layers=this.layers,this.add(l);const c=new qn(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,m,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Dh extends hn{constructor(e=[],t=ss,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hp extends Ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Dh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gi(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Oi});s.uniforms.tEquirect.value=t;const a=new Mt(r,s),o=t.minFilter;return t.minFilter===ir&&(t.minFilter=Un),new Vp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class zt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $0={type:"move"};class al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const d=t.getJointPose(S,i),p=this._getHandJoint(c,S);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&m>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ih extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Gp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$l,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new F;class ja{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ja(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bc extends fr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ds;const pa=new F,Is=new F,Us=new F,Ns=new Ae,ma=new Ae,Wp=new Dt,ko=new F,ga=new F,Bo=new F,Hf=new Ae,pu=new Ae,Gf=new Ae;class Uh extends Bt{constructor(e=new bc){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gp(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new ja(i,3,0,!1)),Ds.setAttribute("uv",new ja(i,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new Ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Us.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Vo(ko.set(-.5,-.5,0),Us,a,Is,r,s),Vo(ga.set(.5,-.5,0),Us,a,Is,r,s),Vo(Bo.set(.5,.5,0),Us,a,Is,r,s),Hf.set(0,0),pu.set(1,0),Gf.set(1,1);let o=e.ray.intersectTriangle(ko,ga,Bo,!1,pa);if(o===null&&(Vo(ga.set(-.5,.5,0),Us,a,Is,r,s),pu.set(0,1),o=e.ray.intersectTriangle(ko,Bo,ga,!1,pa),o===null))return;const l=e.ray.origin.distanceTo(pa);l<e.near||l>e.far||t.push({distance:l,point:pa.clone(),uv:jn.getInterpolation(pa,ko,ga,Bo,Hf,pu,Gf,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Vo(n,e,t,i,r,s){Ns.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ma.x=s*Ns.x-r*Ns.y,ma.y=r*Ns.x+s*Ns.y):ma.copy(Ns),n.copy(e),n.x+=ma.x,n.y+=ma.y,n.applyMatrix4(Wp)}class ao extends hn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Bn,u=Bn,h,m){super(null,a,o,l,c,u,r,s,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new Dt,Wf=new Dt,Ho=[],Xf=new Fr,Q0=new Dt,va=new Mt,xa=new zr;class ur extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Q0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),Xf.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Xf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),xa.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),Wf.multiplyMatrices(i,Fs),va.matrixWorld=Wf,va.raycast(e,Ho);for(let a=0,o=Ho.length;a<o;a++){const l=Ho[a];l.instanceId=s,l.object=this,t.push(l)}Ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(r*this.count),r,this.count,so,gi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const mu=new F,eg=new F,tg=new vt;class wr{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=mu.subVectors(i,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(mu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||tg.getNormalMatrix(e),r=this.coplanarPoint(mu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new zr,ng=new Ae(.5,.5),Go=new F;class wc{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,a=new wr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],m=s[6],f=s[7],_=s[8],S=s[9],d=s[10],p=s[11],x=s[12],g=s[13],v=s[14],M=s[15];if(r[0].setComponents(c-a,f-u,p-_,M-x).normalize(),r[1].setComponents(c+a,f+u,p+_,M+x).normalize(),r[2].setComponents(c+o,f+h,p+S,M+g).normalize(),r[3].setComponents(c-o,f-h,p-S,M-g).normalize(),i)r[4].setComponents(l,m,d,v).normalize(),r[5].setComponents(c-l,f-m,p-d,M-v).normalize();else if(r[4].setComponents(c-l,f-m,p-d,M-v).normalize(),t===vi)r[5].setComponents(c+l,f+m,p+d,M+v).normalize();else if(t===Ga)r[5].setComponents(l,m,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);const t=ng.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Go.x=r.normal.x>0?e.max.x:e.min.x,Go.y=r.normal.y>0?e.max.y:e.min.y,Go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gs extends fr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ec=new F,tc=new F,qf=new Dt,_a=new Sc,Wo=new zr,gu=new F,jf=new F;class Ec extends Bt{constructor(e=new At,t=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ec.fromBufferAttribute(t,r-1),tc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,e.ray.intersectsSphere(Wo)===!1)return;qf.copy(r).invert(),_a.copy(e.ray).applyMatrix4(qf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let S=f,d=_-1;S<d;S+=c){const p=u.getX(S),x=u.getX(S+1),g=Xo(this,e,_a,l,p,x,S);g&&t.push(g)}if(this.isLineLoop){const S=u.getX(_-1),d=u.getX(f),p=Xo(this,e,_a,l,S,d,_-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let S=f,d=_-1;S<d;S+=c){const p=Xo(this,e,_a,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=Xo(this,e,_a,l,_-1,f,_-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Xo(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ec.fromBufferAttribute(o,r),tc.fromBufferAttribute(o,s),t.distanceSqToSegment(ec,tc,gu,jf)>i)return;gu.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(gu);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Yf=new F,Zf=new F;class Tc extends Ec{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Yf.fromBufferAttribute(t,r),Zf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Yf.distanceTo(Zf);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Js extends fr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jf=new Dt,Yu=new Sc,qo=new zr,jo=new F;class Ya extends Bt{constructor(e=new At,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;Jf.copy(r).invert(),Yu.copy(e.ray).applyMatrix4(Jf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const m=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=m,S=f;_<S;_++){const d=c.getX(_);jo.fromBufferAttribute(h,d),Kf(jo,d,l,r,e,t,this)}}else{const m=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let _=m,S=f;_<S;_++)jo.fromBufferAttribute(h,_),Kf(jo,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Kf(n,e,t,i,r,s,a){const o=Yu.distanceSqToPoint(n);if(o<t){const l=new F;Yu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Xp extends hn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nh extends hn{constructor(e,t,i=Dr,r,s,a,o=Bn,l=Bn,c,u=js,h=1){if(u!==js&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:h};super(m,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Fh extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class oo extends At{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new F,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){const f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[m]/e+1)/2,u.y=(a[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class an extends At{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],m=[],f=[];let _=0;const S=[],d=i/2;let p=0;x(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(m,3)),this.setAttribute("uv",new ut(f,2));function x(){const v=new F,M=new F;let w=0;const E=(t-e)/i;for(let C=0;C<=s;C++){const y=[],b=C/s,T=b*(t-e)+e;for(let R=0;R<=r;R++){const D=R/r,O=D*l+o,L=Math.sin(O),N=Math.cos(O);M.x=T*L,M.y=-b*i+d,M.z=T*N,h.push(M.x,M.y,M.z),v.set(L,E,N).normalize(),m.push(v.x,v.y,v.z),f.push(D,1-b),y.push(_++)}S.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){const b=S[y][C],T=S[y+1][C],R=S[y+1][C+1],D=S[y][C+1];(e>0||y!==0)&&(u.push(b,T,D),w+=3),(t>0||y!==s-1)&&(u.push(T,R,D),w+=3)}c.addGroup(p,w,0),p+=w}function g(v){const M=_,w=new Ae,E=new F;let C=0;const y=v===!0?e:t,b=v===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,d*b,0),m.push(0,b,0),f.push(.5,.5),_++;const T=_;for(let R=0;R<=r;R++){const O=R/r*l+o,L=Math.cos(O),N=Math.sin(O);E.x=y*N,E.y=d*b,E.z=y*L,h.push(E.x,E.y,E.z),m.push(0,b,0),w.x=L*.5+.5,w.y=N*.5*b+.5,f.push(w.x,w.y),_++}for(let R=0;R<r;R++){const D=M+R,O=T+R;v===!0?u.push(O,O+1,D):u.push(O+1,O,D),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ac extends an{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ac(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lo extends At{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const g=new F,v=new F,M=new F;for(let w=0;w<t.length;w+=3)f(t[w+0],g),f(t[w+1],v),f(t[w+2],M),l(g,v,M,x)}function l(x,g,v,M){const w=M+1,E=[];for(let C=0;C<=w;C++){E[C]=[];const y=x.clone().lerp(v,C/w),b=g.clone().lerp(v,C/w),T=w-C;for(let R=0;R<=T;R++)R===0&&C===w?E[C][R]=y:E[C][R]=y.clone().lerp(b,R/T)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){const b=Math.floor(y/2);y%2===0?(m(E[C][b+1]),m(E[C+1][b]),m(E[C][b])):(m(E[C][b+1]),m(E[C+1][b+1]),m(E[C+1][b]))}}function c(x){const g=new F;for(let v=0;v<s.length;v+=3)g.x=s[v+0],g.y=s[v+1],g.z=s[v+2],g.normalize().multiplyScalar(x),s[v+0]=g.x,s[v+1]=g.y,s[v+2]=g.z}function u(){const x=new F;for(let g=0;g<s.length;g+=3){x.x=s[g+0],x.y=s[g+1],x.z=s[g+2];const v=d(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;a.push(v,1-M)}_(),h()}function h(){for(let x=0;x<a.length;x+=6){const g=a[x+0],v=a[x+2],M=a[x+4],w=Math.max(g,v,M),E=Math.min(g,v,M);w>.9&&E<.1&&(g<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),M<.2&&(a[x+4]+=1))}}function m(x){s.push(x.x,x.y,x.z)}function f(x,g){const v=x*3;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function _(){const x=new F,g=new F,v=new F,M=new F,w=new Ae,E=new Ae,C=new Ae;for(let y=0,b=0;y<s.length;y+=9,b+=6){x.set(s[y+0],s[y+1],s[y+2]),g.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),w.set(a[b+0],a[b+1]),E.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),M.copy(x).add(g).add(v).divideScalar(3);const T=d(M);S(w,b+0,x,T),S(E,b+2,g,T),S(C,b+4,v,T)}}function S(x,g,v,M){M<0&&x.x===1&&(a[g]=x.x-1),v.x===0&&v.z===0&&(a[g]=M/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.vertices,e.indices,e.radius,e.details)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],m=i[r+1]-u,f=(a-u)/m;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ae:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],a=[],o=new F,l=new Dt;for(let f=0;f<=e;f++){const _=f/e;r[f]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(yt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(yt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],f*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Rc extends wi{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*u-f*h+this.aX,c=m*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class qp extends Rc{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zh(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let m=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;m*=u,f*=u,r(a,o,m,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Yo=new F,vu=new zh,xu=new zh,_u=new zh;class Ks extends wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Yo.subVectors(r[0],r[1]).add(r[0]),c=Yo);const h=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Yo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),S=Math.pow(h.distanceToSquared(m),f),d=Math.pow(m.distanceToSquared(u),f);S<1e-4&&(S=1),_<1e-4&&(_=S),d<1e-4&&(d=S),vu.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,_,S,d),xu.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,_,S,d),_u.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,_,S,d)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),xu.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),_u.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(vu.calc(l),xu.calc(l),_u.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $f(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function ig(n,e){const t=1-n;return t*t*e}function rg(n,e){return 2*(1-n)*n*e}function sg(n,e){return n*n*e}function Ia(n,e,t,i){return ig(n,e)+rg(n,t)+sg(n,i)}function ag(n,e){const t=1-n;return t*t*t*e}function og(n,e){const t=1-n;return 3*t*t*n*e}function lg(n,e){return 3*(1-n)*n*n*e}function cg(n,e){return n*n*n*e}function Ua(n,e,t,i,r){return ag(n,e)+og(n,t)+lg(n,i)+cg(n,r)}class Oh extends wi{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ua(e,r.x,s.x,a.x,o.x),Ua(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jp extends wi{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ua(e,r.x,s.x,a.x,o.x),Ua(e,r.y,s.y,a.y,o.y),Ua(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kh extends wi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yp extends wi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bh extends wi{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ia(e,r.x,s.x,a.x),Ia(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vh extends wi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ia(e,r.x,s.x,a.x),Ia(e,r.y,s.y,a.y),Ia(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hh extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set($f(o,l.x,c.x,u.x,h.x),$f(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}}var Zu=Object.freeze({__proto__:null,ArcCurve:qp,CatmullRomCurve3:Ks,CubicBezierCurve:Oh,CubicBezierCurve3:jp,EllipseCurve:Rc,LineCurve:kh,LineCurve3:Yp,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Vh,SplineCurve:Hh});class Zp extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Zu[r.type]().fromJSON(r))}return this}}class Ju extends Zp{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new kh(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Bh(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Oh(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r),new Ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Hh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Rc(e,t,i,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gh extends Ju{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ju().fromJSON(r))}return this}}function ug(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Jp(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=mg(n,e,s,t)),n.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let m=t;m<r;m+=t){const f=n[m],_=n[m+1];f<o&&(o=f),_<l&&(l=_),f>u&&(u=f),_>h&&(h=_)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Za(s,a,t,o,l,c,0),a}function Jp(n,e,t,i,r){let s;if(r===Tg(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Qf(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Qf(a/i|0,n[a],n[a+1],s);return s&&$s(s,s.next)&&(Ka(s),s=s.next),s}function ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($s(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(n,e,t,i,r,s,a){if(!n)return;!a&&s&&yg(n,i,r,s);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?fg(n,i,r,s):hg(n)){e.push(l.i,n.i,c.i),Ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=dg(ls(n),e),Za(n,e,t,i,r,s,2)):a===2&&pg(n,e,t,i,r,s):Za(ls(n),e,t,i,r,s,1);break}}}function hg(n){const e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,s,a),h=Math.min(o,l,c),m=Math.max(r,s,a),f=Math.max(o,l,c);let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=m&&_.y>=h&&_.y<=f&&Ea(r,o,s,l,a,c,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function fg(n,e,t,i){const r=n.prev,s=n,a=n.next;if(Zt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,m=a.y,f=Math.min(o,l,c),_=Math.min(u,h,m),S=Math.max(o,l,c),d=Math.max(u,h,m),p=Ku(f,_,e,t,i),x=Ku(S,d,e,t,i);let g=n.prevZ,v=n.nextZ;for(;g&&g.z>=p&&v&&v.z<=x;){if(g.x>=f&&g.x<=S&&g.y>=_&&g.y<=d&&g!==r&&g!==a&&Ea(o,u,l,h,c,m,g.x,g.y)&&Zt(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=f&&v.x<=S&&v.y>=_&&v.y<=d&&v!==r&&v!==a&&Ea(o,u,l,h,c,m,v.x,v.y)&&Zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=S&&g.y>=_&&g.y<=d&&g!==r&&g!==a&&Ea(o,u,l,h,c,m,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=S&&v.y>=_&&v.y<=d&&v!==r&&v!==a&&Ea(o,u,l,h,c,m,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function dg(n,e){let t=n;do{const i=t.prev,r=t.next.next;!$s(i,r)&&$p(i,t,t.next,r)&&Ja(i,r)&&Ja(r,i)&&(e.push(i.i,t.i,r.i),Ka(t),Ka(t.next),t=n=r),t=t.next}while(t!==n);return ls(t)}function pg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bg(a,o)){let l=Qp(a,o);a=ls(a,a.next),l=ls(l,l.next),Za(a,e,t,i,r,s,0),Za(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function mg(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=Jp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Sg(c))}r.sort(gg);for(let s=0;s<r.length;s++)t=vg(r[s],t);return t}function gg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function vg(n,e){const t=xg(n,e);if(!t)return e;const i=Qp(t,n);return ls(i,i.next),ls(t,t.next)}function xg(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if($s(n,t))return t;do{if($s(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Kp(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ja(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&_g(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function _g(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function yg(n,e,t,i){let r=n;do r.z===0&&(r.z=Ku(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Mg(r)}function Mg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Ku(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Sg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Kp(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Ea(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&Kp(n,e,t,i,r,s,a,o)}function bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!wg(n,e)&&(Ja(n,e)&&Ja(e,n)&&Eg(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||$s(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $s(n,e){return n.x===e.x&&n.y===e.y}function $p(n,e,t,i){const r=Jo(Zt(n,e,t)),s=Jo(Zt(n,e,i)),a=Jo(Zt(t,i,n)),o=Jo(Zt(t,i,e));return!!(r!==s&&a!==o||r===0&&Zo(n,t,e)||s===0&&Zo(n,i,e)||a===0&&Zo(t,n,i)||o===0&&Zo(t,e,i))}function Zo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jo(n){return n>0?1:n<0?-1:0}function wg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$p(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Eg(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Qp(n,e){const t=$u(n.i,n.x,n.y),i=$u(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Qf(n,e,t,i){const r=$u(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $u(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tg(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Ag{static triangulate(e,t,i=2){return ug(e,t,i)}}class Hs{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ed(e),td(i,e);let a=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,td(i,t[l]);const o=Ag.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ed(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function td(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class cs extends lo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cs(e.radius,e.detail)}}class co extends At{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=yt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new F,m=new Ae,f=new F,_=new F,S=new F;let d=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:d=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-d,f.z=p*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(S.x,S.y,S.z);break;default:d=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-d,f.z=p*0,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(_)}for(let x=0;x<=t;x++){const g=i+x*u*r,v=Math.sin(g),M=Math.cos(g);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*M,a.push(h.x,h.y,h.z),m.x=x/t,m.y=w/(e.length-1),o.push(m.x,m.y);const E=l[3*w+0]*v,C=l[3*w+1],y=l[3*w+0]*M;c.push(E,C,y)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){const v=g+x*e.length,M=v,w=v+e.length,E=v+e.length+1,C=v+1;s.push(M,w,C),s.push(E,C,w)}this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.points,e.segments,e.phiStart,e.phiLength)}}class $a extends lo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $a(e.radius,e.detail)}}class fn extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,m=t/l,f=[],_=[],S=[],d=[];for(let p=0;p<u;p++){const x=p*m-a;for(let g=0;g<c;g++){const v=g*h-s;_.push(v,-x,0),S.push(0,0,1),d.push(g/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const g=x+c*p,v=x+c*(p+1),M=x+1+c*(p+1),w=x+1+c*p;f.push(g,v,w),f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(S,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mi extends At{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const m=(t-e)/r,f=new F,_=new Ae;for(let S=0;S<=r;S++){for(let d=0;d<=i;d++){const p=s+d/i*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=m}for(let S=0;S<r;S++){const d=S*(i+1);for(let p=0;p<i;p++){const x=p+d,g=x,v=x+i+1,M=x+i+2,w=x+1;o.push(g,v,w),o.push(v,M,w)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Cc extends At{constructor(e=new Gh([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(s,3)),this.setAttribute("uv",new ut(a,2));function c(u){const h=r.length/3,m=u.extractPoints(t);let f=m.shape;const _=m.holes;Hs.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,p=_.length;d<p;d++){const x=_[d];Hs.isClockWise(x)===!0&&(_[d]=x.reverse())}const S=Hs.triangulateShape(f,_);for(let d=0,p=_.length;d<p;d++){const x=_[d];f=f.concat(x)}for(let d=0,p=f.length;d<p;d++){const x=f[d];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let d=0,p=S.length;d<p;d++){const x=S[d],g=x[0]+h,v=x[1]+h,M=x[2]+h;i.push(g,v,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Rg(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];i.push(a)}return new Cc(i,e.curveSegments)}}function Rg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class dn extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new F,m=new F,f=[],_=[],S=[],d=[];for(let p=0;p<=i;p++){const x=[],g=p/i;let v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const w=M/t;h.x=-e*Math.cos(r+w*s)*Math.sin(a+g*o),h.y=e*Math.cos(a+g*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+g*o),_.push(h.x,h.y,h.z),m.copy(h).normalize(),S.push(m.x,m.y,m.z),d.push(w+v,1-g),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const g=u[p][x+1],v=u[p][x],M=u[p+1][x],w=u[p+1][x+1];(p!==0||a>0)&&f.push(g,v,w),(p!==i-1||l<Math.PI)&&f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(S,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class un extends At{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new F,h=new F,m=new F;for(let f=0;f<=i;f++)for(let _=0;_<=r;_++){const S=_/r*s,d=f/i*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(S),h.y=(e+t*Math.cos(d))*Math.sin(S),h.z=t*Math.sin(d),o.push(h.x,h.y,h.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(_/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=r;_++){const S=(r+1)*f+_-1,d=(r+1)*(f-1)+_-1,p=(r+1)*(f-1)+_,x=(r+1)*f+_;a.push(S,d,x),a.push(d,p,x)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class us extends At{constructor(e=new Vh(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Ae;let u=new F;const h=[],m=[],f=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(m,3)),this.setAttribute("uv",new ut(f,2));function S(){for(let g=0;g<t;g++)d(g);d(s===!1?t:0),x(),p()}function d(g){u=e.getPointAt(g/t,u);const v=a.normals[g],M=a.binormals[g];for(let w=0;w<=r;w++){const E=w/r*Math.PI*2,C=Math.sin(E),y=-Math.cos(E);l.x=y*v.x+C*M.x,l.y=y*v.y+C*M.y,l.z=y*v.z+C*M.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let g=1;g<=t;g++)for(let v=1;v<=r;v++){const M=(r+1)*(g-1)+(v-1),w=(r+1)*g+(v-1),E=(r+1)*g+v,C=(r+1)*(g-1)+v;_.push(M,w,C),_.push(w,E,C)}}function x(){for(let g=0;g<=t;g++)for(let v=0;v<=r;v++)c.x=g/t,c.y=v/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new us(new Zu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ft extends fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class em extends fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tm extends fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ol={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class nm{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){const f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const im=new nm;class Pc{constructor(e){this.manager=e!==void 0?e:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class rm extends Pc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ol.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=zs.get(a);h===void 0&&(h=[],zs.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=Xa("img");function l(){u(),t&&t(this);const h=zs.get(this)||[];for(let m=0;m<h.length;m++){const f=h[m];f.onLoad&&f.onLoad(this)}zs.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ol.remove(`image:${e}`);const m=zs.get(this)||[];for(let f=0;f<m.length;f++){const _=m[f];_.onError&&_.onError(h)}zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ol.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Wh extends Pc{constructor(e){super(e)}load(e,t,i,r){const s=new hn,a=new rm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Xh extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qh extends Xh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yu=new Dt,nd=new F,id=new F;class Cg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jh extends Lh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pg extends Cg{constructor(){super(new jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nc extends Xh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Pg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sm extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class am extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function rd(n,e,t,i){const r=Lg(i);switch(t){case Mh:return n*e;case so:return n*e/r.components*r.byteLength;case xc:return n*e/r.components*r.byteLength;case bh:return n*e*2/r.components*r.byteLength;case _c:return n*e*2/r.components*r.byteLength;case Sh:return n*e*3/r.components*r.byteLength;case Yn:return n*e*4/r.components*r.byteLength;case yc:return n*e*4/r.components*r.byteLength;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:case Al:return Math.max(n,16)*Math.max(e,8)/4;case wl:case Tl:return Math.max(n,8)*Math.max(e,8)/2;case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xl:case ql:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(n){switch(n){case yi:case vh:return{byteLength:1,components:1};case Xs:case xh:case ps:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case Dr:case mc:case gi:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);function om(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Dg(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let m=0;for(let f=1;f<h.length;f++){const _=h[m],S=h[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++m,h[m]=S)}h.length=m+1;for(let f=0,_=h.length;f<_;f++){const S=h[f];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,L1=`struct PhysicalMaterial {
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
}`,D1=`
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tv=`#ifdef USE_NORMALMAP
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
#endif`,nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vv=`float getShadowMask() {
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
}`,xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Qv=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,sx=`#define TOON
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
}`,ax=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Ig,alphahash_pars_fragment:Ug,alphamap_fragment:Ng,alphamap_pars_fragment:Fg,alphatest_fragment:zg,alphatest_pars_fragment:Og,aomap_fragment:kg,aomap_pars_fragment:Bg,batching_pars_vertex:Vg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Kg,color_fragment:$g,color_pars_fragment:Qg,color_pars_vertex:e1,color_vertex:t1,common:n1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:r1,displacementmap_pars_vertex:s1,displacementmap_vertex:a1,emissivemap_fragment:o1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:u1,envmap_fragment:h1,envmap_common_pars_fragment:f1,envmap_pars_fragment:d1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:E1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:v1,fog_fragment:x1,fog_pars_fragment:_1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:M1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:b1,lights_pars_begin:w1,lights_toon_fragment:T1,lights_toon_pars_fragment:A1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:P1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:I1,lights_fragment_end:U1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:O1,map_fragment:k1,map_pars_fragment:B1,map_particle_fragment:V1,map_particle_pars_fragment:H1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:q1,morphnormal_vertex:j1,morphtarget_pars_vertex:Y1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:K1,normal_pars_fragment:$1,normal_pars_vertex:Q1,normal_vertex:ev,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:nv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:sv,opaque_fragment:av,packing:ov,premultiplied_alpha_fragment:lv,project_vertex:cv,dithering_fragment:uv,dithering_pars_fragment:hv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:dv,shadowmap_pars_fragment:pv,shadowmap_pars_vertex:mv,shadowmap_vertex:gv,shadowmask_pars_fragment:vv,skinbase_vertex:xv,skinning_pars_vertex:_v,skinning_vertex:yv,skinnormal_vertex:Mv,specularmap_fragment:Sv,specularmap_pars_fragment:bv,tonemapping_fragment:wv,tonemapping_pars_fragment:Ev,transmission_fragment:Tv,transmission_pars_fragment:Av,uv_pars_fragment:Rv,uv_pars_vertex:Cv,uv_vertex:Pv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Iv,backgroundCube_vert:Uv,backgroundCube_frag:Nv,cube_vert:Fv,cube_frag:zv,depth_vert:Ov,depth_frag:kv,distanceRGBA_vert:Bv,distanceRGBA_frag:Vv,equirect_vert:Hv,equirect_frag:Gv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:qv,meshbasic_frag:jv,meshlambert_vert:Yv,meshlambert_frag:Zv,meshmatcap_vert:Jv,meshmatcap_frag:Kv,meshnormal_vert:$v,meshnormal_frag:Qv,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:rx,meshtoon_frag:sx,points_vert:ax,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:ux,sprite_frag:hx},Le={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},di={basic:{uniforms:Ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new rt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new rt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([Le.points,Le.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([Le.common,Le.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([Le.sprite,Le.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Ln([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Ln([Le.lights,Le.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};di.physical={uniforms:Ln([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Ko={r:0,b:0,g:0},Xr=new Sn,fx=new Dt;function dx(n,e,t,i,r,s,a){const o=new rt(0);let l=s===!0?0:1,c,u,h=null,m=0,f=null;function _(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function S(g){let v=!1;const M=_(g);M===null?p(o,l):M&&M.isColor&&(p(M,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(g,v){const M=_(v);M&&(M.isCubeTexture||M.mapping===ro)?(u===void 0&&(u=new Mt(new Gi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Zs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Xr.copy(v.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Xr)),u.material.toneMapped=Et.getTransfer(M.colorSpace)!==Ut,(h!==M||m!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Mt(new fn(2,2),new bn({name:"BackgroundMaterial",uniforms:Zs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Et.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,v){g.getRGB(Ko,kp(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,v,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:S,addToRenderList:d,dispose:x}}function px(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(b,T,R,D,O){let L=!1;const N=h(D,R,T);s!==N&&(s=N,c(s.object)),L=f(b,D,R,O),L&&_(b,D,R,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(b,T,R,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,T,R){const D=R.wireframe===!0;let O=i[b.id];O===void 0&&(O={},i[b.id]=O);let L=O[T.id];L===void 0&&(L={},O[T.id]=L);let N=L[D];return N===void 0&&(N=m(l()),L[D]=N),N}function m(b){const T=[],R=[],D=[];for(let O=0;O<t;O++)T[O]=0,R[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,T,R,D){const O=s.attributes,L=T.attributes;let N=0;const j=R.getAttributes();for(const k in j)if(j[k].location>=0){const ae=O[k];let X=L[k];if(X===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),ae===void 0||ae.attribute!==X||X&&ae.data!==X.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function _(b,T,R,D){const O={},L=T.attributes;let N=0;const j=R.getAttributes();for(const k in j)if(j[k].location>=0){let ae=L[k];ae===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));const X={};X.attribute=ae,ae&&ae.data&&(X.data=ae.data),O[k]=X,N++}s.attributes=O,s.attributesNum=N,s.index=D}function S(){const b=s.newAttributes;for(let T=0,R=b.length;T<R;T++)b[T]=0}function d(b){p(b,0)}function p(b,T){const R=s.newAttributes,D=s.enabledAttributes,O=s.attributeDivisors;R[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),O[b]!==T&&(n.vertexAttribDivisor(b,T),O[b]=T)}function x(){const b=s.newAttributes,T=s.enabledAttributes;for(let R=0,D=T.length;R<D;R++)T[R]!==b[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function g(b,T,R,D,O,L,N){N===!0?n.vertexAttribIPointer(b,T,R,O,L):n.vertexAttribPointer(b,T,R,D,O,L)}function v(b,T,R,D){S();const O=D.attributes,L=R.getAttributes(),N=T.defaultAttributeValues;for(const j in L){const k=L[j];if(k.location>=0){let $=O[j];if($===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){const ae=$.normalized,X=$.itemSize,V=e.get($);if(V===void 0)continue;const ee=V.buffer,z=V.type,re=V.bytesPerElement,Y=z===n.INT||z===n.UNSIGNED_INT||$.gpuType===mc;if($.isInterleavedBufferAttribute){const Q=$.data,ge=Q.stride,ve=$.offset;if(Q.isInstancedInterleavedBuffer){for(let be=0;be<k.locationSize;be++)p(k.location+be,Q.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<k.locationSize;be++)d(k.location+be);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let be=0;be<k.locationSize;be++)g(k.location+be,X/k.locationSize,z,ae,ge*re,(ve+X/k.locationSize*be)*re,Y)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,$.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<k.locationSize;Q++)d(k.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Q=0;Q<k.locationSize;Q++)g(k.location+Q,X/k.locationSize,z,ae,X*re,X/k.locationSize*Q*re,Y)}}else if(N!==void 0){const ae=N[j];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(k.location,ae);break;case 3:n.vertexAttrib3fv(k.location,ae);break;case 4:n.vertexAttrib4fv(k.location,ae);break;default:n.vertexAttrib1fv(k.location,ae)}}}}x()}function M(){C();for(const b in i){const T=i[b];for(const R in T){const D=T[R];for(const O in D)u(D[O].object),delete D[O];delete T[R]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const T=i[b.id];for(const R in T){const D=T[R];for(const O in D)u(D[O].object),delete D[O];delete T[R]}delete i[b.id]}function E(b){for(const T in i){const R=i[T];if(R[b.id]===void 0)continue;const D=R[b.id];for(const O in D)u(D[O].object),delete D[O];delete R[b.id]}}function C(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:S,enableAttribute:d,disableUnusedAttributes:x}}function mx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,i,1)}function l(c,u,h,m){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],u[_],m[_]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let _=0;for(let S=0;S<h;S++)_+=u[S]*m[S];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==Yn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==yi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gi&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:M,maxSamples:w}}function vx(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new wr,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const f=h.length!==0||m||i!==0||r;return r=m,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,f){const _=h.clippingPlanes,S=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!r||_===null||_.length===0||s&&!d)s?u(null):c();else{const x=s?0:i,g=x*4;let v=p.clippingState||null;l.value=v,v=u(_,m,g,f);for(let M=0;M!==g;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,f,_){const S=h!==null?h.length:0;let d=null;if(S!==0){if(d=l.value,_!==!0||d===null){const p=f+S*4,x=m.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let g=0,v=f;g!==S;++g,v+=4)a.copy(h[g]).applyMatrix4(x,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,d}}function xx(n){let e=new WeakMap;function t(a,o){return o===Sl?a.mapping=ss:o===bl&&(a.mapping=as),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Sl||o===bl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Hp(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Bs=4,sd=[.125,.215,.35,.446,.526,.582],$r=20,Mu=new jh,ad=new rt;let Su=null,bu=0,wu=0,Eu=!1;const Kr=(1+Math.sqrt(5))/2,Os=1/Kr,od=[new F(-Kr,Os,0),new F(Kr,Os,0),new F(-Os,0,Kr),new F(Os,0,Kr),new F(0,Kr,-Os),new F(0,Kr,Os),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],_x=new F;class ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=_x}=s;Su=this._renderer.getRenderTarget(),bu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,bu,wu),this._renderer.xr.enabled=Eu,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),bu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:ps,format:Yn,colorSpace:os,depthBuffer:!1},r=ld(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(s)),this._blurMaterial=Mx(s,e,t)}return r}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Mu)}_sceneToCubeUV(e,t,i,r,s){const l=new qn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,f=h.toneMapping;h.getClearColor(ad),h.toneMapping=rr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const S=new Rt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),d=new Mt(new Gi,S);let p=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,p=!0):(S.color.copy(ad),p=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[g],s.y,s.z)):v===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[g]));const M=this._cubeSize;$o(r,v*M,g>2?M:0,M,M),h.setRenderTarget(r),p&&h.render(d,l),h.render(e,l)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=f,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ss||e.mapping===as;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;$o(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Mu)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=od[(r-s-1)%od.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Mt(this._lodPlanes[r],c),m=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*$r-1),S=s/_,d=isFinite(s)?1+Math.floor(u*S):$r;d>$r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${$r}`);const p=[];let x=0;for(let E=0;E<$r;++E){const C=E/S,y=Math.exp(-C*C/2);p.push(y),E===0?x+=y:E<d&&(x+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;m.envMap.value=e.texture,m.samples.value=d,m.weights.value=p,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:g}=this;m.dTheta.value=_,m.mipInt.value=g-i;const v=this._sizeLods[r],M=3*v*(r>g-Bs?r-g+Bs:0),w=4*(this._cubeSize-v);$o(t,M,w,3*v,2*v),l.setRenderTarget(t),l.render(h,Mu)}}function yx(n){const e=[],t=[],i=[];let r=n;const s=n-Bs+1+sd.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Bs?l=sd[a-n+Bs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,S=3,d=2,p=1,x=new Float32Array(S*_*f),g=new Float32Array(d*_*f),v=new Float32Array(p*_*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,C=w>2?0:-1,y=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(y,S*_*w),g.set(m,d*_*w);const b=[w,w,w,w,w,w];v.set(b,p*_*w)}const M=new At;M.setAttribute("position",new Mn(x,S)),M.setAttribute("uv",new Mn(g,d)),M.setAttribute("faceIndex",new Mn(v,p)),e.push(M),r>Bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ld(n,e,t){const i=new Ur(n,e,t);return i.texture.mapping=ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $o(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Mx(n,e,t){const i=new Float32Array($r),r=new F(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function cd(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function ud(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function Sx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Sl||l===bl,u=l===ss||l===as;if(c||u){let h=e.get(o);const m=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new ic(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new ic(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function bx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&qa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wx(n,e,t,i){const r={},s=new WeakMap;function a(h){const m=h.target;m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id];const f=s.get(m);f&&(e.remove(f),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(h,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,t.memory.geometries++),m}function l(h){const m=h.attributes;for(const f in m)e.update(m[f],n.ARRAY_BUFFER)}function c(h){const m=[],f=h.index,_=h.attributes.position;let S=0;if(f!==null){const x=f.array;S=f.version;for(let g=0,v=x.length;g<v;g+=3){const M=x[g+0],w=x[g+1],E=x[g+2];m.push(M,w,w,E,E,M)}}else if(_!==void 0){const x=_.array;S=_.version;for(let g=0,v=x.length/3-1;g<v;g+=3){const M=g+0,w=g+1,E=g+2;m.push(M,w,w,E,E,M)}}else return;const d=new(Dp(m)?Ph:Ch)(m,1);d.version=S;const p=s.get(h);p&&e.remove(p),s.set(h,d)}function u(h){const m=s.get(h);if(m){const f=h.index;f!==null&&m.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Ex(n,e,t){let i;function r(m){i=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,f){n.drawElements(i,f,s,m*a),t.update(f,i,1)}function c(m,f,_){_!==0&&(n.drawElementsInstanced(i,f,s,m*a,_),t.update(f,i,_))}function u(m,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,m,0,_);let d=0;for(let p=0;p<_;p++)d+=f[p];t.update(d,i,1)}function h(m,f,_,S){if(_===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<m.length;p++)c(m[p]/a,f[p],S[p]);else{d.multiDrawElementsInstancedWEBGL(i,f,0,s,m,0,S,0,_);let p=0;for(let x=0;x<_;x++)p+=f[x]*S[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Tx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ax(n,e,t){const i=new WeakMap,r=new jt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(o);if(m===void 0||m.count!==h){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var f=b;m!==void 0&&m.texture.dispose();const _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),S===!0&&(v=2),d===!0&&(v=3);let M=o.attributes.position.count*v,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*w*4*h),C=new Ah(E,M,w,h);C.type=gi,C.needsUpdate=!0;const y=v*4;for(let T=0;T<h;T++){const R=p[T],D=x[T],O=g[T],L=M*w*4*T;for(let N=0;N<R.count;N++){const j=N*y;_===!0&&(r.fromBufferAttribute(R,N),E[L+j+0]=r.x,E[L+j+1]=r.y,E[L+j+2]=r.z,E[L+j+3]=0),S===!0&&(r.fromBufferAttribute(D,N),E[L+j+4]=r.x,E[L+j+5]=r.y,E[L+j+6]=r.z,E[L+j+7]=0),d===!0&&(r.fromBufferAttribute(O,N),E[L+j+8]=r.x,E[L+j+9]=r.y,E[L+j+10]=r.z,E[L+j+11]=O.itemSize===4?r.w:1)}}m={count:h,texture:C,size:new Ae(M,w)},i.set(o,m),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const S=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:s}}function Rx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const lm=new hn,hd=new Nh(1,1),cm=new Ah,um=new Fp,hm=new Dh,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function aa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=fd[r];if(s===void 0&&(s=new Float32Array(r),fd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lc(n,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function Dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Ix(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;gd.set(i),n.uniformMatrix2fv(this.addr,!1,gd),mn(t,i)}}function Ux(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;md.set(i),n.uniformMatrix3fv(this.addr,!1,md),mn(t,i)}}function Nx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;pd.set(i),n.uniformMatrix4fv(this.addr,!1,pd),mn(t,i)}}function Fx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Bx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function Wx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(hd.compareFunction=Eh,s=hd):s=lm,t.setTexture2D(e||s,r)}function Xx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||um,r)}function qx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||hm,r)}function jx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cm,r)}function Yx(n){switch(n){case 5126:return Cx;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Ix;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return zx;case 35668:case 35672:return Ox;case 35669:case 35673:return kx;case 5125:return Bx;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return jx}}function Zx(n,e){n.uniform1fv(this.addr,e)}function Jx(n,e){const t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function Kx(n,e){const t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function $x(n,e){const t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Qx(n,e){const t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e_(n,e){const t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t_(n,e){const t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function n_(n,e){n.uniform1iv(this.addr,e)}function i_(n,e){n.uniform2iv(this.addr,e)}function r_(n,e){n.uniform3iv(this.addr,e)}function s_(n,e){n.uniform4iv(this.addr,e)}function a_(n,e){n.uniform1uiv(this.addr,e)}function o_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function c_(n,e){n.uniform4uiv(this.addr,e)}function u_(n,e,t){const i=this.cache,r=e.length,s=Lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||lm,s[a])}function h_(n,e,t){const i=this.cache,r=e.length,s=Lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||um,s[a])}function f_(n,e,t){const i=this.cache,r=e.length,s=Lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||hm,s[a])}function d_(n,e,t){const i=this.cache,r=e.length,s=Lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||cm,s[a])}function p_(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return $x;case 35674:return Qx;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return r_;case 35669:case 35673:return s_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}class m_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}}class g_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}}class v_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Tu=/(\w+)(\])?(\[|\.)?/g;function vd(n,e){n.seq.push(e),n.map[e.id]=e}function x_(n,e,t){const i=n.name,r=i.length;for(Tu.lastIndex=0;;){const s=Tu.exec(i),a=Tu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){vd(t,c===void 0?new m_(o,n,e):new g_(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new v_(o),vd(t,h)),t=h}}}class ll{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);x_(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function xd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const __=37297;let y_=0;function M_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const _d=new vt;function S_(n){Et._getMatrix(_d,Et.workingColorSpace,n);const e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+M_(n.getShaderSource(e),o)}else return s}function b_(n,e){const t=S_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(n,e){let t;switch(e){case pp:t="Linear";break;case mp:t="Reinhard";break;case gp:t="Cineon";break;case vp:t="ACESFilmic";break;case _p:t="AgX";break;case yp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qo=new F;function E_(){Et.getLuminanceCoefficients(Qo);const n=Qo.x.toFixed(4),e=Qo.y.toFixed(4),t=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function A_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ta(n){return n!==""}function Md(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(n){return n.replace(C_,L_)}const P_=new Map;function L_(n,e){let t=xt[e];if(t===void 0){const i=P_.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}const D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(n){return n.replace(D_,I_)}function I_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function U_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function N_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case as:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===as&&(e="ENVMAP_MODE_REFRACTION"),e}function z_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mh:e="ENVMAP_BLENDING_MULTIPLY";break;case fp:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function O_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function k_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=U_(t),c=N_(t),u=F_(t),h=z_(t),m=O_(t),f=T_(t),_=A_(s),S=r.createProgram();let d,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ta).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(d=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?xt.tonemapping_pars_fragment:"",t.toneMapping!==rr?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Qu(a),a=Md(a,t),a=Sd(a,t),o=Qu(o),o=Md(o,t),o=Sd(o,t),a=bd(a),o=bd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=x+d+a,v=x+p+o,M=xd(r,r.VERTEX_SHADER,g),w=xd(r,r.FRAGMENT_SHADER,v);r.attachShader(S,M),r.attachShader(S,w),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function E(T){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(S)||"",D=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(w)||"",L=R.trim(),N=D.trim(),j=O.trim();let k=!0,$=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,M,w);else{const ae=yd(r,M,"vertex"),X=yd(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+ae+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||j==="")&&($=!1);$&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:N,prefix:d},fragmentShader:{log:j,prefix:p}})}r.deleteShader(M),r.deleteShader(w),C=new ll(r,S),y=R_(r,S)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(S,__)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=w,this}let B_=0;class V_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new H_(e),t.set(e,i)),i}}class H_{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}}function G_(n,e,t,i,r,s,a){const o=new Rh,l=new V_,c=new Set,u=[],h=r.logarithmicDepthBuffer,m=r.vertexTextures;let f=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,b,T,R,D){const O=R.fog,L=D.geometry,N=y.isMeshStandardMaterial?R.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||N),k=j&&j.mapping===ro?j.image.height:null,$=_[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ae=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=ae!==void 0?ae.length:0;let V=0;L.morphAttributes.position!==void 0&&(V=1),L.morphAttributes.normal!==void 0&&(V=2),L.morphAttributes.color!==void 0&&(V=3);let ee,z,re,Y;if($){const wt=di[$];ee=wt.vertexShader,z=wt.fragmentShader}else ee=y.vertexShader,z=y.fragmentShader,l.update(y),re=l.getVertexShaderID(y),Y=l.getFragmentShaderID(y);const Q=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),ve=D.isInstancedMesh===!0,be=D.isBatchedMesh===!0,Qe=!!y.map,Ge=!!y.matcap,U=!!j,et=!!y.aoMap,Ne=!!y.lightMap,Ve=!!y.bumpMap,Me=!!y.normalMap,tt=!!y.displacementMap,ue=!!y.emissiveMap,Je=!!y.metalnessMap,pt=!!y.roughnessMap,bt=y.anisotropy>0,I=y.clearcoat>0,A=y.dispersion>0,q=y.iridescence>0,te=y.sheen>0,he=y.transmission>0,ne=bt&&!!y.anisotropyMap,We=I&&!!y.clearcoatMap,we=I&&!!y.clearcoatNormalMap,He=I&&!!y.clearcoatRoughnessMap,ke=q&&!!y.iridescenceMap,ye=q&&!!y.iridescenceThicknessMap,De=te&&!!y.sheenColorMap,nt=te&&!!y.sheenRoughnessMap,Be=!!y.specularMap,Re=!!y.specularColorMap,Ye=!!y.specularIntensityMap,B=he&&!!y.transmissionMap,_e=he&&!!y.thicknessMap,Ee=!!y.gradientMap,Fe=!!y.alphaMap,pe=y.alphaTest>0,se=!!y.alphaHash,Ce=!!y.extensions;let it=rr;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(it=n.toneMapping);const It={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:z,defines:y.defines,customVertexShaderID:re,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:be,batchingColor:be&&D._colorsTexture!==null,instancing:ve,instancingColor:ve&&D.instanceColor!==null,instancingMorph:ve&&D.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:os,alphaToCoverage:!!y.alphaToCoverage,map:Qe,matcap:Ge,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:Ne,bumpMap:Ve,normalMap:Me,displacementMap:m&&tt,emissiveMap:ue,normalMapObjectSpace:Me&&y.normalMapType===wp,normalMapTangentSpace:Me&&y.normalMapType===wh,metalnessMap:Je,roughnessMap:pt,anisotropy:bt,anisotropyMap:ne,clearcoat:I,clearcoatMap:We,clearcoatNormalMap:we,clearcoatRoughnessMap:He,dispersion:A,iridescence:q,iridescenceMap:ke,iridescenceThicknessMap:ye,sheen:te,sheenColorMap:De,sheenRoughnessMap:nt,specularMap:Be,specularColorMap:Re,specularIntensityMap:Ye,transmission:he,transmissionMap:B,thicknessMap:_e,gradientMap:Ee,opaque:y.transparent===!1&&y.blending===ns&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:pe,alphaHash:se,combine:y.combine,mapUv:Qe&&S(y.map.channel),aoMapUv:et&&S(y.aoMap.channel),lightMapUv:Ne&&S(y.lightMap.channel),bumpMapUv:Ve&&S(y.bumpMap.channel),normalMapUv:Me&&S(y.normalMap.channel),displacementMapUv:tt&&S(y.displacementMap.channel),emissiveMapUv:ue&&S(y.emissiveMap.channel),metalnessMapUv:Je&&S(y.metalnessMap.channel),roughnessMapUv:pt&&S(y.roughnessMap.channel),anisotropyMapUv:ne&&S(y.anisotropyMap.channel),clearcoatMapUv:We&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:we&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:De&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:nt&&S(y.sheenRoughnessMap.channel),specularMapUv:Be&&S(y.specularMap.channel),specularColorMapUv:Re&&S(y.specularColorMap.channel),specularIntensityMapUv:Ye&&S(y.specularIntensityMap.channel),transmissionMapUv:B&&S(y.transmissionMap.channel),thicknessMapUv:_e&&S(y.thicknessMap.channel),alphaMapUv:Fe&&S(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Me||bt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Qe||Fe),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:V,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Qe&&y.map.isVideoTexture===!0&&Et.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:ue&&y.emissiveMap.isVideoTexture===!0&&Et.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Qt,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ce&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&y.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)b.push(T),b.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(x(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const b=_[y.type];let T;if(b){const R=di[b];T=Bp.clone(R.uniforms)}else T=y.uniforms;return T}function M(y,b){let T;for(let R=0,D=u.length;R<D;R++){const O=u[R];if(O.cacheKey===b){T=O,++T.usedTimes;break}}return T===void 0&&(T=new k_(n,b,y,s),u.push(T)),T}function w(y){if(--y.usedTimes===0){const b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:C}}function W_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function X_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ed(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Td(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,m,f,_,S,d){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:m,material:f,groupOrder:_,renderOrder:h.renderOrder,z:S,group:d},n[e]=p):(p.id=h.id,p.object=h,p.geometry=m,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=S,p.group=d),e++,p}function o(h,m,f,_,S,d){const p=a(h,m,f,_,S,d);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,m,f,_,S,d){const p=a(h,m,f,_,S,d);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,m){t.length>1&&t.sort(h||X_),i.length>1&&i.sort(m||Ed),r.length>1&&r.sort(m||Ed)}function u(){for(let h=e,m=n.length;h<m;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function q_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Td,n.set(i,[a])):r>=s.length?(a=new Td,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function j_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new rt};break;case"SpotLight":t={position:new F,direction:new F,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Y_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Z_=0;function J_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function K_(n){const e=new j_,t=Y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new Dt,a=new Dt;function o(c){let u=0,h=0,m=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,_=0,S=0,d=0,p=0,x=0,g=0,v=0,M=0,w=0,E=0;c.sort(J_);for(let y=0,b=c.length;y<b;y++){const T=c[y],R=T.color,D=T.intensity,O=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=R.r*D,h+=R.g*D,m+=R.b*D;else if(T.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(T.sh.coefficients[N],D);E++}else if(T.isDirectionalLight){const N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,k=t.get(T);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=T.shadow.matrix,x++}i.directional[f]=N,f++}else if(T.isSpotLight){const N=e.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(R).multiplyScalar(D),N.distance=O,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,i.spot[S]=N;const j=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,j.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[S]=j.matrix,T.castShadow){const k=t.get(T);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,i.spotShadow[S]=k,i.spotShadowMap[S]=L,v++}S++}else if(T.isRectAreaLight){const N=e.get(T);N.color.copy(R).multiplyScalar(D),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),i.rectArea[d]=N,d++}else if(T.isPointLight){const N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){const j=T.shadow,k=t.get(T);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,i.pointShadow[_]=k,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=T.shadow.matrix,g++}i.point[_]=N,_++}else if(T.isHemisphereLight){const N=e.get(T);N.skyColor.copy(T.color).multiplyScalar(D),N.groundColor.copy(T.groundColor).multiplyScalar(D),i.hemi[p]=N,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const C=i.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==S||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==g||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=S,i.rectArea.length=d,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,C.directionalLength=f,C.pointLength=_,C.spotLength=S,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=g,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=E,i.version=Z_++)}function l(c,u){let h=0,m=0,f=0,_=0,S=0;const d=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const g=c[p];if(g.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),h++}else if(g.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),f++}else if(g.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(d),a.identity(),s.copy(g.matrixWorld),s.premultiply(d),a.extractRotation(s),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const v=i.point[m];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(d),m++}else if(g.isHemisphereLight){const v=i.hemi[S];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(d),S++}}}return{setup:o,setupView:l,state:i}}function Ad(n){const e=new K_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function $_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ad(n),e.set(r,[o])):s>=a.length?(o=new Ad(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`;function ty(n,e,t){let i=new wc;const r=new Ae,s=new Ae,a=new jt,o=new em({depthPacking:bp}),l=new tm,c={},u=t.maxTextureSize,h={[or]:Yt,[Yt]:or,[Qt]:Qt},m=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Q_,fragmentShader:ey}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const _=new At;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Mt(_,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(w,E,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Oi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=p!==Li&&this.type===Li,O=p===Li&&this.type!==Li;for(let L=0,N=w.length;L<N;L++){const j=w[L],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const $=k.getFrameExtents();if(r.multiply($),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,k.mapSize.y=s.y)),k.map===null||D===!0||O===!0){const X=this.type!==Li?{minFilter:Bn,magFilter:Bn}:{};k.map!==null&&k.map.dispose(),k.map=new Ur(r.x,r.y,X),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const ae=k.getViewportCount();for(let X=0;X<ae;X++){const V=k.getViewport(X);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),R.viewport(a),k.updateMatrices(j,X),i=k.getFrustum(),v(E,C,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===Li&&x(k,C),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(y,b,T)};function x(w,E){const C=e.update(S);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ur(r.x,r.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,C,m,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,C,f,S,null)}function g(w,E,C,y){let b=null;const T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)b=T;else if(b=C.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const R=b.uuid,D=E.uuid;let O=c[R];O===void 0&&(O={},c[R]=O);let L=O[D];L===void 0&&(L=b.clone(),O[D]=L,E.addEventListener("dispose",M)),b=L}if(b.visible=E.visible,b.wireframe=E.wireframe,y===Li?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const R=n.properties.get(b);R.light=C}return b}function v(w,E,C,y,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Li)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const D=e.update(w),O=w.material;if(Array.isArray(O)){const L=D.groups;for(let N=0,j=L.length;N<j;N++){const k=L[N],$=O[k.materialIndex];if($&&$.visible){const ae=g(w,$,y,b);w.onBeforeShadow(n,w,E,C,D,ae,k),n.renderBufferDirect(C,null,D,ae,w,k),w.onAfterShadow(n,w,E,C,D,ae,k)}}}else if(O.visible){const L=g(w,O,y,b);w.onBeforeShadow(n,w,E,C,D,L,null),n.renderBufferDirect(C,null,D,L,w,null),w.onAfterShadow(n,w,E,C,D,L,null)}}const R=w.children;for(let D=0,O=R.length;D<O;D++)v(R[D],E,C,y,b)}function M(w){w.target.removeEventListener("dispose",M);for(const C in c){const y=c[C],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const ny={[gl]:Ba,[vl]:yl,[xl]:Ml,[Lr]:_l,[Ba]:gl,[yl]:vl,[Ml]:xl,[_l]:Lr};function iy(n,e){function t(){let B=!1;const _e=new jt;let Ee=null;const Fe=new jt(0,0,0,0);return{setMask:function(pe){Ee!==pe&&!B&&(n.colorMask(pe,pe,pe,pe),Ee=pe)},setLocked:function(pe){B=pe},setClear:function(pe,se,Ce,it,It){It===!0&&(pe*=it,se*=it,Ce*=it),_e.set(pe,se,Ce,it),Fe.equals(_e)===!1&&(n.clearColor(pe,se,Ce,it),Fe.copy(_e))},reset:function(){B=!1,Ee=null,Fe.set(-1,0,0,0)}}}function i(){let B=!1,_e=!1,Ee=null,Fe=null,pe=null;return{setReversed:function(se){if(_e!==se){const Ce=e.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),_e=se;const it=pe;pe=null,this.setClear(it)}},getReversed:function(){return _e},setTest:function(se){se?Q(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(se){Ee!==se&&!B&&(n.depthMask(se),Ee=se)},setFunc:function(se){if(_e&&(se=ny[se]),Fe!==se){switch(se){case gl:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case xl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Fe=se}},setLocked:function(se){B=se},setClear:function(se){pe!==se&&(_e&&(se=1-se),n.clearDepth(se),pe=se)},reset:function(){B=!1,Ee=null,Fe=null,pe=null,_e=!1}}}function r(){let B=!1,_e=null,Ee=null,Fe=null,pe=null,se=null,Ce=null,it=null,It=null;return{setTest:function(wt){B||(wt?Q(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(wt){_e!==wt&&!B&&(n.stencilMask(wt),_e=wt)},setFunc:function(wt,zn,Jt){(Ee!==wt||Fe!==zn||pe!==Jt)&&(n.stencilFunc(wt,zn,Jt),Ee=wt,Fe=zn,pe=Jt)},setOp:function(wt,zn,Jt){(se!==wt||Ce!==zn||it!==Jt)&&(n.stencilOp(wt,zn,Jt),se=wt,Ce=zn,it=Jt)},setLocked:function(wt){B=wt},setClear:function(wt){It!==wt&&(n.clearStencil(wt),It=wt)},reset:function(){B=!1,_e=null,Ee=null,Fe=null,pe=null,se=null,Ce=null,it=null,It=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},m=new WeakMap,f=[],_=null,S=!1,d=null,p=null,x=null,g=null,v=null,M=null,w=null,E=new rt(0,0,0),C=0,y=!1,b=null,T=null,R=null,D=null,O=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,j=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=j>=2);let $=null,ae={};const X=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),ee=new jt().fromArray(X),z=new jt().fromArray(V);function re(B,_e,Ee,Fe){const pe=new Uint8Array(4),se=n.createTexture();n.bindTexture(B,se),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<Ee;Ce++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Fe,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(_e+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return se}const Y={};Y[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Lr),Ve(!1),Me(Gu),Q(n.CULL_FACE),et(Oi);function Q(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function ge(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ve(B,_e){return h[B]!==_e?(n.bindFramebuffer(B,_e),h[B]=_e,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=_e),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function be(B,_e){let Ee=f,Fe=!1;if(B){Ee=m.get(_e),Ee===void 0&&(Ee=[],m.set(_e,Ee));const pe=B.textures;if(Ee.length!==pe.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ce=pe.length;se<Ce;se++)Ee[se]=n.COLOR_ATTACHMENT0+se;Ee.length=pe.length,Fe=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,Fe=!0);Fe&&n.drawBuffers(Ee)}function Qe(B){return _!==B?(n.useProgram(B),_=B,!0):!1}const Ge={[Er]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};Ge[$d]=n.MIN,Ge[Qd]=n.MAX;const U={[ep]:n.ZERO,[ph]:n.ONE,[tp]:n.SRC_COLOR,[ml]:n.SRC_ALPHA,[op]:n.SRC_ALPHA_SATURATE,[sp]:n.DST_COLOR,[ip]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[ka]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[cp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[hp]:n.ONE_MINUS_CONSTANT_ALPHA};function et(B,_e,Ee,Fe,pe,se,Ce,it,It,wt){if(B===Oi){S===!0&&(ge(n.BLEND),S=!1);return}if(S===!1&&(Q(n.BLEND),S=!0),B!==dh){if(B!==d||wt!==y){if((p!==Er||v!==Er)&&(n.blendEquation(n.FUNC_ADD),p=Er,v=Er),wt)switch(B){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,g=null,M=null,w=null,E.set(0,0,0),C=0,d=B,y=wt}return}pe=pe||_e,se=se||Ee,Ce=Ce||Fe,(_e!==p||pe!==v)&&(n.blendEquationSeparate(Ge[_e],Ge[pe]),p=_e,v=pe),(Ee!==x||Fe!==g||se!==M||Ce!==w)&&(n.blendFuncSeparate(U[Ee],U[Fe],U[se],U[Ce]),x=Ee,g=Fe,M=se,w=Ce),(it.equals(E)===!1||It!==C)&&(n.blendColor(it.r,it.g,it.b,It),E.copy(it),C=It),d=B,y=!1}function Ne(B,_e){B.side===Qt?ge(n.CULL_FACE):Q(n.CULL_FACE);let Ee=B.side===Yt;_e&&(Ee=!Ee),Ve(Ee),B.blending===ns&&B.transparent===!1?et(Oi):et(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const Fe=B.stencilWrite;o.setTest(Fe),Fe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ue(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function Me(B){B!==jd?(Q(n.CULL_FACE),B!==T&&(B===Gu?n.cullFace(n.BACK):B===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),T=B}function tt(B){B!==R&&(N&&n.lineWidth(B),R=B)}function ue(B,_e,Ee){B?(Q(n.POLYGON_OFFSET_FILL),(D!==_e||O!==Ee)&&(n.polygonOffset(_e,Ee),D=_e,O=Ee)):ge(n.POLYGON_OFFSET_FILL)}function Je(B){B?Q(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function pt(B){B===void 0&&(B=n.TEXTURE0+L-1),$!==B&&(n.activeTexture(B),$=B)}function bt(B,_e,Ee){Ee===void 0&&($===null?Ee=n.TEXTURE0+L-1:Ee=$);let Fe=ae[Ee];Fe===void 0&&(Fe={type:void 0,texture:void 0},ae[Ee]=Fe),(Fe.type!==B||Fe.texture!==_e)&&($!==Ee&&(n.activeTexture(Ee),$=Ee),n.bindTexture(B,_e||Y[B]),Fe.type=B,Fe.texture=_e)}function I(){const B=ae[$];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(B){ee.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ee.copy(B))}function nt(B){z.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),z.copy(B))}function Be(B,_e){let Ee=c.get(_e);Ee===void 0&&(Ee=new WeakMap,c.set(_e,Ee));let Fe=Ee.get(B);Fe===void 0&&(Fe=n.getUniformBlockIndex(_e,B.name),Ee.set(B,Fe))}function Re(B,_e){const Fe=c.get(_e).get(B);l.get(_e)!==Fe&&(n.uniformBlockBinding(_e,Fe,B.__bindingPointIndex),l.set(_e,Fe))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},$=null,ae={},h={},m=new WeakMap,f=[],_=null,S=!1,d=null,p=null,x=null,g=null,v=null,M=null,w=null,E=new rt(0,0,0),C=0,y=!1,b=null,T=null,R=null,D=null,O=null,ee.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:ge,bindFramebuffer:ve,drawBuffers:be,useProgram:Qe,setBlending:et,setMaterial:Ne,setFlipSided:Ve,setCullFace:Me,setLineWidth:tt,setPolygonOffset:ue,setScissorTest:Je,activeTexture:pt,bindTexture:bt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:ke,texImage3D:ye,updateUBOMapping:Be,uniformBlockBinding:Re,texStorage2D:we,texStorage3D:He,texSubImage2D:te,texSubImage3D:he,compressedTexSubImage2D:ne,compressedTexSubImage3D:We,scissor:De,viewport:nt,reset:Ye}}function ry(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap;let h;const m=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,A){return f?new OffscreenCanvas(I,A):Xa("canvas")}function S(I,A,q){let te=1;const he=bt(I);if((he.width>q||he.height>q)&&(te=q/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ne=Math.floor(te*he.width),We=Math.floor(te*he.height);h===void 0&&(h=_(ne,We));const we=A?_(ne,We):h;return we.width=ne,we.height=We,we.getContext("2d").drawImage(I,0,0,ne,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ne+"x"+We+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function d(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(I,A,q,te,he=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=A;if(A===n.RED&&(q===n.FLOAT&&(ne=n.R32F),q===n.HALF_FLOAT&&(ne=n.R16F),q===n.UNSIGNED_BYTE&&(ne=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.R8UI),q===n.UNSIGNED_SHORT&&(ne=n.R16UI),q===n.UNSIGNED_INT&&(ne=n.R32UI),q===n.BYTE&&(ne=n.R8I),q===n.SHORT&&(ne=n.R16I),q===n.INT&&(ne=n.R32I)),A===n.RG&&(q===n.FLOAT&&(ne=n.RG32F),q===n.HALF_FLOAT&&(ne=n.RG16F),q===n.UNSIGNED_BYTE&&(ne=n.RG8)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RG8UI),q===n.UNSIGNED_SHORT&&(ne=n.RG16UI),q===n.UNSIGNED_INT&&(ne=n.RG32UI),q===n.BYTE&&(ne=n.RG8I),q===n.SHORT&&(ne=n.RG16I),q===n.INT&&(ne=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),q===n.UNSIGNED_INT&&(ne=n.RGB32UI),q===n.BYTE&&(ne=n.RGB8I),q===n.SHORT&&(ne=n.RGB16I),q===n.INT&&(ne=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),q===n.UNSIGNED_INT&&(ne=n.RGBA32UI),q===n.BYTE&&(ne=n.RGBA8I),q===n.SHORT&&(ne=n.RGBA16I),q===n.INT&&(ne=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),A===n.RGBA){const We=he?Ha:Et.getTransfer(te);q===n.FLOAT&&(ne=n.RGBA32F),q===n.HALF_FLOAT&&(ne=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ne=We===Ut?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(I,A){let q;return I?A===null||A===Dr||A===qs?q=n.DEPTH24_STENCIL8:A===gi?q=n.DEPTH32F_STENCIL8:A===Xs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Dr||A===qs?q=n.DEPTH_COMPONENT24:A===gi?q=n.DEPTH_COMPONENT32F:A===Xs&&(q=n.DEPTH_COMPONENT16),q}function M(I,A){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bn&&I.minFilter!==Un?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){const A=I.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&u.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),b(A)}function C(I){const A=i.get(I);if(A.__webglInit===void 0)return;const q=I.source,te=m.get(q);if(te){const he=te[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&y(I),Object.keys(te).length===0&&m.delete(q)}i.remove(I)}function y(I){const A=i.get(I);n.deleteTexture(A.__webglTexture);const q=I.source,te=m.get(q);delete te[A.__cacheKey],a.memory.textures--}function b(I){const A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let he=0;he<A.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(A.__webglFramebuffer[te][he]);else n.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)n.deleteFramebuffer(A.__webglFramebuffer[te]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=I.textures;for(let te=0,he=q.length;te<he;te++){const ne=i.get(q[te]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(q[te])}i.remove(I)}let T=0;function R(){T=0}function D(){const I=T;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),T+=1,I}function O(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function L(I,A){const q=i.get(I);if(I.isVideoTexture&&Je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,I,A);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function N(I,A){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function j(I,A){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,A);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function k(I,A){const q=i.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}const $={[cr]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[Va]:n.MIRRORED_REPEAT},ae={[Bn]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},X={[Ep]:n.NEVER,[Lp]:n.ALWAYS,[Tp]:n.LESS,[Eh]:n.LEQUAL,[Ap]:n.EQUAL,[Pp]:n.GEQUAL,[Rp]:n.GREATER,[Cp]:n.NOTEQUAL};function V(I,A){if(A.type===gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Un||A.magFilter===sl||A.magFilter===wa||A.magFilter===ir||A.minFilter===Un||A.minFilter===sl||A.minFilter===wa||A.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,$[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ae[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bn||A.minFilter!==wa&&A.minFilter!==ir||A.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ee(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));const te=A.source;let he=m.get(te);he===void 0&&(he={},m.set(te,he));const ne=O(A);if(ne!==I.__cacheKey){he[ne]===void 0&&(he[ne]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),he[ne].usedTimes++;const We=he[I.__cacheKey];We!==void 0&&(he[I.__cacheKey].usedTimes--,We.usedTimes===0&&y(A)),I.__cacheKey=ne,I.__webglTexture=he[ne].texture}return q}function z(I,A,q){return Math.floor(Math.floor(I/q)/A)}function re(I,A,q,te){const ne=I.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,te,A.data);else{ne.sort((ye,De)=>ye.start-De.start);let We=0;for(let ye=1;ye<ne.length;ye++){const De=ne[We],nt=ne[ye],Be=De.start+De.count,Re=z(nt.start,A.width,4),Ye=z(De.start,A.width,4);nt.start<=Be+1&&Re===Ye&&z(nt.start+nt.count-1,A.width,4)===Re?De.count=Math.max(De.count,nt.start+nt.count-De.start):(++We,ne[We]=nt)}ne.length=We+1;const we=n.getParameter(n.UNPACK_ROW_LENGTH),He=n.getParameter(n.UNPACK_SKIP_PIXELS),ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ye=0,De=ne.length;ye<De;ye++){const nt=ne[ye],Be=Math.floor(nt.start/4),Re=Math.ceil(nt.count/4),Ye=Be%A.width,B=Math.floor(Be/A.width),_e=Re,Ee=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,Ye,B,_e,Ee,q,te,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,we),n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function Y(I,A,q){let te=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=n.TEXTURE_3D);const he=ee(I,A),ne=A.source;t.bindTexture(te,I.__webglTexture,n.TEXTURE0+q);const We=i.get(ne);if(ne.version!==We.__version||he===!0){t.activeTexture(n.TEXTURE0+q);const we=Et.getPrimaries(Et.workingColorSpace),He=A.colorSpace===er?null:Et.getPrimaries(A.colorSpace),ke=A.colorSpace===er||we===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ye=S(A.image,!1,r.maxTextureSize);ye=pt(A,ye);const De=s.convert(A.format,A.colorSpace),nt=s.convert(A.type);let Be=g(A.internalFormat,De,nt,A.colorSpace,A.isVideoTexture);V(te,A);let Re;const Ye=A.mipmaps,B=A.isVideoTexture!==!0,_e=We.__version===void 0||he===!0,Ee=ne.dataReady,Fe=M(A,ye);if(A.isDepthTexture)Be=v(A.format===Ys,A.type),_e&&(B?t.texStorage2D(n.TEXTURE_2D,1,Be,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,Be,ye.width,ye.height,0,De,nt,null));else if(A.isDataTexture)if(Ye.length>0){B&&_e&&t.texStorage2D(n.TEXTURE_2D,Fe,Be,Ye[0].width,Ye[0].height);for(let pe=0,se=Ye.length;pe<se;pe++)Re=Ye[pe],B?Ee&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,De,nt,Re.data):t.texImage2D(n.TEXTURE_2D,pe,Be,Re.width,Re.height,0,De,nt,Re.data);A.generateMipmaps=!1}else B?(_e&&t.texStorage2D(n.TEXTURE_2D,Fe,Be,ye.width,ye.height),Ee&&re(A,ye,De,nt)):t.texImage2D(n.TEXTURE_2D,0,Be,ye.width,ye.height,0,De,nt,ye.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,Be,Ye[0].width,Ye[0].height,ye.depth);for(let pe=0,se=Ye.length;pe<se;pe++)if(Re=Ye[pe],A.format!==Yn)if(De!==null)if(B){if(Ee)if(A.layerUpdates.size>0){const Ce=rd(Re.width,Re.height,A.format,A.type);for(const it of A.layerUpdates){const It=Re.data.subarray(it*Ce/Re.data.BYTES_PER_ELEMENT,(it+1)*Ce/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,it,Re.width,Re.height,1,De,It)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,ye.depth,De,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Be,Re.width,Re.height,ye.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,ye.depth,De,nt,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Be,Re.width,Re.height,ye.depth,0,De,nt,Re.data)}else{B&&_e&&t.texStorage2D(n.TEXTURE_2D,Fe,Be,Ye[0].width,Ye[0].height);for(let pe=0,se=Ye.length;pe<se;pe++)Re=Ye[pe],A.format!==Yn?De!==null?B?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,De,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Ee&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,De,nt,Re.data):t.texImage2D(n.TEXTURE_2D,pe,Be,Re.width,Re.height,0,De,nt,Re.data)}else if(A.isDataArrayTexture)if(B){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,Be,ye.width,ye.height,ye.depth),Ee)if(A.layerUpdates.size>0){const pe=rd(ye.width,ye.height,A.format,A.type);for(const se of A.layerUpdates){const Ce=ye.data.subarray(se*pe/ye.data.BYTES_PER_ELEMENT,(se+1)*pe/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ye.width,ye.height,1,De,nt,Ce)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,De,nt,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ye.width,ye.height,ye.depth,0,De,nt,ye.data);else if(A.isData3DTexture)B?(_e&&t.texStorage3D(n.TEXTURE_3D,Fe,Be,ye.width,ye.height,ye.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,De,nt,ye.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ye.width,ye.height,ye.depth,0,De,nt,ye.data);else if(A.isFramebufferTexture){if(_e)if(B)t.texStorage2D(n.TEXTURE_2D,Fe,Be,ye.width,ye.height);else{let pe=ye.width,se=ye.height;for(let Ce=0;Ce<Fe;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Be,pe,se,0,De,nt,null),pe>>=1,se>>=1}}else if(Ye.length>0){if(B&&_e){const pe=bt(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Fe,Be,pe.width,pe.height)}for(let pe=0,se=Ye.length;pe<se;pe++)Re=Ye[pe],B?Ee&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,De,nt,Re):t.texImage2D(n.TEXTURE_2D,pe,Be,De,nt,Re);A.generateMipmaps=!1}else if(B){if(_e){const pe=bt(ye);t.texStorage2D(n.TEXTURE_2D,Fe,Be,pe.width,pe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,nt,ye)}else t.texImage2D(n.TEXTURE_2D,0,Be,De,nt,ye);d(A)&&p(te),We.__version=ne.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Q(I,A,q){if(A.image.length!==6)return;const te=ee(I,A),he=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);const ne=i.get(he);if(he.version!==ne.__version||te===!0){t.activeTexture(n.TEXTURE0+q);const We=Et.getPrimaries(Et.workingColorSpace),we=A.colorSpace===er?null:Et.getPrimaries(A.colorSpace),He=A.colorSpace===er||We===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);const ke=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,De=[];for(let se=0;se<6;se++)!ke&&!ye?De[se]=S(A.image[se],!0,r.maxCubemapSize):De[se]=ye?A.image[se].image:A.image[se],De[se]=pt(A,De[se]);const nt=De[0],Be=s.convert(A.format,A.colorSpace),Re=s.convert(A.type),Ye=g(A.internalFormat,Be,Re,A.colorSpace),B=A.isVideoTexture!==!0,_e=ne.__version===void 0||te===!0,Ee=he.dataReady;let Fe=M(A,nt);V(n.TEXTURE_CUBE_MAP,A);let pe;if(ke){B&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Ye,nt.width,nt.height);for(let se=0;se<6;se++){pe=De[se].mipmaps;for(let Ce=0;Ce<pe.length;Ce++){const it=pe[Ce];A.format!==Yn?Be!==null?B?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,it.width,it.height,Be,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Ye,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,it.width,it.height,Be,Re,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Ye,it.width,it.height,0,Be,Re,it.data)}}}else{if(pe=A.mipmaps,B&&_e){pe.length>0&&Fe++;const se=bt(De[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Ye,se.width,se.height)}for(let se=0;se<6;se++)if(ye){B?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,De[se].width,De[se].height,Be,Re,De[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,De[se].width,De[se].height,0,Be,Re,De[se].data);for(let Ce=0;Ce<pe.length;Ce++){const It=pe[Ce].image[se].image;B?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,It.width,It.height,Be,Re,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Ye,It.width,It.height,0,Be,Re,It.data)}}else{B?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Be,Re,De[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,Be,Re,De[se]);for(let Ce=0;Ce<pe.length;Ce++){const it=pe[Ce];B?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,Be,Re,it.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Ye,Be,Re,it.image[se])}}}d(A)&&p(n.TEXTURE_CUBE_MAP),ne.__version=he.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ge(I,A,q,te,he,ne){const We=s.convert(q.format,q.colorSpace),we=s.convert(q.type),He=g(q.internalFormat,We,we,q.colorSpace),ke=i.get(A),ye=i.get(q);if(ye.__renderTarget=A,!ke.__hasExternalTextures){const De=Math.max(1,A.width>>ne),nt=Math.max(1,A.height>>ne);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ne,He,De,nt,A.depth,0,We,we,null):t.texImage2D(he,ne,He,De,nt,0,We,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ue(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,he,ye.__webglTexture,0,tt(A)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,he,ye.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){const te=A.depthTexture,he=te&&te.isDepthTexture?te.type:null,ne=v(A.stencilBuffer,he),We=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=tt(A);ue(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,ne,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,ne,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ne,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,I)}else{const te=A.textures;for(let he=0;he<te.length;he++){const ne=te[he],We=s.convert(ne.format,ne.colorSpace),we=s.convert(ne.type),He=g(ne.internalFormat,We,we,ne.colorSpace),ke=tt(A);q&&ue(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,He,A.width,A.height):ue(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,He,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,He,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);const he=te.__webglTexture,ne=tt(A);if(A.depthTexture.format===js)ue(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(A.depthTexture.format===Ys)ue(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Qe(I){const A=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const te=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){const he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=te}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const te=I.texture.mipmaps;te&&te.length>0?be(A.__webglFramebuffer[0],I):be(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=n.createRenderbuffer(),ve(A.__webglDepthbuffer[te],I,!1);else{const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ne)}}else{const te=I.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ve(A.__webglDepthbuffer,I,!1);else{const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(I,A,q){const te=i.get(I);A!==void 0&&ge(te.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Qe(I)}function U(I){const A=I.texture,q=i.get(I),te=i.get(A);I.addEventListener("dispose",E);const he=I.textures,ne=I.isWebGLCubeRenderTarget===!0,We=he.length>1;if(We||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=A.version,a.memory.textures++),ne){q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[we]=[];for(let He=0;He<A.mipmaps.length;He++)q.__webglFramebuffer[we][He]=n.createFramebuffer()}else q.__webglFramebuffer[we]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let we=0;we<A.mipmaps.length;we++)q.__webglFramebuffer[we]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(We)for(let we=0,He=he.length;we<He;we++){const ke=i.get(he[we]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ue(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let we=0;we<he.length;we++){const He=he[we];q.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[we]);const ke=s.convert(He.format,He.colorSpace),ye=s.convert(He.type),De=g(He.internalFormat,ke,ye,He.colorSpace,I.isXRRenderTarget===!0),nt=tt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,De,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,q.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),V(n.TEXTURE_CUBE_MAP,A);for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0)for(let He=0;He<A.mipmaps.length;He++)ge(q.__webglFramebuffer[we][He],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,He);else ge(q.__webglFramebuffer[we],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);d(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let we=0,He=he.length;we<He;we++){const ke=he[we],ye=i.get(ke);let De=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(De=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(De,ye.__webglTexture),V(De,ke),ge(q.__webglFramebuffer,I,ke,n.COLOR_ATTACHMENT0+we,De,0),d(ke)&&p(De)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,te.__webglTexture),V(we,A),A.mipmaps&&A.mipmaps.length>0)for(let He=0;He<A.mipmaps.length;He++)ge(q.__webglFramebuffer[He],I,A,n.COLOR_ATTACHMENT0,we,He);else ge(q.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,we,0);d(A)&&p(we),t.unbindTexture()}I.depthBuffer&&Qe(I)}function et(I){const A=I.textures;for(let q=0,te=A.length;q<te;q++){const he=A[q];if(d(he)){const ne=x(I),We=i.get(he).__webglTexture;t.bindTexture(ne,We),p(ne),t.unbindTexture()}}}const Ne=[],Ve=[];function Me(I){if(I.samples>0){if(ue(I)===!1){const A=I.textures,q=I.width,te=I.height;let he=n.COLOR_BUFFER_BIT;const ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(I),we=A.length>1;if(we)for(let ke=0;ke<A.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);const He=I.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ke=0;ke<A.length;ke++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[ke]);const ye=i.get(A[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,q,te,0,0,q,te,he,n.NEAREST),l===!0&&(Ne.length=0,Ve.length=0,Ne.push(n.COLOR_ATTACHMENT0+ke),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ne.push(ne),Ve.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let ke=0;ke<A.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,We.__webglColorRenderbuffer[ke]);const ye=i.get(A[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function tt(I){return Math.min(r.maxSamples,I.samples)}function ue(I){const A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Je(I){const A=a.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function pt(I,A){const q=I.colorSpace,te=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==os&&q!==er&&(Et.getTransfer(q)===Ut?(te!==Yn||he!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=Ge,this.setupRenderTarget=U,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ue}function fm(n,e){function t(i,r=er){let s;const a=Et.getTransfer(r);if(i===yi)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return n.BYTE;if(i===xh)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===Mh)return n.ALPHA;if(i===Sh)return n.RGB;if(i===Yn)return n.RGBA;if(i===js)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===so)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===Aa||i===Ra||i===Ca||i===Pa)if(a===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===El||i===Tl||i===Al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Cl||i===Pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rl||i===Cl)return a===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ll||i===Dl||i===Il||i===Ul||i===Nl||i===Fl||i===zl||i===Ol||i===kl||i===Bl||i===Vl||i===Hl||i===Gl||i===Wl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ll)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wl)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xl||i===ql||i===jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xl)return a===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`;class oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Fh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bn({vertexShader:sy,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ly extends ms{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,f=null,_=null;const S=typeof XRWebGLBinding<"u",d=new oy,p={},x=t.getContextAttributes();let g=null,v=null;const M=[],w=[],E=new Ae;let C=null;const y=new qn;y.viewport=new jt;const b=new qn;b.viewport=new jt;const T=[y,b],R=new am;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=M[Y];return Q===void 0&&(Q=new al,M[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=M[Y];return Q===void 0&&(Q=new al,M[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=M[Y];return Q===void 0&&(Q=new al,M[Y]=Q),Q.getHandSpace()};function L(Y){const Q=w.indexOf(Y.inputSource);if(Q===-1)return;const ge=M[Q];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||a),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",j);for(let Y=0;Y<M.length;Y++){const Q=w[Y];Q!==null&&(w[Y]=null,M[Y].disconnect(Q))}D=null,O=null,d.reset();for(const Y in p)delete p[Y];e.setRenderTarget(g),f=null,m=null,h=null,r=null,v=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",N),r.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ve=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=x.stencil?Ys:js,ve=x.stencil?qs:Dr);const Qe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),m=h.createProjectionLayer(Qe),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new Ur(m.textureWidth,m.textureHeight,{format:Yn,type:yi,depthTexture:new Nh(m.textureWidth,m.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ur(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(Y){for(let Q=0;Q<Y.removed.length;Q++){const ge=Y.removed[Q],ve=w.indexOf(ge);ve>=0&&(w[ve]=null,M[ve].disconnect(ge))}for(let Q=0;Q<Y.added.length;Q++){const ge=Y.added[Q];let ve=w.indexOf(ge);if(ve===-1){for(let Qe=0;Qe<M.length;Qe++)if(Qe>=w.length){w.push(ge),ve=Qe;break}else if(w[Qe]===null){w[Qe]=ge,ve=Qe;break}if(ve===-1)break}const be=M[ve];be&&be.connect(ge)}}const k=new F,$=new F;function ae(Y,Q,ge){k.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(ge.matrixWorld);const ve=k.distanceTo($),be=Q.projectionMatrix.elements,Qe=ge.projectionMatrix.elements,Ge=be[14]/(be[10]-1),U=be[14]/(be[10]+1),et=(be[9]+1)/be[5],Ne=(be[9]-1)/be[5],Ve=(be[8]-1)/be[0],Me=(Qe[8]+1)/Qe[0],tt=Ge*Ve,ue=Ge*Me,Je=ve/(-Ve+Me),pt=Je*-Ve;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pt),Y.translateZ(Je),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const bt=Ge+Je,I=U+Je,A=tt-pt,q=ue+(ve-pt),te=et*U/I*bt,he=Ne*U/I*bt;Y.projectionMatrix.makePerspective(A,q,te,he,bt,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function X(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,ge=Y.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(ge=d.depthFar)),R.near=b.near=y.near=Q,R.far=b.far=y.far=ge,(D!==R.near||O!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,O=R.far),R.layers.mask=Y.layers.mask|6,y.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;const ve=Y.parent,be=R.cameras;X(R,ve);for(let Qe=0;Qe<be.length;Qe++)X(be[Qe],ve);be.length===2?ae(R,y,b):R.projectionMatrix.copy(y.projectionMatrix),V(Y,R,ve)};function V(Y,Q,ge){ge===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Wa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(Y){l=Y,m!==null&&(m.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(Y){return p[Y]};let ee=null;function z(Y,Q){if(u=Q.getViewerPose(c||a),_=Q,u!==null){const ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ve=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,ve=!0);for(let U=0;U<ge.length;U++){const et=ge[U];let Ne=null;if(f!==null)Ne=f.getViewport(et);else{const Me=h.getViewSubImage(m,et);Ne=Me.viewport,U===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let Ve=T[U];Ve===void 0&&(Ve=new qn,Ve.layers.enable(U),Ve.viewport=new jt,T[U]=Ve),Ve.matrix.fromArray(et.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(et.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),U===0&&(R.matrix.copy(Ve.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ve===!0&&R.cameras.push(Ve)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const U=h.getDepthInformation(ge[0]);U&&U.isValid&&U.texture&&d.init(U,r.renderState)}if(be&&be.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<ge.length;U++){const et=ge[U].camera;if(et){let Ne=p[et];Ne||(Ne=new Fh,p[et]=Ne);const Ve=h.getCameraImage(et);Ne.sourceTexture=Ve}}}}for(let ge=0;ge<M.length;ge++){const ve=w[ge],be=M[ge];ve!==null&&be!==void 0&&be.update(ve,Q,c||a)}ee&&ee(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),_=null}const re=new om;re.setAnimationLoop(z),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}}const qr=new Sn,cy=new Dt;function uy(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,kp(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,x,g,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),h(d,p)):p.isMeshPhongMaterial?(s(d,p),u(d,p)):p.isMeshStandardMaterial?(s(d,p),m(d,p),p.isMeshPhysicalMaterial&&f(d,p,v)):p.isMeshMatcapMaterial?(s(d,p),_(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),S(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,x,g):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Yt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Yt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=e.get(p),g=x.envMap,v=x.envMapRotation;g&&(d.envMap.value=g,qr.copy(v),qr.x*=-1,qr.y*=-1,qr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),d.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(qr)),d.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,g){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=g*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function m(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,x){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function S(d,p){const x=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hy(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,g){const v=g.program;i.uniformBlockBinding(x,v)}function c(x,g){let v=r[x.id];v===void 0&&(_(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",d));const M=g.program;i.updateUBOMapping(x,M);const w=e.render.frame;s[x.id]!==w&&(m(x),s[x.id]=w)}function u(x){const g=h();x.__bindingPointIndex=g;const v=n.createBuffer(),M=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,v),v}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){const g=r[x.id],v=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let w=0,E=v.length;w<E;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,b=C.length;y<b;y++){const T=C[y];if(f(T,w,y,M)===!0){const R=T.__offset,D=Array.isArray(T.value)?T.value:[T.value];let O=0;for(let L=0;L<D.length;L++){const N=D[L],j=S(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,R+O,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,g,v,M){const w=x.value,E=g+"_"+v;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{const C=M[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return M[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function _(x){const g=x.uniforms;let v=0;const M=16;for(let E=0,C=g.length;E<C;E++){const y=Array.isArray(g[E])?g[E]:[g[E]];for(let b=0,T=y.length;b<T;b++){const R=y[b],D=Array.isArray(R.value)?R.value:[R.value];for(let O=0,L=D.length;O<L;O++){const N=D[O],j=S(N),k=v%M,$=k%j.boundary,ae=k+$;v+=$,ae!==0&&M-ae<j.storage&&(v+=M-ae),R.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=j.storage}}}const w=v%M;return w>0&&(v+=M-w),x.__size=v,x.__cache={},this}function S(x){const g={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function d(x){const g=x.target;g.removeEventListener("dispose",d);const v=a.indexOf(g.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function p(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class dm{constructor(e={}){const{canvas:t=Ip(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const _=new Uint32Array(4),S=new Int32Array(4);let d=null,p=null;const x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=Tn;let w=0,E=0,C=null,y=-1,b=null;const T=new jt,R=new jt;let D=null;const O=new rt(0);let L=0,N=t.width,j=t.height,k=1,$=null,ae=null;const X=new jt(0,0,N,j),V=new jt(0,0,N,j);let ee=!1;const z=new wc;let re=!1,Y=!1;const Q=new Dt,ge=new F,ve=new jt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function Ge(){return C===null?k:1}let U=i;function et(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pc}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const G="webgl2";if(U=et(G,P),U===null)throw et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ne,Ve,Me,tt,ue,Je,pt,bt,I,A,q,te,he,ne,We,we,He,ke,ye,De,nt,Be,Re,Ye;function B(){Ne=new bx(U),Ne.init(),Be=new fm(U,Ne),Ve=new gx(U,Ne,e,Be),Me=new iy(U,Ne),Ve.reversedDepthBuffer&&m&&Me.buffers.depth.setReversed(!0),tt=new Tx(U),ue=new W_,Je=new ry(U,Ne,Me,ue,Ve,Be,tt),pt=new xx(v),bt=new Sx(v),I=new Dg(U),Re=new px(U,I),A=new wx(U,I,tt,Re),q=new Rx(U,A,I,tt),ye=new Ax(U,Ve,Je),we=new vx(ue),te=new G_(v,pt,bt,Ne,Ve,Re,we),he=new uy(v,ue),ne=new q_,We=new $_(Ne),ke=new dx(v,pt,bt,Me,q,f,l),He=new ty(v,q,Ve),Ye=new hy(U,tt,Ve,Me),De=new mx(U,Ne,tt),nt=new Ex(U,Ne,tt),tt.programs=te.programs,v.capabilities=Ve,v.extensions=Ne,v.properties=ue,v.renderLists=ne,v.shadowMap=He,v.state=Me,v.info=tt}B();const _e=new ly(v,U);this.xr=_e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=Ne.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ne.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(N,j,!1))},this.getSize=function(P){return P.set(N,j)},this.setSize=function(P,G,Z=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,j=G,t.width=Math.floor(P*k),t.height=Math.floor(G*k),Z===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(N*k,j*k).floor()},this.setDrawingBufferSize=function(P,G,Z){N=P,j=G,k=Z,t.width=Math.floor(P*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,G,Z,K){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,G,Z,K),Me.viewport(T.copy(X).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(V)},this.setScissor=function(P,G,Z,K){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,G,Z,K),Me.scissor(R.copy(V).multiplyScalar(k).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){Me.setScissorTest(ee=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Z=!0){let K=0;if(P){let W=!1;if(C!==null){const me=C.texture.format;W=me===yc||me===_c||me===xc}if(W){const me=C.texture.type,Pe=me===yi||me===Dr||me===Xs||me===qs||me===gc||me===vc,Oe=ke.getClearColor(),Ue=ke.getClearAlpha(),Ke=Oe.r,st=Oe.g,Xe=Oe.b;Pe?(_[0]=Ke,_[1]=st,_[2]=Xe,_[3]=Ue,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=Ke,S[1]=st,S[2]=Xe,S[3]=Ue,U.clearBufferiv(U.COLOR,0,S))}else K|=U.COLOR_BUFFER_BIT}G&&(K|=U.DEPTH_BUFFER_BIT),Z&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ke.dispose(),ne.dispose(),We.dispose(),ue.dispose(),pt.dispose(),bt.dispose(),q.dispose(),Re.dispose(),Ye.dispose(),te.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Jt),_e.removeEventListener("sessionend",Wi),Qn.stop()};function Ee(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=tt.autoReset,G=He.enabled,Z=He.autoUpdate,K=He.needsUpdate,W=He.type;B(),tt.autoReset=P,He.enabled=G,He.autoUpdate=Z,He.needsUpdate=K,He.type=W}function pe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function se(P){const G=P.target;G.removeEventListener("dispose",se),Ce(G)}function Ce(P){it(P),ue.remove(P)}function it(P){const G=ue.get(P).programs;G!==void 0&&(G.forEach(function(Z){te.releaseProgram(Z)}),P.isShaderMaterial&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Z,K,W,me){G===null&&(G=be);const Pe=W.isMesh&&W.matrixWorld.determinant()<0,Oe=mo(P,G,Z,K,W);Me.setMaterial(K,Pe);let Ue=Z.index,Ke=1;if(K.wireframe===!0){if(Ue=A.getWireframeAttribute(Z),Ue===void 0)return;Ke=2}const st=Z.drawRange,Xe=Z.attributes.position;let St=st.start*Ke,Pt=(st.start+st.count)*Ke;me!==null&&(St=Math.max(St,me.start*Ke),Pt=Math.min(Pt,(me.start+me.count)*Ke)),Ue!==null?(St=Math.max(St,0),Pt=Math.min(Pt,Ue.count)):Xe!=null&&(St=Math.max(St,0),Pt=Math.min(Pt,Xe.count));const oe=Pt-St;if(oe<0||oe===1/0)return;Re.setup(W,K,Oe,Z,Ue);let le,fe=De;if(Ue!==null&&(le=I.get(Ue),fe=nt,fe.setIndex(le)),W.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*Ge()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(W.isLine){let H=K.linewidth;H===void 0&&(H=1),Me.setLineWidth(H*Ge()),W.isLineSegments?fe.setMode(U.LINES):W.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else W.isPoints?fe.setMode(U.POINTS):W.isSprite&&fe.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)qa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const H=W._multiDrawStarts,xe=W._multiDrawCounts,Ie=W._multiDrawCount,Wt=Ue?I.get(Ue).bytesPerElement:1,on=ue.get(K).currentProgram.getUniforms();for(let $e=0;$e<Ie;$e++)on.setValue(U,"_gl_DrawID",$e),fe.render(H[$e]/Wt,xe[$e])}else if(W.isInstancedMesh)fe.renderInstances(St,oe,W.count);else if(Z.isInstancedBufferGeometry){const H=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xe=Math.min(Z.instanceCount,H);fe.renderInstances(St,oe,xe)}else fe.render(St,oe)};function It(P,G,Z){P.transparent===!0&&P.side===Qt&&P.forceSinglePass===!1?(P.side=Yt,P.needsUpdate=!0,pr(P,G,Z),P.side=or,P.needsUpdate=!0,pr(P,G,Z),P.side=Qt):pr(P,G,Z)}this.compile=function(P,G,Z=null){Z===null&&(Z=P),p=We.get(Z),p.init(G),g.push(p),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),P!==Z&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const K=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const me=W.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){const Oe=me[Pe];It(Oe,Z,W),K.add(Oe)}else It(me,Z,W),K.add(me)}),p=g.pop(),K},this.compileAsync=function(P,G,Z=null){const K=this.compile(P,G,Z);return new Promise(W=>{function me(){if(K.forEach(function(Pe){ue.get(Pe).currentProgram.isReady()&&K.delete(Pe)}),K.size===0){W(P);return}setTimeout(me,10)}Ne.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let wt=null;function zn(P){wt&&wt(P)}function Jt(){Qn.stop()}function Wi(){Qn.start()}const Qn=new om;Qn.setAnimationLoop(zn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(P){wt=P,_e.setAnimationLoop(P),P===null?Qn.stop():Qn.start()},_e.addEventListener("sessionstart",Jt),_e.addEventListener("sessionend",Wi),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,G,C),p=We.get(P,g.length),p.init(G),g.push(p),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(Q,vi,G.reversedDepth),Y=this.localClippingEnabled,re=we.init(this.clippingPlanes,Y),d=ne.get(P,x.length),d.init(),x.push(d),_e.enabled===!0&&_e.isPresenting===!0){const me=v.xr.getDepthSensingMesh();me!==null&&dr(me,G,-1/0,v.sortObjects)}dr(P,G,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort($,ae),Qe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Qe&&ke.addToRenderList(d,P),this.info.render.frame++,re===!0&&we.beginShadows();const Z=p.state.shadowsArray;He.render(Z,P,G),re===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=d.opaque,W=d.transmissive;if(p.setupLights(),G.isArrayCamera){const me=G.cameras;if(W.length>0)for(let Pe=0,Oe=me.length;Pe<Oe;Pe++){const Ue=me[Pe];Xi(K,W,P,Ue)}Qe&&ke.render(P);for(let Pe=0,Oe=me.length;Pe<Oe;Pe++){const Ue=me[Pe];Ei(d,P,Ue,Ue.viewport)}}else W.length>0&&Xi(K,W,P,G),Qe&&ke.render(P),Ei(d,P,G);C!==null&&E===0&&(Je.updateMultisampleRenderTarget(C),Je.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(v,P,G),Re.resetDefaultState(),y=-1,b=null,g.pop(),g.length>0?(p=g[g.length-1],re===!0&&we.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function dr(P,G,Z,K){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||z.intersectsSprite(P)){K&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);const Pe=q.update(P),Oe=P.material;Oe.visible&&d.push(P,Pe,Oe,Z,ve.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||z.intersectsObject(P))){const Pe=q.update(P),Oe=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ve.copy(Pe.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Oe)){const Ue=Pe.groups;for(let Ke=0,st=Ue.length;Ke<st;Ke++){const Xe=Ue[Ke],St=Oe[Xe.materialIndex];St&&St.visible&&d.push(P,Pe,St,Z,ve.z,Xe)}}else Oe.visible&&d.push(P,Pe,Oe,Z,ve.z,null)}}const me=P.children;for(let Pe=0,Oe=me.length;Pe<Oe;Pe++)dr(me[Pe],G,Z,K)}function Ei(P,G,Z,K){const W=P.opaque,me=P.transmissive,Pe=P.transparent;p.setupLightsView(Z),re===!0&&we.setGlobalState(v.clippingPlanes,Z),K&&Me.viewport(T.copy(K)),W.length>0&&Or(W,G,Z),me.length>0&&Or(me,G,Z),Pe.length>0&&Or(Pe,G,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Xi(P,G,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Ur(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?ps:yi,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const me=p.state.transmissionRenderTarget[K.id],Pe=K.viewport||T;me.setSize(Pe.z*v.transmissionResolutionScale,Pe.w*v.transmissionResolutionScale);const Oe=v.getRenderTarget(),Ue=v.getActiveCubeFace(),Ke=v.getActiveMipmapLevel();v.setRenderTarget(me),v.getClearColor(O),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Qe&&ke.render(Z);const st=v.toneMapping;v.toneMapping=rr;const Xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),re===!0&&we.setGlobalState(v.clippingPlanes,K),Or(P,Z,K),Je.updateMultisampleRenderTarget(me),Je.updateRenderTargetMipmap(me),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Pt=0,oe=G.length;Pt<oe;Pt++){const le=G[Pt],fe=le.object,H=le.geometry,xe=le.material,Ie=le.group;if(xe.side===Qt&&fe.layers.test(K.layers)){const Wt=xe.side;xe.side=Yt,xe.needsUpdate=!0,oa(fe,Z,K,H,xe,Ie),xe.side=Wt,xe.needsUpdate=!0,St=!0}}St===!0&&(Je.updateMultisampleRenderTarget(me),Je.updateRenderTargetMipmap(me))}v.setRenderTarget(Oe,Ue,Ke),v.setClearColor(O,L),Xe!==void 0&&(K.viewport=Xe),v.toneMapping=st}function Or(P,G,Z){const K=G.isScene===!0?G.overrideMaterial:null;for(let W=0,me=P.length;W<me;W++){const Pe=P[W],Oe=Pe.object,Ue=Pe.geometry,Ke=Pe.group;let st=Pe.material;st.allowOverride===!0&&K!==null&&(st=K),Oe.layers.test(Z.layers)&&oa(Oe,G,Z,Ue,st,Ke)}}function oa(P,G,Z,K,W,me){P.onBeforeRender(v,G,Z,K,W,me),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(v,G,Z,K,P,me),W.transparent===!0&&W.side===Qt&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,v.renderBufferDirect(Z,G,K,W,P,me),W.side=or,W.needsUpdate=!0,v.renderBufferDirect(Z,G,K,W,P,me),W.side=Qt):v.renderBufferDirect(Z,G,K,W,P,me),P.onAfterRender(v,G,Z,K,W,me)}function pr(P,G,Z){G.isScene!==!0&&(G=be);const K=ue.get(P),W=p.state.lights,me=p.state.shadowsArray,Pe=W.state.version,Oe=te.getParameters(P,W.state,me,G,Z),Ue=te.getProgramCacheKey(Oe);let Ke=K.programs;K.environment=P.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(P.isMeshStandardMaterial?bt:pt).get(P.envMap||K.environment),K.envMapRotation=K.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",se),Ke=new Map,K.programs=Ke);let st=Ke.get(Ue);if(st!==void 0){if(K.currentProgram===st&&K.lightsStateVersion===Pe)return ei(P,Oe),st}else Oe.uniforms=te.getUniforms(P),P.onBeforeCompile(Oe,v),st=te.acquireProgram(Oe,Ue),Ke.set(Ue,st),K.uniforms=Oe.uniforms;const Xe=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=we.uniform),ei(P,Oe),K.needsLights=mr(P),K.lightsStateVersion=Pe,K.needsLights&&(Xe.ambientLightColor.value=W.state.ambient,Xe.lightProbe.value=W.state.probe,Xe.directionalLights.value=W.state.directional,Xe.directionalLightShadows.value=W.state.directionalShadow,Xe.spotLights.value=W.state.spot,Xe.spotLightShadows.value=W.state.spotShadow,Xe.rectAreaLights.value=W.state.rectArea,Xe.ltc_1.value=W.state.rectAreaLTC1,Xe.ltc_2.value=W.state.rectAreaLTC2,Xe.pointLights.value=W.state.point,Xe.pointLightShadows.value=W.state.pointShadow,Xe.hemisphereLights.value=W.state.hemi,Xe.directionalShadowMap.value=W.state.directionalShadowMap,Xe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xe.spotShadowMap.value=W.state.spotShadowMap,Xe.spotLightMatrix.value=W.state.spotLightMatrix,Xe.spotLightMap.value=W.state.spotLightMap,Xe.pointShadowMap.value=W.state.pointShadowMap,Xe.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=st,K.uniformsList=null,st}function Bc(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=ll.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ei(P,G){const Z=ue.get(P);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function mo(P,G,Z,K,W){G.isScene!==!0&&(G=be),Je.resetTextureUnits();const me=G.fog,Pe=K.isMeshStandardMaterial?G.environment:null,Oe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:os,Ue=(K.isMeshStandardMaterial?bt:pt).get(K.envMap||Pe),Ke=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xe=!!Z.morphAttributes.position,St=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color;let oe=rr;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(oe=v.toneMapping);const le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,fe=le!==void 0?le.length:0,H=ue.get(K),xe=p.state.lights;if(re===!0&&(Y===!0||P!==b)){const mt=P===b&&K.id===y;we.setState(K,P,mt)}let Ie=!1;K.version===H.__version?(H.needsLights&&H.lightsStateVersion!==xe.state.version||H.outputColorSpace!==Oe||W.isBatchedMesh&&H.batching===!1||!W.isBatchedMesh&&H.batching===!0||W.isBatchedMesh&&H.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&H.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&H.instancing===!1||!W.isInstancedMesh&&H.instancing===!0||W.isSkinnedMesh&&H.skinning===!1||!W.isSkinnedMesh&&H.skinning===!0||W.isInstancedMesh&&H.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&H.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&H.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&H.instancingMorph===!1&&W.morphTexture!==null||H.envMap!==Ue||K.fog===!0&&H.fog!==me||H.numClippingPlanes!==void 0&&(H.numClippingPlanes!==we.numPlanes||H.numIntersection!==we.numIntersection)||H.vertexAlphas!==Ke||H.vertexTangents!==st||H.morphTargets!==Xe||H.morphNormals!==St||H.morphColors!==Pt||H.toneMapping!==oe||H.morphTargetsCount!==fe)&&(Ie=!0):(Ie=!0,H.__version=K.version);let Wt=H.currentProgram;Ie===!0&&(Wt=pr(K,G,W));let on=!1,$e=!1,at=!1;const qe=Wt.getUniforms(),ot=H.uniforms;if(Me.useProgram(Wt.program)&&(on=!0,$e=!0,at=!0),K.id!==y&&(y=K.id,$e=!0),on||b!==P){Me.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),qe.setValue(U,"projectionMatrix",P.projectionMatrix),qe.setValue(U,"viewMatrix",P.matrixWorldInverse);const Ot=qe.map.cameraPosition;Ot!==void 0&&Ot.setValue(U,ge.setFromMatrixPosition(P.matrixWorld)),Ve.logarithmicDepthBuffer&&qe.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&qe.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,$e=!0,at=!0)}if(W.isSkinnedMesh){qe.setOptional(U,W,"bindMatrix"),qe.setOptional(U,W,"bindMatrixInverse");const mt=W.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),qe.setValue(U,"boneTexture",mt.boneTexture,Je))}W.isBatchedMesh&&(qe.setOptional(U,W,"batchingTexture"),qe.setValue(U,"batchingTexture",W._matricesTexture,Je),qe.setOptional(U,W,"batchingIdTexture"),qe.setValue(U,"batchingIdTexture",W._indirectTexture,Je),qe.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&qe.setValue(U,"batchingColorTexture",W._colorsTexture,Je));const Lt=Z.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&ye.update(W,Z,Wt),($e||H.receiveShadow!==W.receiveShadow)&&(H.receiveShadow=W.receiveShadow,qe.setValue(U,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ot.envMap.value=Ue,ot.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(ot.envMapIntensity.value=G.environmentIntensity),$e&&(qe.setValue(U,"toneMappingExposure",v.toneMappingExposure),H.needsLights&&go(ot,at),me&&K.fog===!0&&he.refreshFogUniforms(ot,me),he.refreshMaterialUniforms(ot,K,k,j,p.state.transmissionRenderTarget[P.id]),ll.upload(U,Bc(H),ot,Je)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ll.upload(U,Bc(H),ot,Je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&qe.setValue(U,"center",W.center),qe.setValue(U,"modelViewMatrix",W.modelViewMatrix),qe.setValue(U,"normalMatrix",W.normalMatrix),qe.setValue(U,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const mt=K.uniformsGroups;for(let Ot=0,gn=mt.length;Ot<gn;Ot++){const Vn=mt[Ot];Ye.update(Vn,Wt),Ye.bind(Vn,Wt)}}return Wt}function go(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function mr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,G,Z){const K=ue.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ue.get(P.texture).__webglTexture=G,ue.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const Z=ue.get(P);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};const kr=U.createFramebuffer();this.setRenderTarget=function(P,G=0,Z=0){C=P,w=G,E=Z;let K=!0,W=null,me=!1,Pe=!1;if(P){const Ue=ue.get(P);if(Ue.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Ue.__webglFramebuffer===void 0)Je.setupRenderTarget(P);else if(Ue.__hasExternalTextures)Je.rebindTextures(P,ue.get(P.texture).__webglTexture,ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Xe=P.depthTexture;if(Ue.__boundDepthTexture!==Xe){if(Xe!==null&&ue.has(Xe)&&(P.width!==Xe.image.width||P.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(P)}}const Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Pe=!0);const st=ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(st[G])?W=st[G][Z]:W=st[G],me=!0):P.samples>0&&Je.useMultisampledRTT(P)===!1?W=ue.get(P).__webglMultisampledFramebuffer:Array.isArray(st)?W=st[Z]:W=st,T.copy(P.viewport),R.copy(P.scissor),D=P.scissorTest}else T.copy(X).multiplyScalar(k).floor(),R.copy(V).multiplyScalar(k).floor(),D=ee;if(Z!==0&&(W=kr),Me.bindFramebuffer(U.FRAMEBUFFER,W)&&K&&Me.drawBuffers(P,W),Me.viewport(T),Me.scissor(R),Me.setScissorTest(D),me){const Ue=ue.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,Z)}else if(Pe){const Ue=G;for(let Ke=0;Ke<P.textures.length;Ke++){const st=ue.get(P.textures[Ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ke,st.__webglTexture,Z,Ue)}}else if(P!==null&&Z!==0){const Ue=ue.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(P,G,Z,K,W,me,Pe,Oe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){Me.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const Ke=P.textures[Oe],st=Ke.format,Xe=Ke.type;if(!Ve.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-K&&Z>=0&&Z<=P.height-W&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Oe),U.readPixels(G,Z,K,W,Be.convert(st),Be.convert(Xe),me))}finally{const Ke=C!==null?ue.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,G,Z,K,W,me,Pe,Oe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(G>=0&&G<=P.width-K&&Z>=0&&Z<=P.height-W){Me.bindFramebuffer(U.FRAMEBUFFER,Ue);const Ke=P.textures[Oe],st=Ke.format,Xe=Ke.type;if(!Ve.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Oe),U.readPixels(G,Z,K,W,Be.convert(st),Be.convert(Xe),0);const Pt=C!==null?ue.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Pt);const oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await L0(U,oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(St),U.deleteSync(oe),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Z=0){const K=Math.pow(2,-Z),W=Math.floor(P.image.width*K),me=Math.floor(P.image.height*K),Pe=G!==null?G.x:0,Oe=G!==null?G.y:0;Je.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Pe,Oe,W,me),Me.unbindTexture()};const gr=U.createFramebuffer(),qi=U.createFramebuffer();this.copyTextureToTexture=function(P,G,Z=null,K=null,W=0,me=null){me===null&&(W!==0?(qa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Pe,Oe,Ue,Ke,st,Xe,St,Pt,oe;const le=P.isCompressedTexture?P.mipmaps[me]:P.image;if(Z!==null)Pe=Z.max.x-Z.min.x,Oe=Z.max.y-Z.min.y,Ue=Z.isBox3?Z.max.z-Z.min.z:1,Ke=Z.min.x,st=Z.min.y,Xe=Z.isBox3?Z.min.z:0;else{const Lt=Math.pow(2,-W);Pe=Math.floor(le.width*Lt),Oe=Math.floor(le.height*Lt),P.isDataArrayTexture?Ue=le.depth:P.isData3DTexture?Ue=Math.floor(le.depth*Lt):Ue=1,Ke=0,st=0,Xe=0}K!==null?(St=K.x,Pt=K.y,oe=K.z):(St=0,Pt=0,oe=0);const fe=Be.convert(G.format),H=Be.convert(G.type);let xe;G.isData3DTexture?(Je.setTexture3D(G,0),xe=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Je.setTexture2DArray(G,0),xe=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(G,0),xe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Ie=U.getParameter(U.UNPACK_ROW_LENGTH),Wt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),on=U.getParameter(U.UNPACK_SKIP_PIXELS),$e=U.getParameter(U.UNPACK_SKIP_ROWS),at=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,st),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);const qe=P.isDataArrayTexture||P.isData3DTexture,ot=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Lt=ue.get(P),mt=ue.get(G),Ot=ue.get(Lt.__renderTarget),gn=ue.get(mt.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Vn=0;Vn<Ue;Vn++)qe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(P).__webglTexture,W,Xe+Vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(G).__webglTexture,me,oe+Vn)),U.blitFramebuffer(Ke,st,Pe,Oe,St,Pt,Pe,Oe,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||ue.has(P)){const Lt=ue.get(P),mt=ue.get(G);Me.bindFramebuffer(U.READ_FRAMEBUFFER,gr),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,qi);for(let Ot=0;Ot<Ue;Ot++)qe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,W,Xe+Ot):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,W),ot?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,me,oe+Ot):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,me),W!==0?U.blitFramebuffer(Ke,st,Pe,Oe,St,Pt,Pe,Oe,U.COLOR_BUFFER_BIT,U.NEAREST):ot?U.copyTexSubImage3D(xe,me,St,Pt,oe+Ot,Ke,st,Pe,Oe):U.copyTexSubImage2D(xe,me,St,Pt,Ke,st,Pe,Oe);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ot?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(xe,me,St,Pt,oe,Pe,Oe,Ue,fe,H,le.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(xe,me,St,Pt,oe,Pe,Oe,Ue,fe,le.data):U.texSubImage3D(xe,me,St,Pt,oe,Pe,Oe,Ue,fe,H,le):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,St,Pt,Pe,Oe,fe,H,le.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,St,Pt,le.width,le.height,fe,le.data):U.texSubImage2D(U.TEXTURE_2D,me,St,Pt,Pe,Oe,fe,H,le);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,on),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,at),me===0&&G.generateMipmaps&&U.generateMipmap(xe),Me.unbindTexture()},this.initRenderTarget=function(P){ue.get(P).__webglFramebuffer===void 0&&Je.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Je.setTextureCube(P,0):P.isData3DTexture?Je.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Je.setTexture2DArray(P,0):Je.setTexture2D(P,0),Me.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,Me.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}const fy=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:vp,AddEquation:Er,AddOperation:dp,AdditiveBlending:lr,AgXToneMapping:_p,AlphaFormat:Mh,AlwaysCompare:Lp,AlwaysDepth:Ba,AlwaysStencilFunc:qu,ArcCurve:qp,ArrayCamera:am,BackSide:Yt,BasicDepthPacking:Sp,Box3:Fr,BoxGeometry:Gi,BufferAttribute:Mn,BufferGeometry:At,ByteType:vh,Cache:ol,Camera:Lh,CanvasTexture:Xp,CatmullRomCurve3:Ks,CineonToneMapping:gp,CircleGeometry:oo,ClampToEdgeWrapping:Tr,Color:rt,ColorManagement:Et,ConeGeometry:Ac,ConstantAlphaFactor:up,ConstantColorFactor:lp,CubeCamera:Vp,CubeReflectionMapping:ss,CubeRefractionMapping:as,CubeTexture:Dh,CubeUVReflectionMapping:ro,CubicBezierCurve:Oh,CubicBezierCurve3:jp,CullFaceBack:Gu,CullFaceFront:Yd,CullFaceNone:jd,Curve:wi,CurvePath:Zp,CustomBlending:dh,CustomToneMapping:xp,CylinderGeometry:an,Data3DTexture:Fp,DataArrayTexture:Ah,DataTexture:ao,DataUtils:Op,DefaultLoadingManager:im,DepthFormat:js,DepthStencilFormat:Ys,DepthTexture:Nh,DirectionalLight:nc,DoubleSide:Qt,DstAlphaFactor:ip,DstColorFactor:sp,DynamicDrawUsage:Ir,EllipseCurve:Rc,EqualCompare:Ap,EqualDepth:xl,EquirectangularReflectionMapping:Sl,EquirectangularRefractionMapping:bl,Euler:Sn,EventDispatcher:ms,ExternalTexture:Fh,Float32BufferAttribute:ut,FloatType:gi,FrontSide:or,Frustum:wc,GLSL3:ju,GreaterCompare:Rp,GreaterDepth:yl,GreaterEqualCompare:Pp,GreaterEqualDepth:_l,Group:zt,HalfFloatType:ps,HemisphereLight:qh,IcosahedronGeometry:cs,ImageLoader:rm,ImageUtils:Up,InstancedBufferAttribute:Ql,InstancedBufferGeometry:sm,InstancedMesh:ur,IntType:mc,InterleavedBuffer:Gp,InterleavedBufferAttribute:ja,KeepStencilOp:Jr,LatheGeometry:co,Layers:Rh,LessCompare:Tp,LessDepth:vl,LessEqualCompare:Eh,LessEqualDepth:Lr,Light:Xh,Line:Ec,LineBasicMaterial:gs,LineCurve:kh,LineCurve3:Yp,LineSegments:Tc,LinearFilter:Un,LinearMipmapLinearFilter:ir,LinearMipmapNearestFilter:sl,LinearSRGBColorSpace:os,LinearToneMapping:pp,LinearTransfer:Ha,Loader:Pc,LoadingManager:nm,Material:fr,MathUtils:Se,Matrix3:vt,Matrix4:Dt,MaxEquation:Qd,Mesh:Mt,MeshBasicMaterial:Rt,MeshDepthMaterial:em,MeshDistanceMaterial:tm,MeshStandardMaterial:Ft,MinEquation:$d,MirroredRepeatWrapping:Va,MixOperation:fp,MultiplyBlending:Xu,MultiplyOperation:mh,NearestFilter:Bn,NearestMipmapLinearFilter:wa,NearestMipmapNearestFilter:Mp,NeutralToneMapping:yp,NeverCompare:Ep,NeverDepth:gl,NoBlending:Oi,NoColorSpace:er,NoToneMapping:rr,NormalBlending:ns,NotEqualCompare:Cp,NotEqualDepth:Ml,Object3D:Bt,ObjectSpaceNormalMap:wp,OctahedronGeometry:$a,OneFactor:ph,OneMinusConstantAlphaFactor:hp,OneMinusConstantColorFactor:cp,OneMinusDstAlphaFactor:rp,OneMinusDstColorFactor:ap,OneMinusSrcAlphaFactor:ka,OneMinusSrcColorFactor:np,OrthographicCamera:jh,PCFShadowMap:fh,PCFSoftShadowMap:Zd,PMREMGenerator:ic,Path:Ju,PerspectiveCamera:qn,Plane:wr,PlaneGeometry:fn,Points:Ya,PointsMaterial:Js,PolyhedronGeometry:lo,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Vh,Quaternion:Fn,RED_GREEN_RGTC2_Format:Jl,RED_RGTC1_Format:Yl,REVISION:pc,RGBADepthPacking:bp,RGBAFormat:Yn,RGBAIntegerFormat:yc,RGBA_ASTC_10x10_Format:Hl,RGBA_ASTC_10x5_Format:kl,RGBA_ASTC_10x6_Format:Bl,RGBA_ASTC_10x8_Format:Vl,RGBA_ASTC_12x10_Format:Gl,RGBA_ASTC_12x12_Format:Wl,RGBA_ASTC_4x4_Format:Ll,RGBA_ASTC_5x4_Format:Dl,RGBA_ASTC_5x5_Format:Il,RGBA_ASTC_6x5_Format:Ul,RGBA_ASTC_6x6_Format:Nl,RGBA_ASTC_8x5_Format:Fl,RGBA_ASTC_8x6_Format:zl,RGBA_ASTC_8x8_Format:Ol,RGBA_BPTC_Format:Xl,RGBA_ETC2_EAC_Format:Pl,RGBA_PVRTC_2BPPV1_Format:Al,RGBA_PVRTC_4BPPV1_Format:Tl,RGBA_S3TC_DXT1_Format:Ra,RGBA_S3TC_DXT3_Format:Ca,RGBA_S3TC_DXT5_Format:Pa,RGBFormat:Sh,RGB_BPTC_SIGNED_Format:ql,RGB_BPTC_UNSIGNED_Format:jl,RGB_ETC1_Format:Rl,RGB_ETC2_Format:Cl,RGB_PVRTC_2BPPV1_Format:El,RGB_PVRTC_4BPPV1_Format:wl,RGB_S3TC_DXT1_Format:Aa,RGFormat:bh,RGIntegerFormat:_c,Ray:Sc,RedFormat:so,RedIntegerFormat:xc,ReinhardToneMapping:mp,RenderTarget:Np,RepeatWrapping:cr,ReverseSubtractEquation:Kd,RingGeometry:Mi,SIGNED_RED_GREEN_RGTC2_Format:Kl,SIGNED_RED_RGTC1_Format:Zl,SRGBColorSpace:Tn,SRGBTransfer:Ut,Scene:Ih,ShaderChunk:xt,ShaderLib:di,ShaderMaterial:bn,Shape:Gh,ShapeGeometry:Cc,ShapeUtils:Hs,ShortType:xh,Source:Mc,Sphere:zr,SphereGeometry:dn,SplineCurve:Hh,Sprite:Uh,SpriteMaterial:bc,SrcAlphaFactor:ml,SrcAlphaSaturateFactor:op,SrcColorFactor:tp,StaticDrawUsage:$l,SubtractEquation:Jd,SubtractiveBlending:Wu,TangentSpaceNormalMap:wh,Texture:hn,TextureLoader:Wh,TorusGeometry:un,Triangle:jn,TubeGeometry:us,UVMapping:gh,Uint16BufferAttribute:Ch,Uint32BufferAttribute:Ph,UniformsLib:Le,UniformsUtils:Bp,UnsignedByteType:yi,UnsignedInt101111Type:yh,UnsignedInt248Type:qs,UnsignedInt5999Type:_h,UnsignedIntType:Dr,UnsignedShort4444Type:gc,UnsignedShort5551Type:vc,UnsignedShortType:Xs,VSMShadowMap:Li,Vector2:Ae,Vector3:F,Vector4:jt,WebGLCoordinateSystem:vi,WebGLCubeRenderTarget:Hp,WebGLRenderTarget:Ur,WebGLRenderer:dm,WebGLUtils:fm,WebGPUCoordinateSystem:Ga,WebXRController:al,ZeroFactor:ep,createCanvasElement:Ip},Symbol.toStringTag,{value:"Module"}));function dy(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new At;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let m=0;m<n.length;++m){const f=n[m].index;for(let _=0;_<f.count;++_)h.push(f.getX(_)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Rd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const f=[];for(let S=0;S<a[u].length;++S)f.push(a[u][S][m]);const _=Rd(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Rd(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Mn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let m=0,f=u.count;m<f;m++)for(let _=0;_<t;_++){const S=u.getComponent(m,_);o.setComponent(m+h,_,S)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function py(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let a=0;const o=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let x=0,g=o.length;x<g;x++){const v=o[x],M=n.attributes[v];l[v]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);const w=n.morphAttributes[v];w&&(c[v]||(c[v]=[]),w.forEach((E,C)=>{const y=new E.array.constructor(E.count*E.itemSize);c[v][C]=new E.constructor(y,E.itemSize,E.normalized)}))}const f=e*.5,_=Math.log10(1/e),S=Math.pow(10,_),d=f*S;for(let x=0;x<s;x++){const g=i?i.getX(x):x;let v="";for(let M=0,w=o.length;M<w;M++){const E=o[M],C=n.getAttribute(E),y=C.itemSize;for(let b=0;b<y;b++)v+=`${~~(C[h[b]](g)*S+d)},`}if(v in t)u.push(t[v]);else{for(let M=0,w=o.length;M<w;M++){const E=o[M],C=n.getAttribute(E),y=n.morphAttributes[E],b=C.itemSize,T=l[E],R=c[E];for(let D=0;D<b;D++){const O=h[D],L=m[D];if(T[L](a,C[O](g)),y)for(let N=0,j=y.length;N<j;N++)R[N][L](a,y[N][O](g))}}t[v]=a,u.push(a),a++}}const p=n.clone();for(const x in n.attributes){const g=l[x];if(p.setAttribute(x,new g.constructor(g.array.slice(0,a*g.itemSize),g.itemSize,g.normalized)),x in c)for(let v=0;v<c[x].length;v++){const M=c[x][v];p.morphAttributes[x][v]=new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)}}return p.setIndex(u),p}const ya=new F;function ni(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ya.copy(e),ya[i]=0,ya.normalize();const c=.5*a/(a+o),u=1-ya.angleTo(n)/l;return Math.sign(ya[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Zh extends Gi{constructor(e=1,t=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,m=this.attributes.normal.array,f=this.attributes.uv.array,_=h.length/6,S=new F,d=.5/a;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/_)){case 0:S.set(1,0,0),f[x+0]=ni(S,c,"z","y",s,i),f[x+1]=1-ni(S,c,"y","z",s,t);break;case 1:S.set(-1,0,0),f[x+0]=1-ni(S,c,"z","y",s,i),f[x+1]=1-ni(S,c,"y","z",s,t);break;case 2:S.set(0,1,0),f[x+0]=1-ni(S,c,"x","z",s,e),f[x+1]=ni(S,c,"z","x",s,i);break;case 3:S.set(0,-1,0),f[x+0]=1-ni(S,c,"x","z",s,e),f[x+1]=1-ni(S,c,"z","x",s,i);break;case 4:S.set(0,0,1),f[x+0]=1-ni(S,c,"x","y",s,e),f[x+1]=1-ni(S,c,"y","x",s,t);break;case 5:S.set(0,0,-1),f[x+0]=ni(S,c,"x","y",s,e),f[x+1]=1-ni(S,c,"y","x",s,t);break}}static fromJSON(e){return new Zh(e.width,e.height,e.depth,e.segments,e.radius)}}const J=(...n)=>new F(...n),cl=1495978707e-1,Vt=946073e7,Qa=299792.458,An=44e5,my=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),Jh=n=>An*(my.get(n)??n**.43),$t=[],ce={},rc=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let uo=0;function Ct(n,e,t,i,r,s,a=3.05){const o={id:n,name:e,kind:t,r:i,p:r,info:s,section:uo,view:a,delta:J()};return $t.push(o),ce[n]=o,r}Ct("station","天宫空间站","空间站",.022,J(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const pm=Ct("earth","地球","行星",6371,J(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");Ct("moon","月球","卫星",1737,pm.clone().add(J(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");uo++;const mm=Ct("sun","太阳","恒星",696340,pm.clone().add(J(-.48,0,-1).setLength(An)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function $n(n,e,t=0){return J(Math.cos(e),t,Math.sin(e)).setLength(Jh(n)).add(mm)}Ct("mercury","水星","行星",2440,$n(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");Ct("venus","金星","行星",6052,$n(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");Ct("mars","火星","行星",3390,$n(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");Ct("belt","小行星带","岩石群",.6,$n(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const Dc=Ct("jupiter","木星","行星",69911,$n(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),gy=Ct("saturn","土星","行星",58232,$n(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);Ct("uranus","天王星","行星",25362,$n(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");Ct("neptune","海王星","行星",24622,$n(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");uo++;function ho(n,e,t,i,r,s,a,o){Ct(n,e,"卫星",t,J(s,a,1).setLength(r).add(i),o)}ho("io","木卫一",1822,Dc,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");ho("europa","木卫二",1561,Dc,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");ho("ganymede","木卫三",2634,Dc,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");ho("callisto","木卫四",2410,Dc,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");ho("titan","土卫六",2575,gy,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");Ct("ceres","谷神星","矮行星",470,$n(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");Ct("pluto","冥王星","矮行星",1188,$n(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");Ct("haumea","妊神星","矮行星",800,$n(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");Ct("makemake","鸟神星","矮行星",715,$n(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");Ct("eris","阋神星","矮行星",1163,$n(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");uo++;Ct("voyager","旅行者 1 号","探测器",.003,J(.31,.52,-1).setLength(Qa*86400).add(mm),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const gm=Ct("tris","三体星","行星",8440,J(-.53,.13,-1).setLength(4.37*Vt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");Ct("tri","智子实验场","科幻场景",.012,gm.clone().add(J(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[n,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])Ct(n,e,"恒星",t,gm.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");Ct("sirius","天狼星","恒星",119e4,J(.82,.47,-1).setLength(8.6*Vt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");Ct("vega","织女星","恒星",164e4,J(-.19,.38,1).setLength(25*Vt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");uo++;const vm=J(-26e3*Vt,0,0);Ct("milky","银河系","棒旋星系",5e4*Vt,vm,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);Ct("hole","人马座 A*","超大质量黑洞",127e5,vm,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);Ct("m31","仙女座星系","M31",105e3*Vt,J(.52,-.23,-1).setLength(25e5*Vt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");Ct("heic0506a","涡状星系","M51",38e3*Vt,J(-.34,.26,-1).setLength(23e6*Vt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");Ct("opo0328a","草帽星系","M104",25e3*Vt,J(.87,.12,.44).setLength(29e6*Vt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");Ct("heic0602a","风车星系","M101",85e3*Vt,J(-.67,-.32,.98).setLength(21e6*Vt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");Ct("horizon","宇宙的尽头","空间形态想象",1e6*Vt,J(.05,.03,-1).setLength(46e9*Vt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function Zn(n){for(const[e,t]of[[Vt*1e6,"百万光年"],[Vt,"光年"],[Qa*86400,"光日"],[cl,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(n>=e*.99999||e===.001)return(n/e).toLocaleString("en-US",{maximumFractionDigits:n/e<10?2:1})+" "+t}const ft=15001320,Ze=9543342,Gt=1516082,In=13144133,sc=14495780;function en(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const r=new Xp(i);return r.colorSpace=Tn,r.anisotropy=4,r}const ar=n=>new Rt({color:n});function ai(){const n=new Map,e=new zt;function t(c,u,h,m,f,_=0,S=0,d=0){const p=c.index?c.toNonIndexed():c;p.rotateX(_).rotateY(S).rotateZ(d).translate(h,m,f),n.has(u)||n.set(u,[]),n.get(u).push(p)}const i=(c,u,h,m,...f)=>t(new Gi(u,h,m),c,...f),r=(c,u,h,m,f,..._)=>t(new Zh(u,h,m,2,f),c,..._),s=(c,u,h,...m)=>t(new an(u,u,h,24),c,...m),a=(c,u,h,m,...f)=>t(new dn(1,24,16).scale(u,h,m),c,...f);function o(c,u,h,m){const f=J(...h),_=J(...m),S=_.clone().sub(f),d=new an(u,u,S.length(),8);d.applyQuaternion(new Fn().setFromUnitVectors(J(0,1),S.normalize())),t(d,c,...f.lerp(_,.5))}function l(){for(const[c,u]of n){const h=c.isMaterial?c:new Ft({color:c,roughness:c===In?.31:.59,metalness:c===In?.45:.16});e.add(new Mt(dy(u),h))}return e}return{put:t,box:i,pad:r,cyl:s,ball:a,rod:o,end:l}}const Tt=Math.PI/2;function Kh(n,e,t,i){n.fillStyle="#eb2119",n.fillRect(e,t,i,i*2/3),n.fillStyle="#ffdf41";for(const[r,s,a]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){n.beginPath();for(let o=0;o<10;o++){let l=o*Math.PI/5-Tt,c=i*a*(o%2?.42:1);n.lineTo(e+r*i+Math.cos(l)*c,t+s*i+Math.sin(l)*c)}n.fill()}}function vy(){return new Ft({roughness:.5,metalness:.12,map:en(1024,512,n=>{n.fillStyle="#e6e8ea",n.fillRect(0,0,1024,512);for(let e=0;e<16;e++)for(let t=0;t<6;t++){const i=(e*37+t*61)%11,r=e*64,s=t*512/6,a=512/6;n.fillStyle=i<2?"#d3d8dd":i<4?"#dfe2e4":i===5?"#f2f2ef":"#e6e8ea",n.fillRect(r,s,64,a),n.strokeStyle="#9aa4af",n.lineWidth=2,n.strokeRect(r,s,64,a),n.fillStyle="#a9b2bb";for(const o of[7,57])for(const l of[8,a-8])n.fillRect(r+o-1,s+l-1,3,3);i===7&&(n.strokeStyle="#77828e",n.strokeRect(r+15,s+20,34,a-40)),i===9&&(n.fillStyle="#c39a4e",n.fillRect(r+12,s+26,40,9))}})})}function xy(){const{box:n,cyl:e,ball:t,rod:i,put:r,end:s}=ai(),a=vy(),o=new Ft({map:en(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let p=0;p<12;p++)for(let x=0;x<40;x++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(p*17+x*3)%4],d.fillRect(p*21+2,x*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let p=1;p<5;p++)d.fillRect(0,p*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),l=new Rt({map:en(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),Kh(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=ar(6811647);function u(d,p,x,g=a){e(g,p,x,d,0,0,0,0,Tt);for(let v of[-1,1])for(let M of[.07,.24,.46])e(M===.24?Gt:Ze,p+.04,.085,d+v*(x/2-M),0,0,0,0,Tt);for(let v=0;v<12;v++){const M=v*Math.PI/6;n(Ze,x,.035,.045,d,p*Math.cos(M),p*Math.sin(M),M)}}const h=(d,p,x,g)=>r(new an(p,p,x,56,1,!0),d,0,0,g,Tt);h(a,2.12,17.5,-3.06);for(const d of[-1,1])u(d*2.01,1.56,.44);for(const d of[-1,1]){u(d*6.25,1.63,8),u(d*11.12,1.36,1.8,In),u(d*13.1,1.03,2.3),u(d*15.1,.65,1.7,Gt),e(Gt,.4,5,d*17,0,0,0,0,Tt);for(let p=0;p<7;p++)n(p%3?ft:Ze,.88,.14,1.52,d*(2.8+p),1.56,0),n(p%2?13817563:ft,.94,1.1,.13,d*(2.7+p),.07,1.6),n(In,.07,.07,1.2,d*(3+p),1.9,.3),i(Ze,.045,[d*(2.5+p),1.6,0],[d*(3+p),1.9,.3]);r(new fn(3.8,.95),l,d*6.1,.12,1.7);for(const p of[-1,1]){const x=d*17.3;for(let g=0;g<3;g++){let v=p*(3.94+5.8*g);n(o,4.15,5.68,.07,x,v,0);for(const M of[-1,1])n(Ze,.047,5.76,.095,x+M*2.08,v,0);n(In,4.2,.065,.1,x,v+p*2.87,0)}n(Ze,.15,18,.15,x,p*9.7,-.12),n(In,.46,1.3,.55,x,p*.6,0),t(c,.095,.095,.095,x,p*18.47,.11)}e(Ze,.23,2,d*9,2.2,0),t(ft,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,p,x,g]of[[-5.6,1.6,8,a],[-11,2.07,5.4,a],[-14.2,1.55,1.3,In],[-17,1.1,4,Ze],[2.5,1,2,In],[4.4,1.26,2.3,ft],[6.7,1.05,2.5,Gt],[8.4,.98,1,ft]]){d<-12?e(g,p,x,0,0,d,Tt):d>5.6&&h(g,p,x,d);for(let v of[-.47,-.39,.4,.47])h(Ze,d<5.6&&d>-12?2.16:p+.07,.105,d+x*v)}for(const d of[-1,1]){for(const p of[-17,4.5])n(Ze,5.4,.09,.12,d*4.6,0,p),n(o,4.6,1.77,.05,d*4.2,0,p,.5);for(let p=0;p<2;p++)n(o,4.3,.08,3.56,d*(4.6+p*4.46),0,-11);e(Ze,.22,8,d*8,0,-11,0,0,Tt),i(ft,.15,[d*1.58,1.48,-4],[d*3,3,-6]),i(ft,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new un(.91+d*.133,.058,8,48),d===1?c:Ze,0,0,9.02);r(new Mi(.855,1.18,64),Ze,0,0,9.01),r(new Mi(.87,2.12,64),ft,0,0,5.697);const m=new Ft({color:7504540,side:Yt});h(m,.875,3.38,7.335);for(let d=0;d<7;d++)r(new un(.852,.024,8,64),d%3?Gt:c,0,0,8.89-d*.49);for(let d=0;d<8;d++){const p=d*Math.PI/4;n(d%2?ar(13891327):Ze,.033,.048,3.22,.836*Math.cos(p),.836*Math.sin(p),7.33,0,0,p)}for(let d=0;d<4;d++){const p=d*Tt;n(c,.44,.09,.06,1.48*Math.cos(p),1.48*Math.sin(p),9.06,0,0,p)}const f=s(),_=new dn(.13,10,8),S=[[16726832,-19.6,0,0,0],[3735418,19.6,0,0,0],[16777215,0,2.35,-9,1],[16777215,0,-2.35,-9,1]].map(([d,p,x,g,v])=>{const M=new Mt(_,ar(d));return M.position.set(p,x,g),f.add(M),{lamp:M,flash:v}});return f.userData.tick=d=>{const p=d%1.6;for(const{lamp:x,flash:g}of S)x.scale.setScalar(g?p<.07||p>.2&&p<.27?1.5:.35:.8+.25*Math.sin(d*2.6))},f}function _y(){const{pad:n,cyl:e,ball:t,rod:i,box:r,end:s}=ai(),a=ar(7928575),o=new Rt({map:en(192,128,l=>Kh(l,0,0,192))});n(ft,.54,.64,.37,.14,0,.1,0),t(ft,.26,.265,.265,0,.57,0),t(Gt,.255,.215,.24,0,.57,-.065),t(In,.249,.195,.24,0,.57,-.081),e(Ze,.235,.07,0,.36,0),n(Gt,.54,.7,.28,.055,0,.07,.21),n(ft,.495,.65,.26,.05,0,.08,.265),n(Ze,.4,.27,.04,.015,0,.212,.399),r(o,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)r(Gt,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(ft,.146,.155,.16,l*.29,.24,0),i(ft,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),i(sc,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t(Ze,.111,.108,.11,.46*l,-.06,-.08),i(ft,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(ft,.09,.092,.145,l*.6,-.16,-.34),n(ft,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t(Ze,.116,.12,.12,l*.18,-.534,.025),n(ft,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e(sc,.11,.045,l*.2,-.71,.16,-.55),n(ft,.216,.19,.34,.045,l*.22,-.85,.17,-.5),n(Gt,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e(Ze,.077,.53,.302*l,.04,.25),e(Gt,.085,.125,.302*l,-.187,.25),e(a,.089,.03,.302*l,-.237,.25),r(a,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return s()}function yy(n){const{put:e,box:t,cyl:i,rod:r,end:s}=ai(),a=11765828,o=2435129;for(let x=0;x<24;x++){const g=x*Math.PI/12,v=Math.cos(g),M=Math.sin(g),w=E=>[E*v,.82+.523*E*E*.205-.852*E*M,.852*E*E*.205+.523*E*M];r(Ze,.009,w(.16),w(.9)),r(Ze,.009,w(.9),w(1.84)),x%6===3&&r(Ze,.025,w(1.8),[0,1.69,1.53]),t(x%3?a:o,.216,.39,.076,.93*v,.038,.93*M,0,Tt-g);for(let E=0;E<3;E++)t(Ze,.17,.015,.02,.975*v,.22-E*.06,.975*M,0,Tt-g);i(Ze,.006,.01,.224*v,.05+.224*M,1.119,Tt)}e(new un(1.84,.026,8,88),Ze,0,1.183,.592,1.02-Tt);for(let x=0;x<4;x++)i(x%2?In:o,.094-x*.01,.085,0,1.747+x*.046,1.624+x*.073,1.02);for(let x of[-1,1]){for(let g=0;g<3;g++){const v=(M,w)=>[x*(.83+M*.21),.19*Math.sin(w*2.094),.19*Math.cos(w*2.094)];for(let M=0;M<11;M++)r(Ze,.012,v(M,g),v(M+1,g)),r(a,.011,v(M,g),v(M+1,g+1));t(o,.24,.23,.31,x*3.54,.27-g*.195,.24),i(Ze,.09,.17,x*3.54,.27-g*.195,.45,Tt),i(397353,.073,.018,x*3.54,.27-g*.195,.54,Tt)}for(let g=0;g<9;g++)t(g%2?Ze:a,.14,.022,.012,x*.345,-.155+g*.048,1.077);for(let g=0;g<4;g++)r(g%2?Ze:In,.007,[x*.46,.19-g*.027,1.02],[x*.675,-.26,.78])}for(let x=0;x<3;x++){const g=-2.98-x*.49;i(o,.189,.46,g,0,0,0,0,Tt),i(ar(5380104),.193,.12,g,0,0,0,0,Tt);for(let v=0;v<10;v++)t(Ze,.442,.025,.55,g,0,0,v*.314)}for(let x=0;x<32;x++){const g=(v,M)=>[-.7-v*.262,.23+v*.127+M*.074,-v*.0625];r(Ze,.009,g(x,1),g(x+1,1)),r(Ze,.007,g(x,x%2),g(x+1,1-x%2))}const l=[];for(let x=0;x<24;x++)l.push(new Ae(x*.08,(x*.08)**2*.205));e(new co(l,72),new Ft({color:ft,roughness:.58,metalness:.14,side:Qt}),0,.82,0,1.02),i(Gt,.92,.67,0,.05,0),i(In,.96,.12,0,.36,0),i(In,.96,.08,0,-.28,0),t(Gt,.93,.55,.52,0,.04,.805);const c=new Ft({color:14198856,metalness:.84,roughness:.24});i(c,.236,.072,0,.05,1.08,Tt),e(new un(.226,.014,10,64),c,0,.05,1.116);for(let x=0;x<16;x++){const g=x*Math.PI/8;i(Ze,.0065,.018,.227*Math.cos(g),.05+.227*Math.sin(g),1.124,Tt)}const u=new oo(.214,72),h=u.attributes.uv;for(let x=0;x<h.count;x++)h.setXY(x,.238+(h.getX(x)-.5)*.456,.51+(h.getY(x)-.5)*.807);const m={value:0},f=new bn({uniforms:{pic:{value:n},time:m},vertexShader:`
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
      }`});e(u,f,0,.05,1.119);for(let x of[-1,1]){r(ft,.032,[x*1.4,1.13,.54],[0,1.69,1.53]),r(Ze,.016,[x*.53,-.19,0],[x*4,-3.55,.5]);for(let g=0;g<3;g++)r(Ze,.018,[x*.8,.21*Math.cos(g*2),.19*Math.sin(g*2)],[x*3.14,0,0]);for(let g=0;g<12;g++)r(Ze,.013,[x*(.92+.18*g),-.13,0],[x*(1.13+.18*g),.13,0])}i(In,.115,.26,0,1.69,1.53,1.02);for(let x=0;x<15;x++)i(Gt,.21,.079,-2.73-.098*x,0,0,0,0,Tt);for(let x=0;x<3;x++)t(In,.31,.25,.56,2.82+x*.32,0,0);r(Ze,.025,[-.7,.23,0],[-9.1,4.3,-2]);const _=s(),S=new Rt({color:8189439,transparent:!0,opacity:0,blending:lr,depthWrite:!1,side:Qt}),d=new Mt(new Mi(.22,.28,48),S);d.position.set(0,1.78,1.68),d.rotation.x=1.02-Tt,_.add(d);const p=new Mt(new dn(.032,12,8),ar(7927295));return p.position.set(0,1.84,1.76),_.add(p),_.userData.pingAt=-1/0,_.userData.tick=x=>{m.value=x,p.scale.setScalar(.8+.35*Math.sin(x*3.2));const g=x-_.userData.pingAt;if(d.visible=g>=0&&g<2.4,d.visible){const v=g/2.4;d.scale.setScalar(1+v*14),d.position.set(0,1.78+v*1.8,1.68+v*2.8),S.opacity=(1-v)*(1-v)*.85}},_}function My(){const{box:n,pad:e,cyl:t,ball:i,end:r}=ai(),s=ar(5369087);e(ft,.46,.54,.31,.1,0,-.455,.1),e(Ze,.43,.58,.24,.046,0,-.45,.31);for(const V of[-1,1])t(ft,.079,.49,.236*V,-.47,.32),t(Gt,.06,.062,.236*V,-.742,.32);e(Gt,.39,.2,.145,.04,0,-.36,-.075),e(Ze,.36,.165,.135,.023,0,-.36,-.097),e(Gt,.228,.15,.092,.019,0,-.335,-.14);for(let V=0;V<6;V++)n(s,.021,.006,.034,(V-2.5)*.031,-.257,-.15);for(const V of[-1,1])t(Gt,.029,.038,V*.154,-.275,-.118),t(s,.025,.012,V*.154,-.252,-.118),i(ft,.115,.12,.12,V*.235,-.275,.049);const a=r(),o=ai();for(const V of[-1,1]){const{rod:ee,cyl:z,ball:re,pad:Y,box:Q}=o;ee(ft,.105,[V*.111,-.625,.06],[V*.174,-1.014,-.163]);for(let ge=0;ge<6;ge++)z(ge===4?sc:Ze,.109,.015,V*(.14+ge*.005),-.82-ge*.03,-.045-ge*.016,.52);re(Gt,.1,.123,.118,V*.175,-1.022,-.17),Y(ft,.215,.17,.162,.047,V*.174,-1.02,-.222,.24),ee(ft,.097,[V*.176,-1.06,-.163],[V*.21,-1.38,-.46]),z(sc,.1,.044,V*.202,-1.31,-.399,.74),Y(ft,.218,.204,.348,.063,V*.216,-1.445,-.525,.34),Y(Gt,.227,.057,.354,.018,V*.216,-1.547,-.542,.34);for(let ge=0;ge<4;ge++)Q(Ze,.14,.014,.014,V*.216,-1.324-ge*.008,-.54-ge*.023)}const l=o.end();l.position.set(0,-.625,.06);for(const V of l.children)V.position.sub(l.position);a.add(l);const c=new an(1,1,1,16),u=new ur(c,new Ft({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(Ir);const h=new ur(new dn(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(Ir),a.add(u,h);const m=[-1,1].map(V=>{const{pad:ee,ball:z,end:re}=ai();ee(ft,.104,.083,.12,.037,0,0,0),ee(Gt,.082,.013,.064,.006,0,.043,0);for(let Q=0;Q<4;Q++)z(ft,.014,.028,.052,.023*(Q-1.5),-.006,-.078+.007*Math.abs(Q-1.5));z(ft,.026,.026,.047,-V*.05,-.01,-.024,.2,V*.5);const Y=re();return a.add(Y),Y}),f=new Bt,_=new rt,S=J(0,1),d=J(),p=J(),x=J(),g=J(),v=J();let M=0;function w(V,ee,z,re){f.position.lerpVectors(V,ee,.5),f.quaternion.setFromUnitVectors(S,d.subVectors(ee,V).normalize()),f.scale.set(z,V.distanceTo(ee)+.012,z),f.updateMatrix(),u.setMatrixAt(M,f.matrix),u.setColorAt(M++,_.setHex(re))}function E(V,ee,z,re){f.position.copy(ee),f.scale.setScalar(z),f.updateMatrix(),h.setMatrixAt(V,f.matrix),h.setColorAt(V,_.setHex(re))}const C=J(),y=new Fn,b=J(),T=J(),R=J(),D=J(),O=J(),L=[J(-.75,-1,.45).normalize(),J(.75,-1,.45).normalize()],N=new Sn(0,0,0,"YXZ");let j=0,k=0,$=0,ae=0;a.userData.pose=(V,ee,z,re,Y,Q=0,ge)=>{Y?a.quaternion.copy(Y):a.quaternion.identity(),y.copy(a.quaternion).invert(),b.copy(ee).applyQuaternion(y);const ve=Se.smoothstep(-b.y,.22,.96),be=re&&ge;be&&T.copy(ge).applyQuaternion(y);const Qe=be?T:b,Ge=Se.smoothstep(Math.hypot(Qe.x,Qe.z),.32,.62),U=Math.atan2(-Qe.x,-Qe.z),et=be||!Y?U:U*Se.smoothstep(Math.abs(U),.23,1.36),Ne=1-Math.exp(-Q*5),Ve=Math.atan2(Math.sin(et-j),Math.cos(et-j))*Ne;j+=(be?Se.clamp(Ve,-2.4*Q,2.4*Q):Ve)*Ge,k+=((be?-.48+.53*T.y:-.13*ve)-k)*Ne,ae+=((be?0:ve)-ae)*Ne,l.rotation.x=.51*ae,l.visible=b.y<-.18,$+=((be?-.15*T.x*Ge:0)-$)*Ne,a.position.set(0,-.27,.062+.234*ae).applyAxisAngle(S,j).applyQuaternion(a.quaternion).add(V),a.quaternion.multiply(y.setFromEuler(N.set(k,j,$))),a.position.sub(C.set(0,-.27,.048).applyQuaternion(a.quaternion));for(const Me of a.children)Me.isMesh&&Me!==u&&Me!==h&&(Me.visible=b.y<-.18);a.updateMatrixWorld(!0),y.copy(a.quaternion).invert(),M=0;for(let Me=0;Me<2;Me++){const tt=Me===0?-1:1,ue=z?.children[Me];g.set(tt*.235,-.27,.048),m[Me].visible=!ue?.visible,ue?.visible?(p.copy(ue.userData.wrist),a.worldToLocal(ue.localToWorld(p)),O.copy(ue.userData.toward).transformDirection(ue.matrixWorld).applyQuaternion(y)):(p.set((.42+.09*ve)*tt,-.61,-.29+.095*ve),m[Me].rotation.set(-.18,tt*.32,tt*-.46),O.set(0,0,-1).applyQuaternion(m[Me].quaternion),m[Me].position.copy(p).addScaledVector(O,.045)),R.subVectors(p,g);const Je=R.length();Je<1e-5?R.set(0,0,-1):R.divideScalar(Je),g.addScaledVector(R,.065*Se.smoothstep(Je,.49,.71));const pt=Math.max(1e-5,g.distanceTo(p)),bt=.33,I=Math.max(.3,bt-pt*.5),A=pt>bt+I?pt*bt/(bt+I):(bt**2-I**2+pt*pt)/(2*pt),q=Math.sqrt(Math.max(0,bt**2-A**2)),te=L[Me];D.set(tt*.89,-.97,.59).addScaledVector(O,-.65),D.addScaledVector(R,-D.dot(R)).normalize(),te.lerp(D,1-Math.exp(-Q*18)),te.addScaledVector(R,-te.dot(R)).normalize(),te.lengthSq()<.01&&te.crossVectors(R,Math.abs(R.y)<.9?S:d.set(0,0,1)).normalize(),x.copy(g).addScaledVector(R,A).addScaledVector(te,q),w(g,x,.083,ft),w(g,v.lerpVectors(g,x,.3),.085,Ze),w(v.lerpVectors(g,x,.35),X.lerpVectors(g,x,.43),.086,665e4),E(Me*2,x,.085,Ze),w(x,p,.067,ft),w(v.lerpVectors(x,p,.76),X.lerpVectors(x,p,.94),.071,Gt),w(v.lerpVectors(x,p,.8),X.lerpVectors(x,p,.85),.072,Ze),E(Me*2+1,p,.068,Gt)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const X=J();return a}function Sy(n){const e=en(2048,2048,i=>{function r(c,u,h,m,f){i.fillStyle=f,i.fillRect(c,u,h,m)}function s(c,u,h,m,f){i.fillStyle=f,i.font="bold "+m+"px system-ui",i.fillText(c,u,h)}function a(c,u,h,m){for(let f=0;f<m;f++){r(c,u+9*f,h,6,"#63717e"),r(c,u+9*f,h,2,"#2a3544");for(let _=32;_<h;_+=44)r(c+_,u+9*f,4,6,"#acb9bf")}}function o(c,u,h,m){r(c,u,h,m,"#71808c"),r(c+2,u+3,h-4,m-5,"#faf9f5");const f=i.createLinearGradient(0,u,0,u+m);for(const[_,S]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(_,S);r(c+4,u+6,h-8,m-9,f);for(const _ of[c+12,c+h-12])for(const S of[u+13,u+m-14])i.beginPath(),i.arc(_,S,4,0,Math.PI*2),i.fillStyle="#869298",i.fill(),r(_-2,S-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(i.save(),i.translate(c%4*512,Math.floor(c/4)*512),r(0,0,512,512,"#647684"),c<12){o(2,2,508,508);const u=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(r(21,23,470,52,u),s("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let h=0;h<3;h++)o(19,88+h*121,306,115),a(45,114+h*121,110,6),r(188,133+h*121,85,20,"#536778"),r(192,136+h*121,77,9,"#aec4d3");else if(c%3===1){r(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let m=0;m<3;m++){const f=44+h*69,_=116+m*102;r(f,_,55,69,"#1e3043"),r(f+9,_+14,38,14,m===2?"#e6a13b":"#68ecc6"),s("K"+(m*4+h+1),f+9,_+55,18,"#dcecf6")}}else{o(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,u);for(let h=0;h<8;h++)r(75,179+h*14,164-h%3*20,4,"#94a2ad");a(60,337,211,7)}o(337,91,154,348),a(359,122,106,9);for(let h=0;h<2;h++){const m=263+h*102;r(355,m,118,50,"#4a5a69"),r(363,m+8,102,16,"#adbabe"),s(h?"备用":"电源",396,m-8,17,"#314763")}for(let h=0;h<53;h++)r(346+h*2.4,456,h%3===0?3:1,25,"#354656");s("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let u=0;u<3;u++){o(2+u*170,2,168,508);for(const h of[41,370])a(20+u*170,h,131,11);r(32+u*170,223,106,56,"#a0acb8"),r(44+u*170,234,82,23,"#4d5e6d"),r(44+u*170,247,82,16,"#dbe3e5")}if(c===13)for(let u=0;u<32;u++)r(0,u*16,512,7,"#72879d70")}else if(c===14){r(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)r(u,0,1,512,"#c9c6ba"),r(0,u,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)r(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const m=h*36+5,f=u*79+24;r(m,f,32,66,"#1d2c3a"),r(m+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(u*14+h)%26),m+7,f+36,18,"white")}}i.restore()}}),t=new Rt({map:e});return(i,r,s,...a)=>{const o=new fn(r,s),l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(i%4+.008+.984*l.getX(c))/4,(3-Math.floor(i/4)+.008+.984*l.getY(c))/4);n(o,t,...a)}}function by(){const{box:n,put:e,rod:t,cyl:i,pad:r,end:s}=ai(),a=2118806,o=ar(14875391),l=ar(3931608),c=new Rt({map:en(512,320,g=>{g.fillStyle="#062241",g.fillRect(0,0,512,320),g.fillStyle="#1484c1",g.fillRect(0,0,512,52),g.fillStyle="white",g.font="bold 27px sans-serif",g.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){g.fillStyle=v%2?"#17456a":"#123657",g.fillRect(10,66+40*v,490,36),g.fillStyle="#62ffe3",g.font="23px monospace",g.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let M=0;M<60;M++)g.fillRect(251+3.8*M,82+40*v+9*Math.sin(.26*M+v),3,3)}})}),u=new Rt({map:en(512,100,g=>{g.fillStyle="#132d54",g.fillRect(0,0,512,100),Kh(g,15,12,110),g.fillStyle="white",g.font="bold 42px sans-serif",g.fillText("天和   TIANHE",160,65)})}),h=Sy(e),m=14840878,f=5990523,_=14210503,S=new Rt({map:en(768,480,g=>{g.fillStyle="#092438",g.fillRect(0,0,768,480),g.fillStyle="#17799e",g.fillRect(0,0,768,60),g.font="bold 30px sans-serif",g.fillStyle="#fff",g.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let M=0;M<11;M++)g.fillStyle="#16526c",g.fillRect(22+32*v,80+32*M,30,30);for(let v=0;v<720;v++){const M=240-126*Math.sin(v*.012);g.fillStyle="#ffca60",g.fillRect(22+v,M,4,5),g.fillStyle="#7bdcd0",g.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}g.fillStyle="white",g.fillRect(367,337,19,19),g.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),d=(g,v,...M)=>e(new us(new Ks(M.map(w=>J(...w))),22,v,6,!1),g,0,0,0);for(const g of[-1,1]){n(f,.08,3.28,18,g*1.74,0,-3),n(f,3.46,.08,18,0,g*1.61,-3);for(const v of[-1,1]){n(Ze,.52,.54,18,g*1.49,v*1.37,-3,0,0,Math.PI/4);for(let M=0;M<3;M++){const w=g*(1.19+M*.064),E=v*(1.14-M*.054);t([a,ft,f][M],.023,[w,E,6],[w,E,-12])}}for(let v=0;v<10;v++){const M=5-v*1.69,w=v<2?0:v<5?1:2,E=v===1&&g===1||v===3&&g>0||v===6&&g<0||v===9,C=g<0?v===2||v===8:v===4||v===6;for(let y=0;y<3;y++){const b=(y-1)*.76;for(let T=0;T<2;T++){const R=M+(T-.5)*.807;n(ft,.14,.738,.795,g*1.59,b,R),h(4*w+(v+y+2*T+(g===1?1:0))%4,.783,.722,g*1.517,b,R,0,-g*Tt);for(const D of[-1,1])n(Ze,.084,.037,.035,g*1.476,b+D*.095,R+.29);n(a,.04,.224,.04,g*1.424,b,R+.29)}if(y===1){n(Ze,.11,.235,.38,g*1.462,b+.095,M-.4),n(Gt,.04,.2,.34,g*1.392,b+.095,M-.4);for(let T=0;T<4;T++)n(T===3?l:m,.033,.029,.043,g*1.363,b+.155,M-.5+T*.068),i(Ze,.02,.04,g*1.355,b+.058,M-.5+T*.068,0,0,Tt)}}n(13095897,2.16,.07,1.61,0,g*1.535,M),h(g>0?12:13,2.14,1.626,0,g*1.496,M,g*Tt);for(const y of[-1,1]){n(y>0?o:a,.158,.06,1.59,g*1.07,y*1.394,M,0,0,-g*y*.6),n(ft,.115,.1,.065,g*1.19,y*1.15,M-.58),t(a,.023,[g*.88,y*1.356,M-.5],[g*.88,y*1.356,M+.5]);for(const b of[-1,1])t(Ze,.025,[g*.88,y*1.355,M+b*.49],[g*.88,y*1.5,M+b*.49])}if(E)for(let y=0;y<(v===3?2:1);y++){const b=-.78+y*.625;r(_,.39,.6,.8,.055,g*1.298,b,M),h(14,.63,.44,g*1.1,b,M,0,-g*Tt),h(14,.304,.38,g*1.3,b,M+.401);for(const T of[-1,1])n(ft,.42,.61,.055,g*1.298,b,M+.265*T);n(a,.032,.08,.38,g*1.081,b+.22,M)}if(g<0&&v===3){r(ft,.415,.77,1.18,.044,-1.303,-.23,M),n(1520715,.061,.56,1.03,-1.091,-.21,M),n(o,.23,.034,1.03,-1.015,.065,M);for(const y of[-1,1])n(Ze,.25,.61,.033,-1.01,-.216,M+y*.517);for(let y=0;y<5;y++){const b=M+(y-2)*.187;i(a,.079,.115,-.976,-.419,b);for(let T=0;T<4;T++){const R=T*1.571+y,D=[-.977+Math.cos(R)*.05,-.175+.067*Math.sin(y*3+T),b+.07*Math.sin(R)];t(7316295,.007,[-.976,-.36,b],D),e(new dn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...D,0,R,.53)}}n(ft,.258,.063,1.08,-1.01,-.51,M),n(a,.026,.039,1.07,-.884,-.356,M)}if(C){const y=-g*.83;n(Gt,.62,.423,.046,g*1.192,.102,M,0,y),e(new fn(.58,.373),g>0?S:c,g*1.173,.105,M+.019,0,y),n(Ze,.61,.034,.362,g*1.051,-.124,M+.13,0,y),h(15,.551,.22,g*1.042,-.104,M+.131,-Tt,y),d(Gt,.012,[g*1.29,-.12,M+.2],[g*1.305,-.38,M+.42],[g*1.22,-.48,M+.21],[g*1.397,.06,M-.42])}if(v%3!==0)for(let y=0;y<3;y++)d([f,ft,m][y],.014,[g*1.32,1.07,M+.805],[g*(1.21+y*.05),.89-y*.08,M+.29],[g*(1.22+y*.06),.72-y*.084,M-.17],[g*1.45,.906-y*.074,M-.58]);if(v===2&&g>0||v===7&&g<0){r(ft,.19,.63,.88,.028,g*1.395,.2,M);for(let y=0;y<3;y++){const b=M+.235*(y-1);i(f,.085,.17,g*1.276,.26,b,0,0,Tt),i([a,m,Ze][y],.078,.1,g*1.181,.26,b,0,0,Tt),d(y===1?a:_,.033,[g*1.13,.26,b],[g*1.03,.18,b],[g*1.07,-.33-y*.07,b-.18],[g*1.43,-.57,b-.22])}}if(v===7&&g<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,M),r(ft,.18,.38,.79,.08,-1.17,.467,M);for(let y=0;y<7;y++)r(12964315,.18,.149,.83,.045,-1.15,.169-y*.157,M);for(const y of[-1,1])n(a,.04,1.3,.062,-1.042,-.246,M+y*.313),n(m,.039,.095,.113,-1.02,-.15,M+y*.313)}if(v===4&&g<0||v===7&&g>0){r(ft,.55,.063,.98,.019,g*1.236,-.36,M);for(let y=0;y<4;y++){const b=M+(y-1.5)*.207;i(Ze,.074,.24,g*1.21,-.2,b),i(y%2?a:m,.078,.039,g*1.21,-.065,b),i(ft,.075,.097,g*1.21,-.195,b)}t(a,.015,[g*1.103,-.17,M-.46],[g*1.103,-.17,M+.46])}}}for(const g of[5.68,-3.2,-11.6]){for(const v of[-1,1])n(ft,.64,3.2,.18,v*1.41,0,g),n(ft,2.42,.57,.18,0,v*1.37,g);for(let v=0;v<4;v++)e(new un(1.05+v*.075,.061,8,56),[a,ft,Ze,ft][v],0,0,g);for(let v=0;v<24;v++){const M=v*Math.PI/12,w=Math.cos(M),E=Math.sin(M);i(f,.035,.17,1.136*w,1.136*E,g+.063,Tt),i(ft,.019,.025,1.136*w,1.136*E,g+.154,Tt),v%3===1&&(n(Ze,.095,.139,.151,1.024*w,1.024*E,g+.071,0,0,M),n(m,.058,.109,.074,1.017*w,1.017*E,g+.175,0,0,M))}for(const v of[-1,1]){e(new un(.932,.028,6,19,.66),a,0,0,g+.216,0,0,v===1?-.33:Math.PI-.33);for(const M of[-.297,.297])t(Ze,.022,[.89*v,M,g+.216],[1.06*v,M,g+.08]);for(let M=0;M<3;M++)n(M===2?l:o,.065,.09,.04,v*(1.07+M*.093),.74,g+.11)}e(new fn(1.13,.219),u,0,1.285,g+.16)}i(Ze,1.7,.08,0,0,-11.81,Tt),i(a,.7,.09,0,0,-11.7,Tt),i(Gt,.6,.1,0,0,-11.64,Tt),e(new fn(.78,.48),S,0,0,-11.565);for(let g=0;g<2;g++){const v=g?-5.61:.54;for(const M of[-1,1]){const w=M*.24;n(f,.32,.078,.52,w,-1.442,v),d(a,.034,[w-.13,-1.4,v],[w-.12,-1.27,v],[w+.12,-1.27,v],[w+.13,-1.4,v])}}const p=s(),x=new Mt(new dn(.014,8,6),l);return p.add(x),p.userData.tick=g=>{const v=g*.052%1*720;x.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},p}function wy(n,e){const t=new zt,{put:i,ball:r,end:s}=ai(),a=new Ft({color:14477554,roughness:.14,metalness:.88,side:Qt}),o=new Ft({color:[792356,1316648,1120806][e],metalness:.78,roughness:.18,side:Qt}),l=new Ft({color:9413560,metalness:.72,roughness:.28}),c=new Ft({color:14203260,metalness:.82,roughness:.22}),u=new Rt({color:n}),h=new Rt({color:n,transparent:!0,opacity:.48,blending:lr,depthWrite:!1});function m(T,R,D,O){const L=new Ks(D.map(V=>J(...V))),N=4*(O.length-1),j=new us(L,N,1,10,!1),k=j.attributes.position,$=j.attributes.normal,ae=J(),X=J();for(let V=0;V<=N;V++){L.getPointAt(V/N,ae);const ee=Math.min(O.length-2,Math.floor(V/4)),z=Se.lerp(O[ee],O[ee+1],V/4-ee);for(let re=V*11;re<V*11+11;re++)X.fromBufferAttribute($,re).multiplyScalar(z).add(ae),k.setXYZ(re,X.x,X.y,X.z)}j.computeVertexNormals(),T.put(j,R,0,0,0)}const f={put:i},_=ai();function S(T,R,D=1,O=.76){i(new co(T.map(([L,N])=>new Ae(L,N)),40).scale(D,1,O),R,0,0,0)}S([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],o),S([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],a,1.06,.78);for(const T of[-1,1]){for(const[N,j,k]of[[.14,a,.0032],[.36,c,.0022],[.62,l,.0028]]){const $=[.08,.18,.31,.42,.49].map(ae=>{const X=.038+.048*Math.sin((ae-.04)*5.1),V=.18+N*1.15;return[T*X*Math.sin(V),ae,X*.78*Math.cos(V)]});m(f,j,$,[5e-4,k,k,8e-4])}const R=[.12,.22,.33,.43,.48].map(N=>{const j=.041+.047*Math.sin((N-.04)*5.1);return[T*j*.38,N,j*.79]});m(f,u,R,[3e-4,.0018,.0022,.0012,4e-4]);const D=[T*.098,.462,-.005],O=[T*.136,.332,.038],L=[T*.076,.368,.168];m(f,o,[D,[T*.126,.398,.014],O],[.015,.019,.015,.011]),r(c,.013,.013,.013,...O),m(_,a,[O,[T*.118,.344,.106],L],[.011,.015,.013,.009,.008]),m(_,u,[[T*.142,.344,.052],[T*.122,.356,.108],[T*.084,.376,.162]],[3e-4,.0015,4e-4]),_.ball(c,.011,.01,.008,...L,0,-T*.45);for(const N of[-1,0,1]){const j=N===-1,k=.064+.014*N,$=.182+.006*N,ae=[[T*k,.368,$-.008],[T*(k-.005),.374,$+.009],[T*(k-.012+.005*N),j?.39:.381,$+.026],[T*(k-.021+.007*N),j?.398:.395-.005*N,$+(j?.032:.046-.005*N*N)]];m(_,o,ae,[.0038,.0042,.003,.0016]),m(_,a,ae.slice(0,3),[.0042,.0048,.0034]),_.ball(u,.0028,.0032,.0028,...ae[3])}}i(new $a(.016,0),u,0,.432,.064),i(new un(.032,.0018,6,32),c,0,.432,.061);const d=[];for(let T=0;T<2;T++){const R=new Mt(new un(.052+T*.028,.0022,6,48),T?h:u);R.rotation.x=Math.PI/2,R.position.y=.026-T*.016,t.add(R),d.push(R)}const p=_.end(),x=new zt;x.position.set(0,.332,.038),p.position.copy(x.position).negate(),x.add(p),t.add(x);const g=new zt;g.position.set(0,.415,.225).sub(x.position);const v=new Mt(new $a(.017,0),u),M=new Mt(new un(.034,.0016,6,36),c),w=new Mt(new un(.044,.0013,6,36),h);w.rotation.x=Math.PI/2.4,g.add(v,M,w),x.add(g),t.add(s());const E=ai();E.ball(a,.051,.086,.058,0,.012,0),E.ball(o,.044,.068,.038,0,.008,.031);for(const T of[-1,1])for(let R=0;R<3;R++){const D=[.006,.016,.027,.036].map((O,L)=>{const N=.014+.005*L-.011*R;return[T*O,N,.032+.038*Math.sqrt(Math.max(.02,1-(O/.046)**2-((N-.008)/.068)**2))]});m(E,u,D,[3e-4,R===0?.0024:.0012,8e-4,2e-4])}E.ball(c,.004,.028,.006,0,.066,.042),E.ball(u,.0022,.018,.004,0,.065,.047);const C=new Mt(new un(.082,.0022,6,48),c);C.position.set(0,.032,-.024),C.rotation.x=.32;const y=E.end();y.add(C),y.position.y=.575,t.add(y);const b=new rt(n);return t.userData.animate=(T,R)=>{const D=T*.78+e*2.1;t.position.y=-.46+.018*Math.sin(D)+.065*R,x.rotation.x=-.08*Math.sin(D)-.44*R,v.rotation.set(D*1.3,D*2.1,0),M.rotation.set(D*1.6,D*.9,0),w.rotation.set(-D*1.1,D*1.8,0),g.position.y=.083+.012*Math.sin(D*2)+.03*R,g.scale.setScalar(1+.45*R),y.rotation.set(.12-.48*R+.02*Math.sin(D),.09*Math.sin(D*.45),0),C.rotation.z=T*.35+e;for(let O=0;O<d.length;O++)d[O].scale.setScalar(1+.08*Math.sin(D*2+O)+.25*R);u.color.copy(b).multiplyScalar(.85+.18*Math.sin(D*1.5)+R*1.1)},t}const Ey=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let Na;function xm(){Na||(Na=new Image,Na.src="./maps/pale-blue-dot.jpg")}function Ty(n,e){const t=new zt;n.add(t);const i=J();let r=0,s;if(e==="pale"){xm();const o=en(1584,1568,()=>{}),l=new Mt(new fn(10.1,10),new Rt({map:o}));t.add(l),l.position.set(0,.64,-11);const c=new Mt(new Mi(.13,.142,64),new Rt({transparent:!0,color:16768926}));c.position.set(.95,.44,-10.97),t.add(c);const u=en(1024,92,f=>{f.fillStyle="white",f.font="500 31px system-ui",f.textAlign="center",f.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new Mt(new fn(6.9,.62),new Rt({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let m=!1;s=f=>{!m&&Na.naturalWidth&&(o.image.getContext("2d").drawImage(Na,0,0,1584,1568),o.needsUpdate=!0,m=!0),c.visible=m&&f<9,c.material.opacity=Math.min(1,Math.max(0,(f-1)*.8),Math.max(0,9-f)),c.scale.setScalar(1+2.2*Math.exp(-f*.85)),t.scale.setScalar(.99)}}else{let u=function(y,b,T,R){const D=new At;D.setAttribute("position",new ut(y,3)),D.setAttribute("color",new ut(b,3));const O=new Ya(D,new Js({map:c,size:T,vertexColors:!0,blending:lr,transparent:!0,depthWrite:!1}));return O.frustumCulled=!1,O.material.onBeforeCompile=L=>{L.uniforms.travel={value:i},L.uniforms.period={value:R},L.uniforms.center={value:O.position},L.vertexShader=`uniform vec3 travel,period,center;
`+L.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(O),O};var a=u;let o=3432;const l=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=en(64,64,y=>{const b=y.createRadialGradient(32,32,0,32,32,32);for(const[T,R]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])b.addColorStop(T,"rgba(255,255,255,"+R+")");y.fillStyle=b,y.fillRect(0,0,64,64)}),h=[],m=[],f=[],_=[],S=Array.from({length:382},()=>J(l()-.5,l()-.5,l()-.5).multiplyScalar(110)).filter(y=>y.length()<55);S.push(J(0,1,-31),J(-9,5,-38),J(7,-5,-40),J(12,9,-45),J(-6,-8,-25));for(const y of S){const b=S.slice().sort((T,R)=>T.distanceToSquared(y)-R.distanceToSquared(y));for(const T of b.slice(1,5)){const R=l();for(let D=0;D<54;D++){const O=l(),L=.12+l()**3*2.7,N=y.clone().lerp(T,O);N.y+=Math.sin(Math.PI*O)*.087*y.distanceTo(T),N.addScaledVector(J(l()-.5,l()-.5,l()-.5),L),h.push(...N),m.push(.25+.57*R,.35+.21*R,1-.46*R)}}f.push(...y),_.push(1,.55,.18)}const d=u(h,m,.43,J(110,110,110)),p=u(f,_,3.3,J(110,110,110)),x=[],g=[],v=[],M=[];for(let y=0;y<34e3;y++){const b=y%24,T=l()*Math.PI*2,R=J(Math.cos(T),Math.sin(T),0).multiplyScalar(8+l()**5*.42);R.applyAxisAngle(J(0,1,0),b*Math.PI/24).applyAxisAngle(J(0,0,1),.49),x.push(...R),g.push(.21+.72*Math.abs(Math.cos(T)),.78,.99)}const w=u(x,g,.126,J(78,78,78)),E=Array.from({length:850},(y,b)=>{const T=l()**1.55*2.2,R=T*3.2+b%2*Math.PI+l()*.53;return J(T*Math.cos(R),T*Math.sin(R),.14*(l()-.5)).applyAxisAngle(J(1,0,0),.93)});for(let y=-2;y<=2;y++)for(let b=-1;b<=1;b++)for(let T=-2;T<=1;T++)for(const R of E){v.push(R.x+y*8,R.y+b*6,R.z+T*9);const D=R.length()*.45;M.push(1-.65*D,.64,.34+.66*D)}const C=u(v,M,.16,J(40,18,36));s=y=>{const b=y%34,T=Se.smoothstep(b,11,13)*(1-Se.smoothstep(b,21,23)),R=Se.smoothstep(b,21,23)*(1-Se.smoothstep(b,32,34));for(const D of[d,p])D.position.z=6+Math.sin(y*.1)*9,D.rotation.y=y*.026,D.material.opacity=.19+.81*(1-T-R);w.visible=T>0,w.material.opacity=T,w.position.set(0,.9,-23),w.rotation.set(.14+y*.06,y*.19,y*.04),C.visible=R>0,C.material.opacity=R,C.position.set(0,0,-8+(b-21)*.83),C.rotation.z=.32}}return{mode:e,fly(o,l,c){const u=Math.min(1,o.length())*Se.clamp(4*c,.24,31);return u&&i.addScaledVector(o,u*l/o.length()),u/1e3},update(o){r+=o,s(r);const l=r%34;return l<4?-1:l<12?0:l<22?1:2},dispose(){t.removeFromParent(),t.traverse(o=>{o.geometry?.dispose(),o.material?.map?.dispose(),o.material?.dispose()})}}}function Ay(){const n=new AudioContext,e=n.createGain(),t=n.createGain(),i=n.createDelay(2),r=n.createGain(),s=n.createBiquadFilter();t.gain.value=0,t.connect(n.destination),e.connect(t),i.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(i).connect(s).connect(r),r.connect(t),r.connect(i);function a(v,M,w,E,C,y="sine",b=v){const T=n.createOscillator(),R=n.createGain();T.type=y,T.frequency.setValueAtTime(v,M),T.frequency.exponentialRampToValueAtTime(b,M+E),R.gain.setValueAtTime(1e-5,M),R.gain.exponentialRampToValueAtTime(C,M+w),R.gain.exponentialRampToValueAtTime(1e-5,M+E),T.connect(R).connect(e),T.start(M),T.stop(M+E+.1)}const o=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=v=>110*2**(v/12);let c=0,u=0;function h(){if(!(n.state!=="running"||document.hidden))for(u<n.currentTime&&(u=n.currentTime+.03);u<n.currentTime+1.8;){const v=o[c%4];for(const[M,w]of v.entries())for(const E of[.997,1.003])a(l(w)*E,u,1.9+M*.23,19,.051/(1+M*.63));for(let M=0;M<4;M++){const w=v[2+(M*2+c)%3]+(M===1?12:0),E=u+[.13,2.52,4.2,6.72][M];a(l(w),E,.085,6,.036),a(l(w)*2.005,E,.033,2.2,.008)}u+=8.4,c++}}const m=n.createBuffer(1,n.sampleRate*3,n.sampleRate),f=m.getChannelData(0);for(let v=0;v<f.length;v++)f[v]=Math.random()*2-1;const _=n.createBufferSource(),S=n.createBiquadFilter(),d=n.createGain();_.buffer=m,_.loop=!0,d.gain.value=0,_.connect(S).connect(d).connect(t),_.start();const p=n.createOscillator(),x=n.createGain();p.frequency.value=54.9,x.gain.value=0,p.connect(x).connect(t),p.start(),n.onstatechange=h,setInterval(h,750);let g=-1;return{enable(v){v&&(n.resume().then(h),h()),t.gain.setTargetAtTime(v?.85:0,n.currentTime,.09)},update(v,M){const w=n.currentTime;w-g<.06||(g=w,d.gain.setTargetAtTime(.54*v,w,.18),S.frequency.setTargetAtTime(135+v*1210,w,.2),x.gain.setTargetAtTime(M*.12,w,.32))},cue(v){const M=n.currentTime+.01;if(v==="launch"&&a(72,M,.14,2.35,.15,"sine",303),v==="click"&&a(660,M,.009,.24,.043,"sine",875),v==="touchdown"&&a(125,M,.023,.88,.16,"sine",40),v==="step"&&a(92,M,.012,.22,.065,"triangle",46),v==="unfold"&&(a(110,M,.45,4.8,.09,"sine",440),a(220.5,M+.35,.6,4.6,.055,"triangle",659),a(880,M+1.05,.25,3.4,.032,"sine",1318)),v==="ping")for(const[w,E]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])a(E,M+w,.013,.26,.094);if(v==="arrive")for(const[w,E]of[330,494,660].entries())a(E,M+w*.17,.058,2.3,.066)}}}const Bi=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([n,e,t,i,r,s,a,o],l)=>({id:n,name:e,kind:t,lat:r,lon:s,year:i,relief:a,info:o,seed:362+l*31,china:n.startsWith("ce"),rover:l>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),ht=Math.PI,Qr=Se.clamp,es=Se.smoothstep;function Ic(n,e){n=Qr(n,-90,90),e=Qr(e,-180,180);const t=Math.imul(Math.round((n+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:n,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(n).toFixed(3)+"°"+(n<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function $h(n,e){const t=n.lat*ht/180,i=e.lat*ht/180,r=(e.lon-n.lon)*ht/180,s=Math.sin(r)*Math.cos(i),a=Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(r),o=1737*Math.atan2(Math.hypot(a,s),Math.sin(t)*Math.sin(i)+Math.cos(t)*Math.cos(i)*Math.cos(r)),l=(360+Math.atan2(s,a)*180/ht)%360,u=(ci.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:o,deg:l,text:o<.001?ze("当前地点"):u+" "+Math.round(l)%360+"° · "+(o<1?Math.round(o*1e3)+" m":o.toFixed(1)+" km")}}const lt=12040377,gt=1645602,kt=15591900,nn=7502211;function Ry(n,e){const{box:t,rod:i,ball:r,cyl:s,put:a,end:o}=ai(),l=en(256,256,x=>{x.fillStyle="#cd872a",x.fillRect(0,0,256,256);for(let g=0;g<3100;g++){const v=e()*256,M=e()*256,w=2+e()*28;x.fillStyle=e()<.5?"#ffea8366":"#5e210756",x.beginPath(),x.moveTo(v,M),x.lineTo(v+e()*w,M+e()*w),x.lineTo(v-w,M+3),x.fill()}});l.wrapS=l.wrapT=cr,l.repeat.set(3,2);const c=new Ft({map:l,bumpMap:l,bumpScale:.068,metalness:.58,roughness:.34}),u=new Ft({map:en(512,256,x=>{x.fillStyle="#bac1cb",x.fillRect(0,0,512,256);for(let g=0;g<512;g+=32)for(let v=0;v<256;v+=32)x.fillStyle=e()<.5?"#152855":"#243970",x.fillRect(g+1,v+1,31,31),x.fillStyle="#779ade",x.fillRect(g+16,v,1,32)}),metalness:.35,roughness:.28,side:Qt}),h=en(384,240,x=>{x.fillStyle=n.china?"#d92222":"#a82432",x.fillRect(0,0,384,240);function g(v,M,w,E=0){x.beginPath();for(let C=0;C<10;C++){const y=C*ht/5+E,b=C%2?w*.39:w;x.lineTo(v+Math.sin(y)*b,M-Math.cos(y)*b)}x.fill()}if(n.china){x.fillStyle="#f6de48",g(64,60,36);for(const[v,M]of[[128,24],[154,48],[154,84],[128,108]])g(v,M,12,Math.atan2(64-v,M-60))}else{x.fillStyle="#ebe8df";for(let v=1;v<13;v+=2)x.fillRect(0,240*v/13,384,240/13);x.fillStyle="#193566",x.fillRect(0,0,159,130),x.fillStyle="#ebe8df";for(let v=0;v<9;v++)for(let M=0;M<6-v%2;M++)g(13+26*M+13*(v%2),7+14.4*v,5.6)}}),m=new Ft({side:Qt,map:h,roughness:.84,metalness:.04});function f(x,g,v,M){i(lt,.022,[x,g-.77,v],[x,g,v]),a(new dn(M,24,8,0,2*ht,0,1.25).scale(1,.43,1),kt,x,g,v,-2.36),r(nn,M*.75,M*.08,M*.75,x,g+.09*M,v+.09*M,.79);for(let w=0;w<3;w++){const E=w*2*ht/3;i(gt,.009,[x+M*.79*Math.cos(E),g+M*.6*Math.sin(E),v-M*.6*Math.sin(E)],[x,g+M*.64,v+M*.64])}r(c,.055,.05,.055,x,g+M*.64,v+M*.64)}const _=n.china,S=_?1.05:2.08,d=_?1.32:2.35;a(new an(S,S,_?1.04:1.72,8),c,0,d,0,0,ht/8);for(const x of[-1,1])for(const g of[-1,1]){const v=x*S*1.5,M=g*S*1.5;s(c,_?.24:.46,.1,v,.068,M),s(nn,_?.13:.31,.07,v,.15,M),a(new an(_?.105:.18,_?.24:.46,.09,22),c,v,.124,M);for(const w of[.165,.29,.63,.72]){const E=C=>[v*(1-.58*C),.18+C*(d+.1),M*(1-.58*C)];i(w>.5?gt:lt,_?.089:.118,E(w),E(w+.039))}for(const w of[-1,1])i(lt,.025,[v,.16,M],[v*.48+w*.16,d*.71,M*.48-w*.16]),i(gt,.019,[v*.75,.52*d,M*.75],[v*.39+w*.34,d*.86,M*.39-w*.34]);i(lt,.068,[v,.18,M],[v*.42,d+.28,M*.42]),i(c,.105,[v*.8,d*.32,M*.8],[v*.5,d,M*.5]);for(const w of[0,1])i(gt,.045,[v,.19,M],[w?0:v*.55,d*.68,w?M*.55:0]);t(gt,.13,d*.67,.13,x*.65*S,d,g*.65*S)}if(a(new an(.21*S,.43*S,d*.41,24),nn,0,d*.49,0),_){t(lt,1.92,.12,1.92,0,1.89,0);for(const x of[-1,1]){t(gt,1.56,.055,1.39,1.83*x,1.89,0,.25),t(u,1.49,.059,1.34,1.83*x,1.9,0,.25);for(const g of[-.55,.55])i(lt,.026,[.8*x,1.21,g],[2*x,1.83,g]);i(lt,.022,[.79*x,1.89,-.68],[.79*x,2.83,-.68]),t(lt,.28,.075,3.82,.44*x,.73,2.64,.395);for(let g=0;g<21;g++)t(nn,.31,.05,.035,.44*x,1.48-g*.068,1.02+g*.164,.395)}for(const x of[-1,1]){for(let g=0;g<4;g++)t(lt,.052,.055,1.41,x*(1.059+g*.513),1.912,0,.25),t(gt,.043,.09,.07,x*.44,1.43-g*.48,1.12+g*1.15,.395);t(kt,.39,.51,.14,x*.61,1.45,.818);for(let g=0;g<7;g++)t(nn,.304,.023,.057,x*.61,1.265+g*.057,.894);t(c,.21,.146,.264,x*.81,2.01,.624),s(gt,.058,.102,x*.81,2.01,.778,ht/2);for(const g of[0,1,2])i(kt,.011,[x*.79,2.74-g*.08,-.68],[x*(1.09-g*.06),2.74-g*.08,-.68])}for(let x=0;x<19;x++)t(lt,.029,.028,.25,-.86+x*.095,1.971,.816);t(kt,.53,.48,.68,-.44,2.13,0),f(.45,2.68,-.13,.44),t(m,.53,.32,.01,0,1.64,.975)}else{a(new an(1.85,2.17,.26,8),gt,0,3.26,0,0,ht/8),t(nn,2.3,2.1,2.6,0,4.48,-.36);const x=en(512,512,L=>{L.fillStyle="#b8b9b2",L.fillRect(0,0,512,512);for(let N=0;N<512;N+=128)for(let j=0;j<512;j+=86){L.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",L.fillRect(j+1,N+1,84,126),L.strokeStyle="#676965",L.strokeRect(j+1,N+1,84,126);for(let k=0;k<8;k++)L.fillStyle="#565752",L.fillRect(j+4+k*11,N+4,2,2),L.fillRect(j+4+k*11,N+122,2,2)}}),g=new Ft({map:x,bumpMap:x,bumpScale:.014,metalness:.19,roughness:.51});a(new an(1.43,1.43,1.75,8),g,0,4.64,.74,ht/2,0,ht/8);for(const L of[-1,1]){t(gt,.99,1.53,1.75,1.37*L,4.46,-.69),r(L<0?c:lt,.53,.74,.69,1.54*L,4.8,.35),t(nn,.62,.9,.66,L*.93,5.48,-.48);for(const N of[-.95,.56])s(gt,.11,.37,L*1.91,4.27,N);i(lt,.021,[L*.72,5.43,0],[L*.72,6.98,0]),i(kt,.025,[L*.52,6.83,0],[L*.92,6.83,0]),i(lt,.037,[L*.27,3.38,2.11],[L*.27,.28,3.58])}for(let L=0;L<6;L++)t(gt,.033,1.57,.045,-1.36+L*.54,2.38,1.93),t(lt,.28,.114,.12,-.74+L*.296,5.56,1.42);for(const L of[-1,1]){for(let N=0;N<4;N++)t(lt,.024,.91,.04,L*(1.2+N*.11),4.41,.96);i(kt,.024,[L*.54,3.51,2.39],[L*.54,4.06,2.39]),i(kt,.024,[L*.54,4.06,2.39],[L*.54,4.28,1.61]),i(lt,.039,[L*.6,3.51,2.39],[L*.6,3.02,1.91])}t(gt,1.01,1.14,.14,0,4.05,1.675),t(kt,.93,1.06,.14,0,4.05,1.68),t(m,.56,.32,.025,0,4.17,1.77),t(lt,1.34,.12,1.06,0,3.46,2.01);for(let L=0;L<10;L++)t(lt,.53,.044,.095,0,.43+L*.305,3.5-L*.145);f(-.75,6.35,-.48,.57),f(-1.43,6.76,.41,.53),i(lt,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),i(gt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(gt,.71,.143,.17,.27,5.86,1.527);for(let L=0;L<6;L++)t(lt,.043,.14,.038,.012+.099*L,5.86,1.621);for(const L of[-1,1]){t(gt,1.09,.072,.41,L*.7,5.412,1.778,0,0,-L*.149),t(lt,1.113,.026,.408,L*.7,5.461,1.775,0,0,-L*.149),t(gt,.16,.78,.26,L*1.228,4.976,1.55,0,0,L*.21),t(c,.225,.62,.25,L*1.183,4.12,1.41);for(let N=0;N<7;N++)t(N%2===0?nn:gt,.031,.55,.33,L*(.46+.132*N),5.691,.787);i(lt,.021,[L*.18,5.56,1.652],[L*.14,4.68,1.659]),t(gt,.36,.22,.1,L*.69,4.303,1.68);for(let N=0;N<4;N++)t(lt,.31,.017,.028,L*.69,4.227+N*.05,1.74)}const v=new Ft({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const L of[-1,1]){const j=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([k,$])=>new Ae(L*k,$));a(new Cc(new Gh(j)),v,0,0,1.686);for(let k=0;k<4;k++){const $=j[k],ae=j[(k+1)%4];i(gt,.055,[$.x,$.y,1.68],[ae.x,ae.y,1.68]),i(nn,.016,[$.x,$.y,1.734],[ae.x,ae.y,1.734])}for(let k=0;k<4;k++)t(nn,.035,.31,.043,L*(.71+.095*k),4.24,1.646);i(kt,.024,[L*.46,4.59,1.78],[L*1.21,4.53,1.68]),t(nn,.13,.44,.06,L*.49,4.04,1.764);for(const k of[3.69,4.39])t(lt,.21,.09,.065,L*.45,k,1.8);i(gt,.045,[L*.44,3.34,2.42],[L*.44,.32,3.76]);for(const k of[-1.12,.86]){t(c,.43,.4,.52,L*1.91,4.55,k);for(const $ of[-1,1])a(new an(.079,.145,.24,12),nn,L*2.15,4.55+$*.11,k,0,0,L*ht/2),s(gt,.14,.01,L*2.276,4.55+$*.11,k,0,0,ht/2),a(new an(.065,.133,.24,12),gt,L*1.89,4.55+.31*$,k,0,0,$>0?ht:0)}for(let k=0;k<3;k++)t(k===1?gt:c,.49,.51,.19,L*1.26,1.77+k*.55,1.62),t(nn,.54,.03,.22,L*1.26,1.54+k*.55,1.62)}for(let L=0;L<11;L++)t(nn,.7,.021,.018,0,3.535,1.65+.084*L);t(gt,.34,.107,.049,0,3.782,1.77),i(lt,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),a(new an(.55,.71,.31,24),gt,0,6.01,.74),s(lt,.56,.065,0,6.195,.74),s(gt,.41,.067,0,6.206,.74);for(let L=0;L<24;L++){const N=L*ht/12;s(kt,.021,.048,.497*Math.cos(N),6.24,.74+.497*Math.sin(N))}const M=[];for(let L=0;L<30;L++)M.push(J(-3.76-.097*L,.016,5+.36*Math.sin(L*.41)));a(new us(new Ks(M),54,.014,5),gt,0,0,0),a(new an(.28,.56,.17,12),kt,-6.64,.11,4.78),s(c,.24,.34,-6.64,.36,4.78),s(lt,.26,.057,-6.64,.55,4.78);for(let L=0;L<3;L++){const N=L*ht*2/3;i(gt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(N),.015,4.78+.63*Math.cos(N)])}const w=new fn(1.52,.94,32,6),E=w.attributes.position;for(let L=0;L<E.count;L++)E.setZ(L,.067*Math.sin(14*E.getX(L)+E.getY(L)*3)+.04*Math.cos(E.getX(L)*8));a(w,m,5.49,1.91,3),s(lt,.022,2.48,4.72,1.24,3),t(lt,1.57,.025,.025,5.49,2.39,3),t(kt,.85,.08,.63,-3.8,.41,5,.7);for(let L=0;L<10;L++)for(let N=0;N<6;N++)t(11720427,.06,.04,.062,-4.16+.08*L,.61-.062*N,4.85+.074*N,.7);for(const L of[-1,1])i(lt,.026,[-3.8+L*.34,0,5.29],[-3.8+L*.34,.46,4.93]);const C=-5.2,y=7.8;for(let L=0;L<3;L++){const N=L*ht*2/3+.3;i(lt,.014,[C+.42*Math.cos(N),0,y+.42*Math.sin(N)],[C,1.18,y])}t(kt,.28,.22,.44,C,1.3,y,0,.45),s(gt,.065,.14,C+.11,1.3,y-.21,ht/2,0,-.45);const b=3.3,T=6.4;s(lt,.014,1.65,b,.82,T),t(lt,.36,.016,.016,b,1.62,T,0,.35);const R=new Ft({color:15594231,metalness:.38,roughness:.28,side:Qt});a(new fn(.32,1.22),R,b,.98,T,0,.35);const D=-6.8,O=-1.8;for(let L=0;L<3;L++){const N=L*ht*2/3;i(lt,.018,[D+.62*Math.cos(N),0,O+.62*Math.sin(N)],[D,1.42,O])}a(new dn(.86,20,8,0,2*ht,0,1.08).scale(1,.36,1),new Ft({color:13222578,metalness:.55,roughness:.42,wireframe:!0}),D,1.92,O,-2.25),i(c,.026,[D,1.42,O],[D,2.24,O+.34]),t(lt,.48,.22,.32,1.65,.11,4.85,0,-.22),t(gt,.46,.04,.3,1.65,.23,4.85,0,-.22)}if(n.id==="a12"){for(let v=0;v<3;v++){const M=v*ht*2/3,w=Math.cos(M),E=Math.sin(M);s(kt,.28,.09,8+w*1.9,.05,-7+E*1.9),i(kt,.05,[8+1.9*w,.1,-7+1.9*E],[8,1.48,-7]),i(kt,.038,[8+1.9*w,.1,-7+1.9*E],[8,.71,-7])}t(kt,1.05,.58,.92,8,1.04,-7),s(kt,.052,2.07,8,2.02,-7),f(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(n.id==="a14"){for(const x of[-1,1])s(gt,.26,.134,6.4+.48*x,.263,5,0,0,ht/2),s(lt,.17,.14,6.4+.48*x,.263,5,0,0,ht/2),i(lt,.022,[6.4+.41*x,.34,5],[6.4+.28*x,.89,6.28]);t(lt,.58,.04,.04,6.4,.89,6.28),t(kt,.94,.26,1.16,6.4,.52,5);for(let x=0;x<4;x++)s(nn,.07,.72,6.08+x*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(_||n.rover){const x=_?4:6.7,g=_?5.4:6.5,v=_?.58:.92,M=_?3:2;for(const w of[-1,1])for(let E=0;E<M;E++){const C=(E/(M-1)-.5)*(_?1.03:2.26),y=_?.165:.39;s(gt,y,.19,x+v*w,y,g+C,0,0,ht/2),s(_?c:nn,y*.65,.2,x+v*w,y,g+C,0,0,ht/2);for(let b=0;b<18;b++){const T=b*ht/9;t(lt,.205,.02,.024,x+v*w,y+y*Math.cos(T),g+C+y*Math.sin(T),T)}i(lt,.032,[x+v*w,y,g+C],[x,.48,g+C*.61])}if(t(c,v*1.58,.36,_?1.38:2.65,x,.5,g),_){for(const E of[-1,1])t(u,.71,.038,1.28,x+.86*E,.72,g,0,0,.12*E),t(gt,.71,.025,1.29,x+.86*E,.687,g,0,0,.12*E);t(kt,.85,.055,1.29,x,.71,g),t(m,.39,.23,.01,x,.5,g+.695),s(lt,.038,.72,x,1.03,g+.38),t(kt,.4,.16,.18,x,1.41,g+.38),t(gt,.47,.18,.123,x,1.416,g+.45);for(const E of[-1,1]){const C=x+.134*E;for(const[y,b,T]of[[.087,.53,lt],[.073,.55,gt],[.047,.564,2707820],[.029,.57,gt]])s(T,y,.02,C,1.414,g+b,ht/2);t(nn,.045,.39,1.42,x+.454*E,.51,g),t(kt,.146,.104,.092,x+.332*E,.606,g+.713),s(gt,.035,.056,x+.332*E,.606,g+.78,ht/2);for(const y of[-.64,0,.64])t(lt,.697,.046,.019,x+.86*E,.723,g+y,0,0,.12*E);for(const y of[.51,1.21])t(lt,.017,.052,1.303,x+y*E,.718+(y-.86)*.12,g);for(let y=0;y<3;y++){const b=x+v*E,T=(y-1)*.515;i(kt,.036,[b,.17,g+T],[x+.51*E,.42,g+T*.54]),i(nn,.022,[b,.184,g+T],[x+.51*E,.39,g+T*.54-.18]),s(lt,.062,.253,b,.165,g+T,0,0,ht/2);for(let R=0;R<8;R++){const D=R*ht/4;i(nn,.009,[b+E*.106,.165,g+T],[b+E*.106,.165+.136*Math.sin(D),g+T+.136*Math.cos(D)])}}}for(let E=0;E<9;E++)s(E%3?lt:gt,.048,.027,x,.784+E*.063,g+.38);const w=[J(x-.13,.75,g+.25),J(x-.059,.86,g+.42),J(x-.071,1.2,g+.42),J(x,1.376,g+.39)];a(new us(new Ks(w),14,.013,6),gt,0,0,0),s(kt,.155,.079,x,.77,g+.38),t(nn,.42,.095,.31,x+.18,.781,g-.27);for(let E=0;E<8;E++)t(gt,.022,.021,.265,x+.028+E*.044,.836,g-.27);s(lt,.011,.643,x+.326,1.053,g-.49),r(kt,.03,.03,.03,x+.326,1.37,g-.49),f(x-.2,1.12,g-.37,.24),i(lt,.024,[x-.22,.46,g+.68],[x-.34,.52,g+1.04]),i(c,.019,[x-.34,.52,g+1.04],[x-.26,.34,g+1.28]),s(gt,.052,.09,x-.26,.28,g+1.31,.4),s(lt,.04,.44,-.32,2.52,.36),t(kt,.24,.16,.2,-.32,2.78,.36),s(gt,.048,.06,-.32,2.78,.48,ht/2)}else{for(const w of[-1,1])t(kt,.55,.64,.1,x+w*.39,1,g-.34,-.21);f(x+.58,1.71,g+.9,.42),s(nn,.023,2,x-.62,1.37,g+.94)}}const p=o();for(const x of p.children)x.castShadow=x.receiveShadow=!0;return p}function Cy(n){const e=ai();if(!n.china)for(let t=0;t<39;t++){const i=t/38,r=i<.47?i*10:4.7+(i-.47)*5,s=3.84+Math.sin(i*ht)*1.65+(t%2?.11:-.11)+Math.max(i-.48,0)*11,a=i<.47?-.33:-1.12;for(let o=0;o<9;o++)e.box(4802372,.023,.006,.119,r+(o-4)*.032*Math.cos(a),.006,s-(o-4)*.032*Math.sin(a),0,a)}if(n.rover||n.china){const t=n.china?4:6.7,i=n.china?5.4:6.5;if(n.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,a=s*ht,o=t*.5;for(const l of[-1,1]){const c=o+l*(n.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,o-c*Math.cos(a),.0045,i-.4+c*Math.sin(a),0,a)}}}return e.end()}function Py(n,e,t){const i=Array.from({length:37},()=>{const d=t()*ht*2,p=2+t()**2*28,x=22+p+t()*114;return[x*Math.sin(d),x*Math.cos(d),p]});if(e.custom){i.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let d=0;d<22;d++){const p=t()*2*ht,x=1.9+5*t(),g=13+x+t()*47;i.push([Math.sin(p)*g,Math.cos(p)*g,x])}}function r(d,p){const x=Math.hypot(d,p);if(!e.custom&&x<14)return 0;let g=.28*Math.sin(d*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(d*1.18-p*1.31);g+=e.relief*.47*Math.sin(d*.082)*Math.cos(p*.046);for(const[E,C,y]of i){const b=((d-E)**2+(p-C)**2)/(y*y);b<2.25&&(g+=y*(.075*Math.exp(-12*(b-1)**2)-.24*(1-es(b,0,1))))}const v=Math.atan2(d,p),M=e.seed,w=1.7+.58*Math.sin(7*v+M)+.32*Math.cos(v*21)+.13*Math.cos(v*49+M)+.06*Math.cos(133*v);return g*(e.custom?es(x,2,6):es(x,14,32))+e.relief*w*3.7*es(x,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const s=new fn(520,520,244,244).rotateX(-ht/2),a=s.attributes.position,o=[];for(let d=0;d<a.count;d++){const p=a.getX(d),x=a.getZ(d),g=r(p,x);a.setY(d,g),s.attributes.uv.setXY(d,p/8,x/8);const v=e.custom?0:Math.exp(-.087*(p*p+x*x)),M=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*x));o.push(M,M*.968,M*.95)}s.setAttribute("color",new ut(o,3)),s.computeVertexNormals();const l=en(768,768,(d,p,x)=>{const g=d.createImageData(p,x);for(let v=0;v<g.data.length;v+=4){const M=132+68*t()+31*t();g.data.set([M,M,M,255],v)}d.putImageData(g,0,0);for(let v=0;v<480;v++){const M=t()*p,w=t()*x,E=t()*74+7,C=d.createRadialGradient(M,w,0,M,w,E);C.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),C.addColorStop(1,"#88888800"),d.fillStyle=C,d.fillRect(M-E,w-E,2*E,2*E)}for(let v=0;v<14e3;v++){const M=t()*p,w=t()*x,E=.4+t()**8*5;d.fillStyle="#25252859",d.beginPath(),d.ellipse(M+E*.61,w,E*1.24,E*.68,-.3,0,2*ht),d.fill(),d.fillStyle="#e3dfda6b",d.beginPath(),d.arc(M,w,E*.71,0,2*ht),d.fill()}});l.wrapT=l.wrapS=cr,l.anisotropy=4;const c=new Ft({vertexColors:!0,map:l,bumpMap:l,bumpScale:.026,roughness:1});if(e.id==="a17"){const d=new Mt(new oo(1.2,29),new Ft({map:l,color:11626561}));d.rotation.x=-ht/2,d.position.set(-5.6,.003,2.7),d.scale.y=.57,d.receiveShadow=!0,n.add(d)}const u=new Mt(s,c);u.receiveShadow=!0,n.add(u);const h=new cs(1,2),m=h.attributes.position;for(let d=0;d<m.count;d++){const p=m.getX(d),x=m.getY(d),g=m.getZ(d),v=.86+.15*Math.sin(5*p+3*g)*Math.cos(7*x)+.084*Math.cos(11*g-3*x);m.setXYZ(d,p*v+.21*x,Math.min(.61,x*v),g*v)}h.computeVertexNormals();const f=new ur(h,new Ft({map:l,bumpMap:l,bumpScale:.067,roughness:1}),2700),_=new Bt,S=new rt;for(let d=0;d<f.count;d++){const p=t()*ht*2,x=1+t()**2*103,g=Math.cos(p)*x,v=Math.sin(p)*x,M=.018+t()**7*(x<11?.14:x<21?.42:1.56);_.position.set(g,r(g,v)-M*.18,v),_.scale.set(M*(1+t()*.88),M*.77,M),_.rotation.set(t(),t()*6,t()*.7),_.updateMatrix(),f.setMatrixAt(d,_.matrix),f.setColorAt(d,S.setScalar(.18+t()*.49))}return f.castShadow=f.receiveShadow=!0,n.add(f),r}function Ly(n,e,t,i){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new zt;n.add(a);const o=Py(a,t,s);t.custom||a.add(Ry(t,s),Cy(t));const l=new nc(16774631,3.48);l.position.set(-33,17,13),l.castShadow=!0;const c=l.shadow;c.mapSize.setScalar(i.shadow),Object.assign(c.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),c.camera.updateProjectionMatrix(),c.bias=-15e-5,c.normalBias=.023,c.autoUpdate=!1,c.needsUpdate=!0,e.shadowMap.enabled=!0,a.add(l,l.target,new qh(10859222,12893618,.39));const u=new zt;n.add(u);const h=[];for(let V=0;V<3e3;V++)h.push(...J().setFromSphericalCoords(2700,Math.acos(s()),s()*ht*2));const m=new At;m.setAttribute("position",new ut(h,3)),u.add(new Ya(m,new Js({color:8489121,size:1.1,sizeAttenuation:!1})));const f=Math.asin(Math.cos(t.lat*ht/180)*Math.cos(t.lon*ht/180));let _;if(f>0){const V=new Wh().load("./maps/2k_earth_daymap.jpg");V.colorSpace=Tn,_=new zt;const ee=new Mt(new dn(28,48,32),new Ft({map:V,emissiveMap:V,emissive:8165320,roughness:.72})),z=new Mt(new dn(29.8,36,24),new Rt({color:5089535,transparent:!0,opacity:.26,side:Yt,blending:lr,depthWrite:!1}));_.add(ee,z),_.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580),ee.rotation.set(.46,-.74,-.3),u.add(_)}const S=180,d=new Float32Array(S*3),p=new Float32Array(S*3),x=new Float32Array(S),g=new At;g.setAttribute("position",new Mn(d,3).setUsage(Ir));const v=en(64,64,V=>{const ee=V.createRadialGradient(32,32,0,32,32,32);ee.addColorStop(0,"rgba(225,220,210,0.65)"),ee.addColorStop(.5,"rgba(175,170,162,0.22)"),ee.addColorStop(1,"rgba(140,136,130,0)"),V.fillStyle=ee,V.fillRect(0,0,64,64)}),M=new Js({map:v,size:.42,transparent:!0,opacity:.55,depthWrite:!1,color:14341320}),w=new Ya(g,M);w.frustumCulled=!1,a.add(w);let E=0;function C(V,ee,z,re,Y,Q){for(let ge=0;ge<re;ge++){const ve=E++%S,be=ve*3,Qe=s()*ht*2,Ge=.15+s()*Y;d[be]=V+Math.cos(Qe)*Ge,d[be+1]=ee+.05,d[be+2]=z+Math.sin(Qe)*Ge;const U=.6+s()*1.8;p[be]=Math.cos(Qe)*U*Y,p[be+1]=Q*(.45+s()*.75),p[be+2]=Math.sin(Qe)*U*Y,x[ve]=.65+s()*.55}}function y(V){let ee=!1;for(let z=0;z<S;z++){const re=z*3;if(x[z]>0){ee=!0,x[z]=Math.max(0,x[z]-V),d[re]+=p[re]*V,d[re+1]+=p[re+1]*V,d[re+2]+=p[re+2]*V,p[re+1]-=1.62*V;const Y=o(d[re],d[re+2])+.02;d[re+1]<Y&&(d[re+1]=Y,x[z]=0)}else d[re+1]=-999}w.visible=ee,ee&&(g.attributes.position.needsUpdate=!0)}const b=J(),T=J(),R=t.custom?0:t.china?10.9:t.rover?17:14,D={site:t,group:a,sky:u,location:t,altitude:0,speed:0,descent:0,stepped:!1,eye:b,reset:$,update:ae,dispose:X};let O=0,L=0,N=0,j=0,k=!1;D.earthrise=V=>{if(!_)return;const ee=-.04+.32*es(V,0,9);_.position.set(-.24,Math.sin(ee),-Math.cos(ee)).setLength(1580),_.scale.setScalar(1.52)};function $(){_&&(_.scale.setScalar(1),_.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580)),D.rise=null,D.descent=4,D.stepped=!1,O=L=N=j=0,k=!1,x.fill(0),b.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,R+14),ae(0,J(),1)}function ae(V,ee,z,re=!1){if(T.copy(b),D.stepped=!1,ee.lengthSq()&&(D.descent=0),D.descent){const Ge=D.descent;D.descent=Math.max(0,D.descent-V);const U=es(D.descent,0,4);b.z=R+14*U,b.y=1.64+(t.custom?22:6.36)*U,V>0&&D.descent>0&&D.descent<2.6&&!t.custom&&C(0,o(0,0),0,Math.ceil(3+4*(1-D.descent/2.6)),2.4,.55),Ge>0&&D.descent===0&&C(b.x,o(b.x,b.z),b.z,18,1.5,.7)}else{if(D.guided&&ee.lengthSq()===0){const et=es(D.guided,4,10);b.z=R-(t.china?2.25:5.7)*et,b.x=t.china?1.8+1.06*et:1.74-1.96*et,O=D.guided>4&&D.guided<10?Math.abs(Math.sin((D.guided-4)*2.4))*(re?.05:.16):Se.damp(O,0,8,V)}else{const et=ee.length(),Ne=V*Qr(z*1.9,.06,18)/Math.max(1,et),Ve=Math.hypot(ee.x,ee.z),Me=o(b.x,b.z)+1.64;if(ee.y>.22||b.y-O-N>Me+.65)O=Se.damp(O,0,10,V),L=0,N=Se.damp(N,0,10,V),k=!1,b.addScaledVector(ee,Ne);else{b.x+=ee.x*Ne,b.z+=ee.z*Ne,ee.y<-.22&&(b.y+=ee.y*Ne),Ve>.04&&V>0&&(j+=V*2.8,O<=.001&&L<=0&&(L=re?Qr(.92+Math.log1p(z)*.12,.88,1.15):Qr(1.52+Math.log1p(z)*.28,1.45,2.2),k=!0)),(O>0||L>0)&&(L-=(re?2.4:3.1)*V,O+=L*V,O<=0&&(O=0,L=0,k&&(k=!1,N=re?-.025:-.085,D.stepped=!0,C(b.x,o(b.x,b.z),b.z,10,.45,.62)))),N=Se.damp(N,0,11,V);const ue=o(b.x,b.z)+1.64;b.y=ue+O+N}}const Ge=Math.hypot(b.x,b.z);Ge>108&&(b.x*=108/Ge,b.z*=108/Ge);const U=t.china?1.46:2.41;if(!t.custom&&b.y<(t.china?3.2:6.6)&&Math.hypot(b.x,b.z)<U){const et=Math.atan2(b.z,b.x);b.x=Math.cos(et)*U,b.z=Math.sin(et)*U}b.y=Qr(b.y,o(b.x,b.z)+1.52,52)}V>0&&y(V);const Y=t.lat*ht/180,Q=Math.hypot(b.x,b.z-R)/1737e3,ge=Math.atan2(b.x,R-b.z),ve=Math.asin(Qr(Math.sin(Y)*Math.cos(Q)+Math.cos(Y)*Math.sin(Q)*Math.cos(ge),-1,1)),be=t.lon+Math.atan2(Math.sin(ge)*Math.sin(Q)*Math.cos(Y),Math.cos(Q)-Math.sin(Y)*Math.sin(ve))*180/ht;D.location={lat:ve*180/ht,lon:(be+540)%360-180},D.altitude=Math.max(1.64,b.y-o(b.x,b.z)),D.speed=V?T.distanceTo(b)/V/1e3:0;const Qe=!re&&O>0?Math.sin(j)*.045*Math.min(1,O*4):0;a.position.set(-(b.x+Qe),-b.y,-b.z),a.updateMatrixWorld(),c.updateMatrices(l)}function X(){const V=new Set;for(const ee of[a,u])ee.removeFromParent(),ee.traverse(z=>{z.geometry?.dispose(),z.material&&V.add(z.material)});for(const ee of V)ee.map?.dispose(),ee.dispose();c.dispose(),e.shadowMap.enabled=!1}return $(),D}function Dy(){const n=[new F(-.97,.243,0),new F(.97,-.243,0),new F],e=[new F(.5062,.4324,.06),new F(.4422,.4324,-.06),new F(-.9484,-.8648,0)],t=new F;function i(h){for(let m=1;m<3;m++)for(let f=0;f<m;f++){t.subVectors(n[f],n[m]);const _=h/(t.lengthSq()*t.length());e[m].addScaledVector(t,_),e[f].addScaledVector(t,-_)}}function r(h){for(let m=0;m<3;m++)n[m].addScaledVector(e[m],h)}const s=1/128,a=s/(2-Math.cbrt(2)),o=s-2*a;let l=0,c=0;function u(h,m){for(l+=h;l>=s;)i(a/2),r(a),i((a+o)/2),r(o),i((a+o)/2),r(a),i(a/2),l-=s,++c%4===0&&m?.(n)}return{p:n,v:e,advance:u}}const yn={rate:1,time:0};let Au=1;const On={get value(){return yn.rate||Au},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(n){yn.rate=Au=10**(Math.max(0,Math.min(1,n))*4-2)},nudge(n){this.set(this.fraction+n/400)},pause(){yn.rate=yn.rate?0:Au}},eo=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],eh=J(0,1,0),_m=[];function Uc(n,e,t){for(const[i,r]of n.entries()){const s=ce[r],a=ce[e].p,o=s.p.clone().sub(a);s.orbit={center:a,offset:o,angle:0,omega:2*Math.PI/t[i]},_m.push(s)}}Uc(eo,"sun",[45,67,98,130,178,242,311,402]);Uc(["station","moon"],"earth",[1/0,32]);Uc(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);Uc(["titan"],"saturn",[65]);const Qh=["alpha","beta","proxima"].map(n=>ce[n]),ef=ce.tris.p.clone().add(J(0,38e5,-125e5)),Iy=ce.tris.p.clone().sub(ef),Uy=ce.tri.p.clone().sub(ce.tris.p),Cd=Dy(),Ny=new Fn().setFromEuler(new Sn(.68,-.34,.22)),ym=()=>yn.time*.008;for(const n of Qh)n.trail={points:Array.from({length:128},()=>J()),next:0,count:0};function Mm(n,e){n.copy(e).applyQuaternion(Ny).multiplyScalar(445e4).add(ef)}function Fy(n){for(let e=0;e<3;e++){const t=Qh[e].trail;Mm(t.points[t.next],n[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function Sm(n){Cd.advance(n*2.6,Fy);for(let e=0;e<3;e++)Mm(Qh[e].p,Cd.p[e])}Sm(0);function zy(n){const e=yn.time+=n*yn.rate;for(const t of _m){const i=t.orbit;i.angle=e*i.omega,t.p.copy(i.offset).applyAxisAngle(eh,i.angle).add(i.center)}ce.tris.p.copy(Iy).applyAxisAngle(eh,ym()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(ef),ce.tri.p.copy(ce.tris.p).add(Uy),Sm(n*yn.rate)}const Qs=new Fn().setFromEuler(new Sn(.4,-.51,.3,"ZYX")),ac=J(0,0,1).applyQuaternion(Qs),oc={m31:new Sn(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new Sn(-Math.acos(.127),0,-.1,"ZYX")},lc={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]};for(const n of Bi)lc[n.id]=[.5+n.lon/360,.5+n.lat/180];const xi={blueRing:["进入蓝色星环","m31",()=>J(.19,-.57,.114).applyEuler(oc.m31).multiplyScalar(ce.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>J(-.25,-.71,.066).applyEuler(oc.opo0328a).multiplyScalar(ce.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>J(0,0,ce.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>J(0,0,ce.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>J(0,0,ce.earth.r*1.36)],aurora:["极地极光","earth",()=>J(0,0,ce.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>ac.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>J(0,7.5,3.6).multiplyScalar(An)],earthMoon:["地月公转","earth",()=>J(0,89500,24e3)],rings:["穿入土星环","saturn",()=>J(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*ce.saturn.r).applyAxisAngle(J(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>J(-.21,.046,.085).multiplyScalar(ce.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>J(0,0,ce.tris.r*9.5).applyAxisAngle(eh,ym())],pale:["回望暗淡蓝点","voyager",()=>J(0,0,.008)],rise:["月面地出","moon",()=>J(0,0,ce.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>J(0,0,ce.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>J(0,4.3,6.3).multiplyScalar(ce.hole.r)],home:["返回舱外","station"]};for(const n of Bi)xi[n.id]=[n.name,"moon",()=>J(0,0,ce.moon.r*1.008)];for(const n of["sun","earth","moon","saturn","jupiter","tris"])xi[n]=["近看"+ce[n].name,n,()=>J(0,0,ce[n].r*1.055)];function el(n,e=t=>t.d){const t=(s,a,o)=>{const l=Math.max(0,Math.min(1,(s-a)/(o-a)));return 1-l*l*l*(l*(l*6-15)+10)};if(n===ce.earth||n===ce.moon){const s=n===ce.earth,a=s?ce.moon:ce.earth;return 1-(s?.922:.72)*t(e(a),a.r*3.2,a.r*3.2+24e3)}if(n!==ce.sun)return 1;let i=0,r=1;for(const s of eo){const a=ce[s],o=t(e(a),Math.max(76e3,a.r*6),Math.max(14e5,a.r*34));o>i&&(i=o,r=Math.min(1,.015*Math.sqrt(An*e(n))/n.r))}return 1-(1-r)*i}Object.assign(Xd,{钟:"鐘",厘:"釐",旷:"曠",篮:"籃",宽:"寬",摄:"攝",亿:"億",题:"題",没:"沒",龙:"龍",氢:"氫"});const bm=`
空间站约 90 分钟绕地球一圈，航天员每天能看到 16 次日出。|The station circles Earth every 90 minutes. Crews see 16 sunrises a day.|Da una vuelta cada 90 minutos. La tripulación ve 16 amaneceres al día.|Un tour toutes les 90 minutes, soit 16 levers de soleil par jour.|Eine Runde dauert 90 Minuten. Die Crew sieht 16 Sonnenaufgänge am Tag.|約90分で地球を一周し、1日に16回の日の出が見えます。|약 90분마다 지구를 돌아 하루에 16번 해돋이를 봅니다.
天和核心舱长 16.6 米。乘组通常在这里生活约半年。|Tianhe is 16.6 m long. A crew usually lives here for about six months.|Tianhe mide 16,6 m. Cada tripulación vive aquí unos seis meses.|Tianhe mesure 16,6 m. Un équipage y vit environ six mois.|Tianhe ist 16,6 m lang. Eine Crew lebt hier rund sechs Monate.|天和は全長16.6 m。乗組員は通常約半年ここで暮らします。|톈허의 길이는 16.6m입니다. 승무원은 보통 약 6개월을 지냅니다.
月球正以每年约 3.8 厘米的速度慢慢远离地球。|The Moon drifts about 3.8 cm farther from Earth every year.|La Luna se aleja unos 3,8 cm de la Tierra cada año.|La Lune s’éloigne d’environ 3,8 cm par an.|Der Mond entfernt sich jedes Jahr rund 3,8 cm von der Erde.|月は毎年約3.8 cmずつ地球から遠ざかっています。|달은 해마다 약 3.8cm씩 지구에서 멀어집니다.
两位航天员在舱外走了约两个半小时，留下的激光反射器至今仍在使用。|Two astronauts walked here for 2.5 hours. Their laser reflector still works.|Dos astronautas caminaron 2,5 horas. Su reflector láser aún funciona.|Deux astronautes ont marché 2 h 30. Leur réflecteur laser sert encore.|Zwei Astronauten liefen hier 2,5 Stunden. Ihr Laserreflektor dient noch.|二人は約2時間半活動しました。レーザー反射鏡は今も現役です。|두 사람이 약 2시간 반을 걸었고 레이저 반사경은 지금도 쓰입니다.
2013 年 12 月着陆，这是自 1976 年以来人类首次在月球软着陆。|December 2013: the first soft landing on the Moon since 1976.|Diciembre de 2013: primer alunizaje suave desde 1976.|Décembre 2013 : premier alunissage en douceur depuis 1976.|Dezember 2013: die erste weiche Mondlandung seit 1976.|2013年12月、1976年以来初めての月面軟着陸でした。|2013년 12월, 1976년 이후 첫 달 연착륙이었습니다.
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
`).map(n=>n.split("|")),Oy=5;function ky(n){const e=bm[n];return e?ci.startsWith("zh")?ze(e[0]):e[hc.indexOf(ci)-1]:""}const By={sun:[1392700,28,"25 d","5,500"],mercury:[4879,.38,"59 d","−180 … 430","3.2 min"],venus:[12104,.91,"243 d","465","6 min"],earth:[12742,1,"23.9 h","15","8.3 min"],moon:[3475,.17,"27.3 d","−173 … 127","8.3 min"],mars:[6779,.38,"24.6 h","−65","12.7 min"],jupiter:[139820,2.53,"9.9 h","−110","43 min"],saturn:[116460,1.07,"10.7 h","−140","80 min"],uranus:[50724,.89,"17.2 h","−195","2.7 h"],neptune:[49244,1.14,"16.1 h","−200","4.2 h"],io:[3643,.18,"1.8 d","−130","43 min"],europa:[3122,.13,"3.6 d","−160","43 min"],ganymede:[5268,.15,"7.2 d","−160","43 min"],callisto:[4821,.13,"16.7 d","−140","43 min"],titan:[5150,.14,"15.9 d","−179","80 min"],ceres:[940,.03,"9.1 h","−105","23 min"],pluto:[2377,.06,"6.4 d","−230","5.5 h"]},Vy=["直径","重力","自转周期","温度","阳光抵达"];function Hy(n){const e=By[n];return e?e.map((t,i)=>[ze(Vy[i]),i===0?t.toLocaleString("en-US")+" km":i===1?t+" g":i===3?t+" °C":t]):[]}const wm=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings",10],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。","三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。","suns",16],["tris","三体星","向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。","高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。"],["tri","智子实验场","前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。","抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。","lab",15],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。",!1,10],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm",10],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Xt=wm.map(([n,,,e,t=!1,i=7],r)=>[n,qd(r,e),t,i+(bm[r]?Oy:0)]),hs=wm.map(([,n,e])=>[ze(n),ci.startsWith("zh")?ze(e):ze("下一站 · ")+ze(n)]);function Em(n){return n>Vt?Number((n/Vt).toPrecision(3))+" 光年/s":n>Qa?Number((n/Qa).toPrecision(3)).toLocaleString("en-US")+" c":n<1?(n*1e3).toFixed(1)+" m/s":Zn(n)+"/s"}const Ma=J(),Gy=new Fn;function Tm(n,e){return Ma.copy(n).normalize().applyQuaternion(Gy.copy(e).invert()),{angle:Math.atan2(Ma.x,Ma.y),behind:Ma.z>0,aligned:Ma.z<-.988}}function Am(n){return n.route?n.route.p<.5?"加速":"减速":n.speed?"推进":"悬停"}const Rm=-Math.atan2(.62,1.62);function Wy(n){const e=en(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=Un;const t=e.image.getContext("2d"),i=new zt;n.add(i);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Mt(new fn(1.12,.254),new Rt({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=Rm,s.renderOrder=8090;const a=new Mt(new Ac(.023,.07,4),new Rt({...r,color:16761451}));a.renderOrder=8091,i.add(s,a);let o="",l=0;return function(u,h,m,f,_,S,d,p,x,g=null){if(i.visible=h.active&&!h.menu&&(!!x||_>=0||!!p||h.source!=="controller"&&!!m.route),!i.visible)return;i.position.copy(h.head),i.quaternion.copy(h.orientation);const{angle:v,behind:M,aligned:w}=Tm(m.route?.sight||f.delta,h.orientation),C=f.id==="voyager"&&_>=0&&Xt[_][2]===!0?Se.clamp(-f.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(C/1.62),s.scale.setScalar((_>=0?1.22:1)*C/1.62),a.visible=!x&&!w&&_<0&&!p,a.rotation.z=-v,a.position.set(.53*Math.sin(v),.37*Math.cos(v),-1.35),u<l)return;l=u+(x?.progress!=null?.05:.16);const y=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,b=x?x.title:p?"星际漫游  ·  旅程已中断":_>=0?"星际漫游   "+String(_+1).padStart(2,"0")+" / "+Xt.length+"     "+hs[_][0]+"   ·   "+(S?"已暂停":m.route?"前往途中":"到站观景"):f.name+(M?" · 身后":"")+"    "+y+"°   "+(S?"暂停":Am(m))+"  "+Em(S?0:m.speed),T=x?.hint||p||(_>=0?S?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":d:m.route?"距目标 "+Zn(f.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),R=ze(b),D=d===T?T:ze(T),O=x?.progress??g,L=Math.round(448*(O||0)),N=R+D+(O!=null?L:-1);if(N===o)return;o=N,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const j=t.measureText(D).width>944,k=j?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,k,1024,232-2*k,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(R,512,k+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",j){let $=Math.ceil(D.length/2);if(D.includes(" ")){let ae=$,X=1/0;for(let V=1;V<D.length-1;V++)D[V]===" "&&Math.abs(V-$)<X&&(X=Math.abs(V-$),ae=V+1);$=ae}else{for(let ae=$-3;ae<=$+3;ae++)if("。！？，、 ".includes(D[ae])){$=ae+1;break}"。！？，、".includes(D[$])&&$++}t.fillText(D.slice(0,$).trimEnd(),512,127,952),t.fillText(D.slice($).trimStart(),512,188,952)}else t.fillText(D,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,O!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-k,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-k,L,5)),e.needsUpdate=!0}}function Xy(n){const e=2*Math.min(n,1-n);return e<=0?0:.5*Math.exp(2-2/e)}const Gs=n=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(n.kind),qy=ac.clone().multiplyScalar(.00902),Ru=Qs.clone().invert();function Pd(n,e,t,i,r){const s=e.x*e.x+e.y*e.y,a=n.x*e.x+n.y*e.y,o=n.x*n.x+n.y*n.y-t*t,l=a*a-s*o;if(l<0||s<1e-12&&o>0)return 1/0;let c=s<1e-12?-1/0:(-a-Math.sqrt(l))/s,u=s<1e-12?1/0:(-a+Math.sqrt(l))/s;if(Math.abs(e.z)<1e-9){if(n.z<i||n.z>r)return 1/0}else{const h=(i-n.z)/e.z,m=(r-n.z)/e.z;c=Math.max(c,Math.min(h,m)),u=Math.min(u,Math.max(h,m))}return c>=0&&c<=u?Math.max(0,c-5e-5):1/0}const jy=ce.voyager.p.clone().sub(ce.sun.p).setLength(17);class Yy{stationLocal=J();anchor=ce.station;offset=J(0,0,this.anchor.r*this.anchor.view);heading=J(0,0,-1);velocity=J();speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}stopMotion(){this.velocity.setScalar(0),this.speed=0}tick(e){ce.voyager.p.addScaledVector(jy,e),this.route||zy(e),this.locate()}locate(){let e=1/0;for(const i of $t){i.delta.subVectors(i.p,this.anchor.p).sub(this.offset),i.d=i.delta.length();let r=Gs(i)?i.d-i.r:i.d;i.id==="milky"&&i.d<i.r*.75||r<e&&(e=r,this.nearest=i)}const t=this.stationLocal.copy(ce.station.delta).negate().applyQuaternion(Ru);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==ce.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===ce.saturn){const i=ce.saturn,r=Math.abs(i.delta.x*-.188+i.delta.y*.927+i.delta.z*.325)/i.r,s=Math.hypot(i.delta.x,i.delta.y,i.delta.z)/i.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*Se.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const i=t?.custom?J(0,0,e.r*1.008):xi[t]?.[2]?.()??(t===!0?J(0,5e-5,.00169):J(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&i.applyAxisAngle(J(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const y=t==="undock";y&&i.copy(ac).multiplyScalar(.022);const b=this.stationLocal.clone(),T=b.distanceTo(J(0,0,y?.022:.003));this.route={target:e,detail:t,end:i,from:b,dock:!0,yaw:Math.atan2(i.x,i.z),p:0,duration:Se.clamp(T*92+2.5,3,7),length:T};return}const s=e.d,a=y=>Gs(y)||y===ce.station&&e===y&&s>.026&&t!=="cabin",o=Math.max(s,i.length()),l=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(i),u=c.clone().multiplyScalar(.5),h=J(),m=(y,b)=>{const T=y.clone().normalize(),R=y.length();for(const D of $t){if(!a(D))continue;const O=b?J().subVectors(D.p,e.p).sub(i):D.delta.clone(),L=D.r*(D.id==="haumea"?1.4:1.002);if(O.addScaledVector(T,-Se.clamp(O.dot(T),0,R)).length()<L*.999999)return!1}return!0},f=c.clone().normalize(),_=J().crossVectors(f,Math.abs(f.y)<.9?J(0,1,0):J(1,0,0)).normalize();for(let y=0;y<256&&(h.subVectors(u,c),!(m(u,!1)&&m(h,!0)));y++){const b=o*.035*1.77**Math.floor(y/32);u.copy(c).multiplyScalar(.5).addScaledVector(_.clone().applyAxisAngle(f,y*2.4),b)}h.subVectors(u,c);const S=u.length(),d=h.length(),p=u.normalize(),x=h.normalize().negate();let g=Math.min(S,d)*.91;for(const y of $t)if(a(y)){const b=y.delta.clone().addScaledVector(p,-S).length()-y.r*(y.id==="haumea"?1.4:1.002);g=Math.min(g,Math.max(0,b*.97))}const v=[0];for(let y=0;y<80;y++){const b=(y+.5)/80;v.push(v[y]+2*g/80*J().lerpVectors(p,x,b).length())}const M=S-g,w=d-g,E=M+v[80]+w,C=Math.log10(1+E/Math.min(l,i.length()));this.route={detail:t,yaw:r,target:e,end:i,origin:this.anchor,from:this.offset.clone(),u:p,v:x,arc:v,cut:g,first:M,last:w,length:E,duration:Se.clamp(3.1+C*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const i=Xy(t.p),r=(t.p<.5?i:1-i)*t.length,s=(t.p>=.5?i:1-i)*t.length;if(t.dock){this.anchor=t.target;const o=Se.smoothstep(t.p,0,1),l=t.detail==="undock",c=Se.smoothstep(t.p,0,l?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,h=Se.lerp(t.from.z,l?.022:.003,o),m=u?Se.lerp(Se.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,Se.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),m).applyQuaternion(Qs),this.heading.copy(ac).multiplyScalar(l?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const o=r-t.first;let l=0;for(;l<79&&t.arc[l+1]<o;)l++;const c=(l+(o-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const a=2*Math.min(t.p,1-t.p);if(this.speed=a>0?4*i*t.length/(t.duration*a*a):0,this.locate(),t.p===1)return this.route=null,this.stopMotion(),t.target}move(e,t,i){const r=e.lengthSq()>0;if(!r&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const s=this.stepSpeed*(i?4:1);let a,o;if(r){a=e.clone().normalize();const c=s*Math.min(1,e.length()),u=this.velocity.length(),h=t>0&&t<.06&&u>0?1-Math.exp(-t*12):1;this.velocity.lerp(a.clone().multiplyScalar(c),h),o=this.velocity.length(),a.copy(this.velocity).divideScalar(Math.max(1e-12,o))}else{const c=Math.exp(-t*16);if(this.velocity.multiplyScalar(c),o=this.velocity.length(),o<s*.015||o<1e-6){this.stopMotion();return}a=this.velocity.clone().divideScalar(o)}this.heading.copy(a);let l=Math.min(o*t,Vt*2e7);for(const c of $t){if(!Gs(c))continue;const u=c.delta.dot(a);if(u<=0)continue;const h=c.r*(c.id==="hole"?1.18:c.id==="haumea"?1.4:1.002),m=c.delta.lengthSq()-u*u;m<h*h&&(l=Math.min(l,Math.max(0,u-Math.sqrt(h*h-m))))}if(!this.cabin&&this.anchor===ce.station){const c=qy.clone().sub(this.offset),u=c.dot(a);if(u>0&&this.stationLocal.z>.00902&&c.addScaledVector(a,-Math.min(l,u)).length()<75e-5)return this.offset.addScaledVector(a,Math.min(l,Math.max(0,u-75e-5))),this.stopMotion(),this.locate(),"board";const h=a.clone().applyQuaternion(Ru);l=Math.min(l,Pd(this.stationLocal,h,.0022,-.0137,.0058),Pd(this.stationLocal,h,.00118,.0057,.00902))}if(this.offset.addScaledVector(a,l),this.cabin&&this.anchor===ce.station){this.offset.applyQuaternion(Ru),this.offset.x=Se.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=Se.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const c=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),h=(this.offset.z>.0054?62e-5:75e-5+6e-4*Se.smoothstep(c,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);h<1&&(this.offset.x*=h,this.offset.y*=h),this.offset.applyQuaternion(Qs)}this.speed=l/(t||1),l<1e-9&&!r&&this.stopMotion(),this.locate()}}const Zy=Math.sqrt(27)/2;function Jy(n=768,e=512){const t=new Uint16Array(n*e*4),i=Op.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let o=0;o<n;o++){const l=2*o/(n-1)-1,c=Zy*Math.exp(4*l*Math.abs(l));let u=0,h=1,m=4*Math.PI,f=0,_=0;for(let S=0;S<e;S++){const d=S*r;if(t[(S*n+o)*4]=i(u),!(d>=m))for(let p=0;p<4;p++){const x=1.5*u*u/c-u,g=u+s*h/2,v=h+s*x/2,M=1.5*g*g/c-g,w=u+s*v/2,E=h+s*M/2,C=1.5*w*w/c-w,y=u+s*E,b=h+s*C,T=1.5*y*y/c-y,R=u;u+=s*(h+2*v+2*E+b)/6,h+=s*(x+2*M+2*C+T)/6;const D=Math.atan2(u*Math.sqrt(Math.max(0,1-u/c)),h);for(;_<e&&_*Math.PI/2/(e-1)<=D;){const O=(_*Math.PI/2/(e-1)-f)/Math.max(1e-10,D-f);t[(_*n+o)*4+1]=i(d+s*(p+O)),_++}if(f=D,u<0||u>c){u=u<0?0:c,m=d+s*(p+(u-R)/Math.max(1e-10,Math.abs(h*s))*Math.sign(h));break}}}for(let S=0;S<e;S++)t[(S*n+o)*4+2]=i(m)}const a=new ao(t,n,e,Yn,ps);return a.minFilter=a.magFilter=Un,a.needsUpdate=!0,a}const Ky=`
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
  }`,$y=`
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
`,Cm={transparent:!0,depthWrite:!1,blending:lr},Qy=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function e2(n,e){return new bn({...Cm,side:Qt,forceSinglePass:!0,uniforms:{time:n},vertexShader:Qy+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function t2(n,e){const t=e2(e,`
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
    `),i=new At,r=[],s=[];for(const o of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=r.length/3;for(let u=0;u<=3;u++){const h=c+u;l&&u&&s.push(h-5,h-4,h-1,h-1,h-4,h),r.push(l*Math.PI/400,u/3,o)}}i.setAttribute("position",new ut(r,3)),i.setAttribute("polar",i.attributes.position),i.setIndex(s);const a=new Mt(i,t);return a.frustumCulled=!1,n.add(a),a}function n2(n,e){const t=new Uint8Array(262144);let i=295;for(let o=0;o<t.length;o++)t[o]=(i=Math.imul(i,1664525)+1013904223)>>>24;const r=new ao(t,256,256);r.wrapS=r.wrapT=cr,r.magFilter=r.minFilter=Un,r.needsUpdate=!0;const s=new bn({...Cm,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
    }`}),a=new ur(new Gi(1,1,1),s,16);return a.frustumCulled=!1,n.add(a),a}function th(n){const e={value:1};return n.traverse(t=>{const i=t.material;!i||!i.depthTest||(i.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const pi=Se.smoothstep,Cu=J(),Ui=J(),Sa=new Bt,Ld=new rt;function tf(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const Pu=new Map;function i2(n,e){const t=n*13+e;if(Pu.has(t))return Pu.get(t);const i=new cs(1,n),r=i.attributes.position,s=J(),a=tf(71+e),o=[];for(let u=0;u<12;u++)o.push([J().setFromSphericalCoords(1,Math.acos(2*a()-1),a()*6.283),.08+a()*.32]);const l=[];for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);const{x:h,y:m,z:f}=s;let _=1+.097*Math.sin(4*h+3*f+e)*Math.cos(2*m-1)+.067*Math.sin(6*m-5*f);_+=.028*Math.sin(12*h+4*f)*Math.cos(7*m+e)+.014*Math.cos(24*f+13*h);for(const[d,p]of o){const x=s.distanceTo(d)/p;x<1.28&&(_+=p*(.07*(1-pi(Math.abs(x-1),0,.29))-.24*(1-pi(x,.26,1))))}const S=Math.max(.26,.76+(_-1)*1.82+.08*Math.sin(22*m+10*f));l.push(S,S,S),r.setXYZ(u,...s.multiplyScalar(_))}i.setAttribute("color",new ut(l,3)),i.deleteAttribute("normal");const c=py(i,1e-4);return c.computeVertexNormals(),Pu.set(t,c),c}function Pm(n,e,t,i){const r=[],s=new Ft({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:i,bumpScale:t?.12:.18});for(const a of[3,10])for(let o=0;o<3;o++){const l=new ur(i2(a,o),s,a===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(Ir),n.add(l),r.push(l)}return{clear(){for(const a of r)a.count=0},draw(a,o,l,c,u,h,m){const f=r[a%3+(u>h*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const _=a*.75487766%1;Sa.position.set(o,l,c),Sa.quaternion.copy(m),Sa.scale.set(u*(.76+.36*_),u*(.55+.45*(a*.317%1)),u*.92),Sa.updateMatrix(),f.setMatrixAt(f.count,Sa.matrix),Ld.setHex(t?[13753314,9149356,16771788,12506079][a%4]:[11835261,9538438,7628385,13678237][a%4]),f.setColorAt(f.count++,Ld.multiplyScalar(.66+.38*_))},flush(){for(const a of r)(a.visible=a.count>0)&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}}}function Lm(n){return new Fn().setFromEuler(new Sn(n()*6,n()*6,n()*6))}function r2(n,e,t,i){const r=tf(129),s=new zt,a=[],o=[],l=[],c=Pm(s,590,!0,i);for(let h=0;h<41e3;h++){const m=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const _=J(f*Math.cos(m),f*Math.sin(m),(r()+r()-1)*.055);a.push(..._),o.push(.94,.87,.75),h<19200&&l.push({p:_,size:.0014+.013*r()**6,q:Lm(r)})}const u=t(s,a,o,2.7);return n.add(s),()=>{Ui.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(Cu.set(0,0,1),-.2).applyAxisAngle(Cu.set(1,0,0),1.24);const h=Math.hypot(Ui.x,Ui.y),m=Math.hypot(Ui.z,Math.max(0,1.18-h,h-2.3)),f=1-pi(m,.035,.45);if(s.visible=f>0,n.material.uniforms.strength.value=1-f*.98,!!s.visible){u.material.opacity=.84*f,s.rotation.z=yn.time*.006,Ui.applyAxisAngle(Cu.set(0,0,1),-s.rotation.z),c.clear();for(let _=0;_<l.length;_++){const{p:S,size:d,q:p}=l[_],x=S.distanceToSquared(Ui);if(x>.48||x>d*d*42e3)continue;const g=Math.sqrt(x),v=f*(1-pi(g,.36,.69))*pi(g/d,1.05,2.6);v>.01&&c.draw(_,S.x,S.y,S.z,d*v,g,p)}c.flush()}}}const nh=Jh(2.1),Dm=Jh(3.28);function s2(n){const e=Math.hypot(n.x,n.z);return Math.hypot(n.y,Math.max(0,nh-e,e-Dm))}function a2(n,e,t){const i=tf(837),r=[],s=[],a=new zt;n.add(a);for(let f=0;f<16200;f++){const _=6.283*i(),S=(nh+i()*(Dm-nh))/An;r.push(Math.cos(_)*S,(i()+i()-1)*.103,Math.sin(_)*S),s.push(.83,.68,.53)}const o=e(a,r,s,2.85),l=th(a),c=[];function u(f,_){const S=new zt,d=[],p=Pm(S,240,!1,t);for(let g=0;g<520;g++){const v=J(i()*2-1,i()*2-1,i()*2-1);d.push({p:v,q:Lm(i),r:.002+.039*i()**5})}n.add(S);const x=Math.min(1e3,1060/f);S.scale.setScalar(f*x),th(S).value=1/x,c[_]={group:S,field:p,seeds:d,radius:f}}const h=[18e5,9e4,4200,210,11],m=f=>f-2*Math.floor((f+1)*.5);return(f,_)=>{const S=ce.sun,d=S.d/An;if(a.visible=d<32,!a.visible){for(const g of c)g&&(g.group.visible=!1);return}const p=1260/Math.max(3,d);a.scale.setScalar(p),a.position.copy(S.delta).multiplyScalar(p/An),l.value=An/p;const x=s2(S.delta);o.material.opacity=(.14+.57*f+.66*(1-pi(x,13e4,19e5)))*(1-pi(d,17,32));for(let g=0;g<h.length;g++){const v=h[g],M=(1-pi(x,1e5+v*.09,32e4+v*.47))*(1-pi(_/v,.35,2.5))*(1-f);if(M<=0){c[g]&&(c[g].group.visible=!1);continue}c[g]||u(v,g);const{field:w,group:E,seeds:C}=c[g];E.visible=!0,Ui.copy(S.delta).divideScalar(v),w.clear();for(let y=0;y<C.length;y++){const{p:b,r:T,q:R}=C[y],D=m(Ui.x+b.x),O=m(Ui.y+b.y),L=m(Ui.z+b.z),N=D*D+O*O+L*L;if(N>1)continue;const j=Math.sqrt(N),k=(1-pi(j,.63,1))*pi(j/T,1.2,3.6),$=g===h.length-1?1:.48;k>.02&&w.draw(y,D,O,L,T*k*M*$,j,R)}w.flush()}}}function o2(n){const e=new Ih,t=new Mt(new dn(10,48,32),new bn({side:Yt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        float sun=dot(d,normalize(vec3(-.55,.75,.5)));
        vec3 c=vec3(.012,.018,.034);
        c+=vec3(.12,.3,.62)*smoothstep(-.05,-.75,d.y);
        c+=vec3(.42,.66,.95)*exp(-pow((d.y+.12)*11.,2.))*.7;
        c+=vec3(1.,.93,.8)*(14.*smoothstep(.985,.995,sun)+.5*pow(max(0.,sun),24.));
        gl_FragColor=vec4(c,1.);
      }`}));e.add(t);const i=new ic(n),r=i.fromScene(e,.02).texture;return i.dispose(),t.geometry.dispose(),t.material.dispose(),r}function Lu(n,e,t=.5){e&&n.traverse(i=>{i.material?.isMeshStandardMaterial&&(i.material.envMap=e,i.material.envMapIntensity=t)})}let Im=4;const l2=new Wh,Du=new Map,c2={"8k_earth_daymap.jpg":"earth_daymap","4k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},ih=new Map;function Dd(n){for(const e of n||[])ih.get(e)?.()}function ii(n){if(!Du.has(n)){const e=c2[n],t="./maps/"+n,i=e?new hn:l2.load(t);if(e){let r=!1,s=!1;const a=c=>{i.image&&i.dispose(),i.image=c,i.needsUpdate=!0},o=()=>{if(r=!0,!s)return;ih.delete(i);const c=new Image;c.fetchPriority="low",c.onload=()=>a(c),c.src=t};ih.set(i,o);const l=new Image;l.fetchPriority="high",l.onload=()=>{a(l),s=!0,r&&o()},l.onerror=()=>{s=!0,o()},l.src="./maps/preview/"+e+".webp"}i.colorSpace=Tn,i.wrapS=cr,i.anisotropy=Im,Du.set(n,i)}return Du.get(n)}const Fi=n=>ii("2k_"+n+".jpg"),ea=new dn(1,112,72),ta=new fn(2,2),Nn={transparent:!0,depthWrite:!1,blending:lr},to={value:0};function Ht(n,e,t){const i=new Mt(e,t);return n.add(i),i}const u2=`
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
}`;function Vi(n,e,t={}){return new bn({uniforms:{time:to,...n},vertexShader:u2,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const Um=en(256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,i])=>e.addColorStop(t,"rgba(255,255,255,"+i+")")),n.fillStyle=e,n.fillRect(0,0,256,256)});function Rr(n,e,t,i=1){const r=new Uh(new bc({...Nn,map:Um,color:e,opacity:i}));return r.scale.setScalar(t),n.add(r),r}function fo(n=837){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Hi(n,e,t,i){const r=new At;r.setAttribute("position",new ut(e,3)),r.setAttribute("color",new ut(t,3));const s=new Ya(r,new Js({...Nn,vertexColors:!0,map:Um,size:i,sizeAttenuation:!1}));return n.add(s),s}function rh(n,e,t,i,r,s){const a=Math.round(i*s.haze)*3;return Hi(n,e.slice(0,a),t.slice(0,a).map(o=>o/s.haze),r)}function h2(n){n.background=new rt(132368);const e=new zt;n.add(e);const t=Ht(e,ea,new Rt({map:Fi("stars_milky_way"),side:Yt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const i=fo(),r=[],s=[];for(let a=0;a<17500;a++){r.push(...J().setFromSphericalCoords(4250,Math.acos(2*i()-1),i()*6.283));let o=.15+Math.pow(i(),6)*1.8;s.push(o*(.55+i()*.55),o*.85,o*(.65+i()*.8))}Hi(e,r,s,3.25),Hi(e,r.slice(0,651),s.slice(0,651),7);for(const[a,o,l,c,u,h,m]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=Ht(e,ta,Vi({pic:{value:ii(a+".jpg")},opacity:{value:m}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Nn));f.position.set(o,l,c).setLength(3e3),f.lookAt(0,0,0),f.scale.set(u*3e3,h*3e3,1),f.renderOrder=-4}return e.renderOrder=-100,e.traverse(a=>{a.material&&(a.material.transparent=!1,a.material.depthTest=!1,a.material.depthWrite=!1)}),e}const Nm=`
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
`,f2={mars:[.4,.23,.13],venus:[.62,.5,.27],titan:[.85,.47,.12],uranus:[.16,.44,.5],neptune:[.1,.24,.68],pluto:[.05,.11,.22],saturn:[.27,.22,.13]},d2=["moon","mercury","callisto"],p2=["mars","ganymede","pluto","ceres","eris","makemake","haumea"],Id=.132;function m2(n){const e=[];for(const a of eo){const o=ce[a].orbit,l=Math.hypot(o.offset.x,o.offset.z)/An;for(let c=0;c<192;c++)for(const u of[c,c+1]){const h=u*Math.PI/96;e.push(l*Math.cos(h),o.offset.y/An,l*Math.sin(h))}}const t=new At;t.setAttribute("position",new ut(e,3));const i=new Tc(t,new gs({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));n.add(i);const r=new Mi(.991,1.01,128),s=new Mt(r,new Rt({side:Qt,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,n.add(s),s}function g2(n,e,t){const{id:i}=e,r=i==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let a;i==="tris"?a=Fi("mercury"):i==="jupiter"?a=ii("jupiter-opal.jpg"):r?a=ii(t.earth):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(i)?a=ii(i+".webp"):a=Fi({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[i]||i);const o=Vi({polarNight:{value:!1},nearby:{value:0},moon:{value:d2.includes(i)},rocky:{value:p2.includes(i)},ice:{value:i==="uranus"||i==="neptune"},air:{value:J(...f2[i]||[0,0,0])},rings:{value:i==="saturn"?ii("2k_saturn_ring_alpha.png"):null},tris:{value:i==="tris"},io:{value:i==="io"},europa:{value:i==="europa"},sunA:{value:J(1,0,0)},sunB:{value:J(-1,0,0)},sunC:{value:J(0,1,0)},day:{value:a},night:{value:r?Fi("earth_nightmap"):null},clouds:{value:r?ii(t.clouds):null},tint:{value:new rt(s[i]||16777215)},earth:{value:r},saturn:{value:i==="saturn"},jupiter:{value:i==="jupiter"}},`
    ${Nm}
    uniform bool moon,rocky,ice,tris,io,europa; uniform vec3 air; uniform sampler2D rings; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${$y}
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
    }`);o.transparent=!1,o.depthTest=!0,o.depthWrite=!0,o.blending=Oi,n.userData.maps=[a,o.uniforms.night.value,o.uniforms.clouds.value].filter(Boolean);const l=Ht(n,ea,o);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[i]??.75,i==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),i==="haumea"&&l.scale.set(1.38,.65,.84),r&&(l.rotation.x=1.03,Ht(n,ea,Vi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Nn,side:Yt})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(i)){const S=i==="saturn",d=S?1.18:1.72,p=S?2.3:1.86,x=new Mi(d,p,240,1),g=x.attributes.position;for(let M=0;M<g.count;M++)x.attributes.uv.setXY(M,(Math.hypot(g.getX(M),g.getY(M))-d)/(p-d),.5);const v=Ht(n,x,Vi({rings:{value:ii("2k_saturn_ring_alpha.png")},strength:{value:S?1:.42}},`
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
      }`,{transparent:!0,side:Qt,depthWrite:!1}));v.rotation.x=-1.24,S&&(c=r2(v,e,Hi,Fi("moon"))),n.rotation.z=i==="uranus"?1.33:.2}const u=i==="tris"?b2(n):null,h=r?t2(l,to):null,m=i==="jupiter"?.022:r?.014:i==="moon"?.003:.011;let f=l.rotation.x,_=l.rotation.y;n.userData.tick=()=>{if(o.uniforms.nearby.value=1-Se.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=_+yn.time*m,l.rotation.x=f,h&&(h.visible=e.d/e.r<7,o.uniforms.polarNight.value=n.userData.focus?.[1]>.8),n.userData.focus){const[S,d]=n.userData.focus;if(l.rotation.set(Math.atan(Math.tan((d-.5)*Math.PI)*l.scale.y),(.25-S)*Math.PI*2,0),n.userData.approachFrom){const{rotation:p,path:x}=n.userData.approachFrom;x.p>=.43?n.userData.approachFrom=null:l.quaternion.slerp(p,1-Se.smootherstep(x.p,0,.43))}!n.userData.approachFrom&&(i==="mars"||i==="jupiter"||!n.userData.holdFocus)&&(f=l.rotation.x,_=l.rotation.y-yn.time*m,n.userData.holdFocus||(n.userData.focus=null))}i==="tris"&&(o.uniforms.sunA.value.subVectors(ce.alpha.p,e.p),o.uniforms.sunB.value.subVectors(ce.beta.p,e.p),o.uniforms.sunC.value.subVectors(ce.proxima.p,e.p)),c?.(),u?.(to.value)}}let Ai;function v2(){if(Ai)return Ai;const n=fo(412),e=Float32Array.from({length:2048},()=>.09+.82*n()),t=new Uint8Array(256*256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let s=5,a=5;for(let o=(i>>3)-1;o<=(i>>3)+1;o++)for(let l=(r>>3)-1;l<=(r>>3)+1;l++){const c=((o&31)*32+(l&31))*2,u=(l+e[c]-r/8)**2+(o+e[c+1]-i/8)**2;a=Math.min(a,Math.max(s,u)),s=Math.min(s,u)}t[i*256+r]=255*Math.min(1,(Math.sqrt(a)-Math.sqrt(s))*2.8)}return Ai=new ao(t,256,256,so),Ai.generateMipmaps=!0,Ai.wrapS=Ai.wrapT=cr,Ai.minFilter=ir,Ai.magFilter=Un,Ai.needsUpdate=!0,Ai}function x2(n,e,t){const i=e.id==="sun",r={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;Rr(n,r,6.8,1);const s=Rr(n,16768940,19,.59),a=i?ii("sun-detail.jpg"):Fi("sun");i&&(a.anisotropy=1,a.wrapT=Va,n.userData.maps=[a]);const o=Array.from({length:11},()=>new jt),l=Ht(n,ea,Vi({spots:{value:o},cells:{value:i?v2():null},closeUp:{value:0},pic:{value:a},tint:{value:new rt(r)},solar:{value:i}},`
    uniform sampler2D pic;
    ${Nm}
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
    }`));if(!i){const h=Ht(n,ta,Vi({tint:{value:new rt(r)}},`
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
      }`,Nn));n.userData.tick=m=>{l.rotation.y=m*.024;const f=n.position.length()/Math.max(1e-6,n.scale.x);s.visible=e.d>38*e.r,h.visible=f<48,h.visible&&(h.lookAt(0,0,0),h.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(f*f)))))};return}const c=Ht(n,ta,Vi({pic:{value:Fi("sun")}},`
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
    }`,Nn)),u=n2(n,to);n.userData.tick=h=>{for(let _=0;_<o.length;_++){const S=h*(.041+.025*(.37*_%1))+_*.287,d=Math.floor(S),p=_*5+d;o[_].set(_?(.15+_*.141+d*.381)%1:.25+.003*Math.sin(p),_?.49+.131*Math.sin(p):.503+.001*Math.cos(p),p,S-d)}const m=n.position.length()/n.scale.x,f=m<19;s.visible=!f,l.material.uniforms.closeUp.value=1-Se.smoothstep(m,1.05,1.7),l.rotation.y=.14*Math.sin(yn.time*.026)+yn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(m*m)))),u.material.uniforms.samples.value=t.loops[m<1.65?0:1],u.visible=f,u.rotation.y=l.rotation.y}}function _2(n){const e={value:1},t=Ht(n,ea,Vi({paths:{value:Jy()},noise:{value:Fi("sun")},sky:{value:Fi("stars_milky_way")},origin:{value:n.position},unit:e},Ky,{transparent:!0,side:Yt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,n.userData.tick=()=>{e.value=n.scale.x;const i=Math.min(12.1*e.value,3200);t.scale.setScalar(i/e.value),t.position.copy(n.position).multiplyScalar((i/(12.1*e.value)-1)/e.value)}}function y2(n){const e=new zt,t=J(),i={value:0},r=fo(97241),s=new Bt;n.add(e);function a(){for(const[o,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:ii(o+".jpg")},eye:{value:t},fade:i,tilt:{value:o==="m31"}},u=new bn({...Nn,side:Yt,uniforms:c,vertexShader:`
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
        }`}),h=new ur(ta,u,128);h.frustumCulled=!1;for(let m=0;m<h.count;m++){const f=m<25?320:m<65?880:2400,_=(m<25?.055:m<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(_,_*l*(.38+.62*r()),f),s.updateMatrix(),h.setMatrixAt(m,s.matrix),h.setColorAt(m,new rt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(h)}}return o=>{const l=ce.sun,c=Math.log1p(l.d/2e9),u=Se.smoothstep(c,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||a(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),i.value=u*(.59+.14*o))}}function Fm(n,e,t,i){const r=Math.min(1350,e.length/3),s=new sm().copy(ta);s.instanceCount=r;const a=(l,c,u)=>s.setAttribute(l,new Ql(new Float32Array(c),u));a("center",e.slice(0,r*3),3),a("tint",t.slice(0,r*3),3),a("radius",Array.from({length:r},()=>24e-5+.001*i()**6),1);const o=Ht(n,s,new bn({...Nn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return o.frustumCulled=!1,o}function M2(n,e,t,i,r){const s=e.id==="m31",a=new zt;a.rotation.copy(oc[e.id]),n.add(a);const o=Ht(a,new dn(1.38,36,22),new bn({transparent:!0,depthWrite:!1,side:Yt,defines:{STEPS:r.galaxySteps},uniforms:{survey:{value:t},blue:{value:s}},vertexShader:`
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
      }`,blending:dh,blendSrc:ph,blendDst:ka}));o.renderOrder=-2;const l=[],c=[],u=new rt;for(let _=0;_<56e3;_++){const S=i()<(s?.13:.39),d=i()*Math.PI*2,p=i()+i()+i()-1.5,x=S?i()**1.6*(s?.29:.54):s?(i()<.63?.59:.85)+p*.118-.035*Math.sin(2*d+p+7.7):.24+i()*.73,g=(i()+i()+i()-1.5)*(S?.045+.69*x:s?.048:.027);l.push(Math.cos(d)*x,Math.sin(d)*x,g),u.setHex(S||!s?i()<.35?16764050:16774122:i()<.13?16169983:i()<.46?11919103:4750846),c.push(...u.multiplyScalar(.14+.85*i()**4))}const h=Hi(a,l,c,3.1),m=rh(a,l,c,11250,16,r),f=Fm(a,l,c,i);n.userData.tick=()=>{const _=n.position.length()/n.scale.x,S=1-Se.smoothstep(_,.56,2.9),d=Se.smoothstep(1/_,.035,.36);h.material.opacity=(s?.43:.17)*d+.98*S,m.material.opacity=(s?.11:.028)*d+.125*S,m.material.size=15+36*S,f.visible=S>.01,f.material.uniforms.gain.value=S}}function S2(n,e,t){const i=fo(369),r=[],s=[];if(e.id==="milky"){for(let _=0;_<54e3;_++){const S=i()**.84,d=_%4*Math.PI/2+(S-.52)*5.6+(i()+i()-1)*(.57+.22/S)+.085*Math.sin(48*S+_%4),p=(i()+i()-1)*(.046+.2*Math.exp(-12*S));r.push(S*Math.cos(d),S*Math.sin(d),p);const x=new rt(S<.21?16768933:i()<.09?16742297:i()<.33?13626111:7970810);s.push(...x.multiplyScalar(.35+i()*.8))}Hi(n,r,s,3.3),rh(n,r,s,21e3,17,t).material.opacity=.085,Rr(n,16766626,.79,1.45),Rr(n,16772520,.24,1.3);const u=Rr(n,16757061,.092,2);u.position.x=.52;const h=Ht(n,new un(.026,.0024,6,36),new Rt({color:16760131}));h.position.x=.52;const m=en(512,88,_=>{_.fillStyle="#ffdc88",_.font="bold 54px system-ui",_.textAlign="center",_.fillText(ze("太阳 · 猎户臂"),256,64,478)}),f=new Uh(new bc({map:m,transparent:!0,depthWrite:!1}));n.add(f),f.scale.set(.42,.073,1),f.position.set(.52,.111,.05),n.rotation.x=-.79,n.userData.tick=()=>{const _=ce.sun.d/Vt,S=Math.max(n.userData.approach||0,Se.smoothstep(Math.log10(1+_),1.1,4.63));u.visible=h.visible=S>.34,f.visible=S>.52&&!n.userData.quiet;for(const d of n.children)d.isPoints&&(d.material.opacity=(d.material.size>5?.19:1.7)*S);for(const d of n.children)d.isSprite&&d!==f&&d!==u&&(d.visible=S>.12)};return}const a=ii(e.id+".jpg");if(oc[e.id])return M2(n,e,a,i,t);const o=Ht(n,ta,Vi({mixPhoto:{value:1},pic:{value:a}},`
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
    }`,{...Nn,side:Qt})),l={heic0506a:.694,heic0602a:.782}[e.id];o.scale.set(1.32,1.32*l,1);const c=()=>{const u=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});u.canvas.width=u.canvas.height=256,u.drawImage(a.image,0,0,256,256);const h=u.getImageData(0,0,256,256).data;for(let d=0;d<196e3;d++){const p=i(),x=i(),g=4*((p*256|0)+(x*256|0)*256),v=Math.hypot(p-.5,x-.5);v>.47||i()<Math.max(0,(v-.3)*5.9)||h[g+1]<i()*265+15||(r.push((p-.5)*2.64,(.5-x)*2.64*l,(i()+i()-1)*.14),s.push(h[g]/255,h[g+1]/255,h[g+2]/220))}const m=Hi(n,r,s,3.2),f=rh(n,r,s,18e3,20,t),_=Hi(n,r.slice(0,4200),s.slice(0,4200),7),S=Fm(n,r,s,i);n.userData.tick=()=>{const d=1-Se.smoothstep(n.position.length()/n.scale.x,.82,2.21);o.material.uniforms.mixPhoto.value=1-d,o.visible=d<1,m.material.opacity=.68+d*1.7,f.material.opacity=.045+.23*d,f.material.size=18+65*d,_.material.opacity=d*1.65,S.visible=d>.01,S.material.uniforms.gain.value=d}};a.image?c():a.onUpdate=()=>{a.onUpdate=null,c()}}function b2(n){const e={value:0},t={value:0},i=Ht(n,ea,Vi({amount:e,exterior:t},`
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
    }`,{...Nn,side:Qt}));return i.material.forceSinglePass=!0,i.scale.setScalar(1.083),r=>{const s=ce.tri.obj?.userData.start;i.visible=s!=null&&r>s+.85,t.value=Se.smoothstep(ce.tris.d/ce.tris.r,1.1,1.7),i.visible&&(e.value=Math.min(1,(r-s-.85)/5.8))}}function w2(n){const e=fo(417),t=new Gi(.18,1,.18),i=new ur(t,new Ft({color:1055272,metalness:.72,roughness:.32}),220),r=new Bt,s=[],a=[];for(let T=0;T<220;T++){const R=T/220*Math.PI*2+(e()-.5)*.08,D=2.35+e()**1.3*3.4,O=Math.cos(R)*D,L=Math.sin(R)*D,N=Math.sin(R*5+1.2)*.5+.5,j=.32+e()**2.1*(.85+N*1.35),k=.45+e()*.9;if(r.position.set(O,j*.5-.62,L),r.rotation.set(0,-R,0),r.scale.set(k,j,k*.72),r.updateMatrix(),i.setMatrixAt(T,r.matrix),e()<.55){const $=j-.62;s.push(O,$+.02,L),a.push(e()<.28?1:.45,e()<.28?.72:.88,e()<.28?.38:1)}}n.add(i),Hi(n,s,a,3.6),Rr(n,1917560,3.6,.24).position.set(0,-.15,-1.6);const l=new Ft({color:923684,metalness:.78,roughness:.22}),c=new Ft({color:2834002,metalness:.7,roughness:.28}),u=new Rt({color:7923967}),h=new Rt({color:16763512}),m=new Rt({...Nn,color:14218495,opacity:.32}),f=Ht(n,new an(1.62,1.88,.14,64),l);f.position.y=-.54;const _=Ht(n,new an(1.18,1.28,.06,64),c);_.position.y=-.45;for(const T of[-Math.PI*.5,Math.PI*.15,Math.PI*.85]){const R=Ht(n,new un(1.38,.026,8,36,Math.PI*.36),c);R.rotation.set(0,-T,.18),R.position.set(Math.cos(T)*.72,-.46,Math.sin(T)*.72);const D=Ht(n,new un(1.35,.006,6,36,Math.PI*.34),u);D.rotation.copy(R.rotation),D.position.copy(R.position)}for(let T=0;T<7;T++){const R=Ht(n,new un(.28+.185*T,.0028,6,96),T%3===0?h:u);R.rotation.x=Math.PI/2,R.position.y=-.418}const S=[];for(let T=0;T<3;T++){const R=wy([8189439,16763764,11838719][T],T);R.position.set((T-1)*.84,-.46,T===1?-.74:.32),R.scale.setScalar(T===1?1.92:1.74),n.add(R),S.push(R)}const d=Ht(n,new an(.24,.38,.22,24),l);d.position.y=-.34;const p=Ht(n,new un(.245,.012,8,48),h);p.rotation.x=Math.PI/2,p.position.y=-.23;const x=Ht(n,new an(.016,.095,.72,32,1,!0),m);x.position.y=.08;const g=new zt;n.add(g),g.position.set(0,.26,.22);const v=[];for(let T=0;T<4;T++){const R=Ht(g,new un(.16+T*.036,.0032,6,72),T%2?u:h);R.rotation.set(T*1.12,.7+T*.62,0),Ht(R,new dn(.012,10,8),h).position.x=.16+T*.036,v.push(R)}const M=Ht(n,new cs(.065,2),new Rt({color:15924223}));M.position.copy(g.position),Rr(M,10217727,.75,1.35);const w=Ht(M,new cs(.112,1),new Rt({...Nn,color:16764794,wireframe:!0})),E=[],C=[];for(let T=0;T<72;T++){const R=T*2.4;for(let D=0;D<32;D++)for(const O of[D,D+1]){const L=O/32,N=.012+L*L*(1.25+Math.sin(R*2)*.55);E.push(N*Math.cos(R+L*1.6),L*5.2,N*Math.sin(R+L*1.6)),C.push(.65+.35*L,.88,1)}}const y=new At;y.setAttribute("position",new ut(E,3)),y.setAttribute("color",new ut(C,3));const b=new Tc(y,new gs({...Nn,vertexColors:!0}));n.add(b),b.position.set(0,.26,.22),n.userData.tick=T=>{const R=T-(n.userData.start??1/0),D=Se.smoothstep(R,0,2.2);S.forEach((L,N)=>{L.rotation.y=(1-N)*.68+.015*Math.sin(T*.38+N),L.userData.animate(T,D)});const O=1+D*3.2;v.forEach((L,N)=>{L.rotation.x+=.008*(N+1)*O,L.rotation.y+=.01*(N%2?1:-1)*O}),g.scale.setScalar(1+Math.sin(D*Math.PI)*.85-D*.82),M.rotation.y=T*.7,w.rotation.set(T*1.2,T*.8,0),M.position.y=.26+2.6*D*D,M.scale.setScalar(1-D*.975),x.material.opacity=.22+.48*Math.sin(D*Math.PI),b.visible=D>0,b.scale.setScalar(.02+.98*D),b.rotation.y=T*.55,b.material.opacity=(.18+.72*Math.sin(D*Math.PI))*D}}function E2(n){const e=["alpha","beta","proxima"].map((i,r)=>{const s=ce[i].trail.points.length+1,a=new At,o=new rt([16768141,16750675,16731447][r]),l=new Mn(new Float32Array(3*s),3).setUsage(Ir),c=[];for(let h=0;h<s;h++)c.push(...o.clone().multiplyScalar((1-h/s)**1.5));a.setAttribute("color",new ut(c,3)),a.setAttribute("position",l);const u=new Ec(a,new gs({...Nn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,n.add(u),{star:ce[i],line:u,vertices:l}}),t=J();return()=>{const i=ce.tris.d<2e6;for(const{star:r,line:s,vertices:a}of e){if(s.visible=i,!i)continue;const{points:o,next:l,count:c}=r.trail;for(let u=0;u<=c;u++)t.copy(r.delta),u&&t.sub(r.p).add(o[(l-u+o.length)%o.length]),t.setLength(1250+14*Math.log1p(t.length())),a.setXYZ(u,t.x,t.y,t.z);a.needsUpdate=!0,s.geometry.setDrawRange(0,c+1)}}}function T2(n,e,t,i=n){Im=t.anisotropy;const r=h2(n),s=y2(n),a=E2(n),o=new nc(16773852,3.45);o.position.set(-4,6,4);const l=new nc(8960767,2);l.position.set(3,-4,-1),n.add(new qh(13492223,6257579,1.17),o,l,e);const c=My(),u=J();i.add(c);const h=_y();Lu(h,t.environment,.3);const m=J(),f=new Fn;let _=0;e.add(h),h.scale.setScalar(.39);const S=[-1,1].map(X=>{const V=Rr(h,4574975,.5,1);return V.position.set(X*.3,-.34,.26),V}),d=new At,p=new Float32Array(1080);d.setAttribute("position",new Mn(p,3).setUsage(Ir));const x=new Tc(d,new gs({...Nn,color:10079999,opacity:.4}));x.frustumCulled=!1,n.add(x);const g=J(0,0,-1),v=new zt;n.add(v);const M=m2(v),w=M.clone();M.geometry=new Mi(.954,1.046,128),n.add(w);let E=0,C=0,y=null;const b=J(),T=J(),R=a2(n,Hi,Fi("moon"));function D(X){const V=new zt;if(X.id==="station"){const ee=xy(),z=by();Lu(ee,t.environment),ee.quaternion.copy(Qs),z.quaternion.setFromRotationMatrix(new Dt().lookAt(J(0,0,1).applyQuaternion(Qs),J(),J(0,1,0))),V.add(ee,z),V.userData.tick=re=>{z.visible=X.d<.11,ee.userData.tick(re),z.visible&&z.userData.tick(re)}}else if(X.id==="voyager"){const ee=yy(ii("record.jpg"));Lu(ee,t.environment),V.add(ee),V.userData.tick=z=>ee.userData.tick?.(z),V.userData.ping=z=>{ee.userData.pingAt=z}}else X.id==="tri"?w2(V):X.id==="hole"?_2(V):X.id==="horizon"?V.name="Observable horizon":X.id==="belt"?V.name="Main belt waypoint":X.section===4?S2(V,X,t):X.kind==="恒星"?x2(V,X,t):g2(V,X,t);X.section<3&&(V.userData.kmPerUnit=th(V)),X.obj=V,n.add(V)}const O=new Map;let L=!1;function N(X,V){let{d:ee,r:z,id:re}=X;const Y=E>0&&(eo.includes(re)||re==="moon"||re==="sun"),Q=y?.presentation&&y.target===ce.tris&&(re==="alpha"||re==="beta"||re==="proxima"),ge=Q||y?.target===X||!(E>.02&&!Y&&X.section<3)&&!(re==="milky"&&ce.sun.d<Vt*12)&&(Y||(z/ee>.0012||X.kind==="恒星"&&z/ee>14e-5)&&!(re==="milky"&&ee<z*.06));if(X.section===4&&re!=="hole"&&z/ee<.074&&y?.target!==X||!ge){X.obj&&(X.obj.visible=!1);return}X.obj||D(X);const ve=X.obj;if(ve.visible=!0,z/ee>.06&&Dd(ve.userData.maps),ve.userData.maps)for(const Ge of ve.userData.maps)O.set(Ge,V);const be=Math.min(1e3,(1250+14*Math.log1p(ee))/Math.max(ee,z));ve.position.copy(X.delta).multiplyScalar(be);const Qe=X.section<3?el(X):1;if(ve.scale.setScalar(be*(re==="station"||re==="voyager"?.001:z*Qe)),re==="moon"&&ve.scale.multiplyScalar(1+.7*C),Y){const Ge={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[re];ve.scale.lerp(b.setScalar(Ge*v.scale.x),E),re==="moon"?(T.subVectors(X.p,ce.earth.p),T.y=0,T.setLength(Id*v.scale.x).addScaledVector(M.position,v.scale.x).add(v.position)):T.copy(X.delta).multiplyScalar(v.scale.x/An),ve.position.lerp(T,E)}if(Q){const Ge=Se.smoothstep(y.p,.14,1),U=T.subVectors(X.p,ce.tris.p);U.sub(y.end);const et=1250+14*Math.log1p(U.length());ve.position.copy(U).setLength(et),ve.scale.setScalar(et*z*Ge/U.length()),ve.visible=Ge>0}else if(y?.target===X&&y.presentation){const{direction:Ge,start:U,end:et}=y.presentation,Ne=Se.smoothstep(y.p,0,1),Ve=Se.lerp(U,et,Ne*(.26+.74*Ne)),Me=Math.min(ee,Math.max(z,z/Ve)),tt=Math.min(1e3*Me,1250+14*Math.log1p(Me));ve.position.copy(Ge).multiplyScalar(tt),ve.scale.setScalar(tt*Ve*(re==="station"||re==="voyager"?.001/z:1))}else if(y?.target===X&&y.disc){const Ge=y.disc,U=Se.smoothstep(y.p,0,1),et=Math.log(Ge.initial/ee)/Ge.logDistance,Ne=Number.isFinite(et)&&Math.abs(Ge.logDistance)>.2?Se.clamp(et,0,1):U;Ge.last=Math.max(Ge.last,.72*Ne+.28*U),ve.scale.setScalar(ve.position.length()*Ge.start*Math.exp(Ge.logAngle*Ge.last))}if(y?.target===X&&y.sight&&!y.presentation&&!E){const Ge=ve.position.length();ve.position.copy(y.sight).multiplyScalar(Ge)}Q&&!ve.visible||(ve.userData.kmPerUnit&&(ve.userData.kmPerUnit.value=ee/Math.max(1e-9,ve.position.length()),X.angularRadius=ve.scale.x*(re==="station"?z*1e3:1)/ve.position.length()),ve.userData.approach=y?.target===X&&y.presentation?Se.smoothstep(y.p,.08,.46):0,ve.userData.quiet=L,ve.userData.tick?.(V))}let j=0,k;function $(X,V,ee){if(ee){if(ee.diagram=E,ee.moonBoost=C,!ee.dock&&V!=="system"&&X.id!=="belt"&&X.id!=="horizon"&&X.d>ee.end.length()*5){const z=Y=>J().subVectors(Y.p,X.p).sub(ee.end).length(),re=X.r*el(X,z)/ee.end.length();ee.presentation={direction:ee.sight||ee.end.clone().normalize().negate(),start:Math.min(re,X.r/X.d),end:re}}if(X.section<3&&(eo.includes(X.id)||X.id==="moon"||X.id==="sun")&&V!=="system"){const z=Q=>J().subVectors(Q.p,X.p).sub(ee.end).length(),re=X.obj?.visible&&X.angularRadius||el(X)*X.r/X.d,Y=el(X,z)*X.r/ee.end.length();ee.disc={initial:X.d,start:re,logAngle:Math.log(Y/re),logDistance:Math.log(X.d/ee.end.length()),last:0}}}if(k&&(k.userData.focus=null),X.obj||D(X),k=X.obj,X.id==="moon"||X.id==="earth"){const z=ee&&(ee.landing||!V&&!ee.guided);k.userData.approachFrom=z?{rotation:X.obj.children[0].quaternion.clone(),path:ee}:null}k.userData.holdFocus=ee?.guided||!!V,k.userData.focus=lc[V]??{jupiter:lc.storm,mars:[.284,.45]}[X.id]??(!V&&!ee?.guided?{moon:[.5,.54],earth:[.89,.73]}[X.id]:null),Dd(X.obj.userData.maps)}function ae(X,V,ee,z,re){c.visible=!e.userData.hideBody&&!X.menu&&(X.active||!e.userData.suit),c.visible&&c.userData.pose(X.active?X.head:e.position,X.active?X.look:e.getWorldDirection(u),X.active?V:null,ee,X.active?X.suitRotation:null,z,re)}return{draw:N,prepare:$,pose:ae,update(X,V,ee,z,re,Y,Q,ge=0,ve=null){y=ve,L=V.active&&V.source==="controller";const be=ve?m.set(0,0,-1).applyQuaternion(V.active?V.suitRotation:e.quaternion):Q;if(ae(V,ee,re,z,be),x.visible=Y>.012,x.visible){j=(j+z*(.14+Y*1.46))%1,x.quaternion.setFromUnitVectors(g,ve?.sight||Q),x.material.opacity=Y*(V.active?.37:.68);for(let ue=0;ue<180;ue++){const Je=ue*2.4,pt=(ue*.61803+j)%1,bt=1.4+ue*.3781%1*4.5;for(let I=0;I<2;I++){const A=ue*6+I*3;p[A]=Math.cos(Je)*bt,p[A+1]=Math.sin(Je)*bt,p[A+2]=pt*19-15+I*(.04+Y*1.85)}}d.attributes.position.needsUpdate=!0}for(const[ue,Je]of O)X-Je>t.keep&&(ue.dispose(),O.delete(ue));to.value=X;const Qe=ce.sun.d/An;a(),s(Y),r.visible=!0;const Ge=ce.sun.d>Vt*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Se.smoothstep(ce.sun.d/Vt,1e3,38e3)),r.userData.far!==Ge){r.userData.far=Ge,r.children[0].visible=!Ge;for(const ue of r.children.slice(1))ue.isPoints?ue.material.opacity=Ge?.32:1:ue.visible=!Ge}let et=Se.smoothstep(Math.abs(ce.sun.delta.y)/An,.65,3.4)*(1-Se.smoothstep(Qe,16,38));if(et>0)for(const ue of $t)(ue.section===2||ue.section===1)&&(et*=Se.smoothstep(ue.d/ue.r,12,85));const Ne=ce.earth,Ve=ce.moon.orbit.offset,Me=Se.smoothstep(Ne.d,52e3,82e3)*(1-Se.smoothstep(Ne.d,25e4,42e4))*Se.smoothstep(Math.abs(Ne.delta.y),34e3,76e3);if(y){const ue=Se.smootherstep(y.p,0,1);E=y.diagram*(1-ue)+(y.detail==="system"?ue:0),C=y.moonBoost*(1-ue)+(y.detail==="earthMoon"?ue:0)}else E=z>0?Se.damp(E,et,4.5,z):et,C=z>0?Se.damp(C,Me,4.5,z):Me;if(w.visible=C>.01,w.visible){const ue=(1250+14*Math.log1p(Ne.d))/Ne.d;w.position.copy(Ne.delta),w.position.y+=Ve.y,w.position.multiplyScalar(ue),w.scale.setScalar(Math.hypot(Ve.x,Ve.z)*ue)}R(E,ge),v.visible=E>.01,v.visible&&(v.scale.setScalar(1260/Math.max(Qe,3)),M.position.subVectors(ce.earth.p,ce.sun.p).divideScalar(An),M.position.y+=ce.moon.orbit.offset.y/An,M.scale.setScalar(Id),v.position.copy(ce.sun.delta).multiplyScalar(v.scale.x/An));const tt=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(X*1.4),-3.6),h.scale.setScalar(.39*tt*(y?.landing?1-Se.smoothstep(y.p,.28,.56):1)),h.visible=!V.active&&e.userData.suit&&!e.userData.cabin&&!y?.landing?.transfer,h.visible){_=Se.damp(_,re,6,z),m.copy(be).applyQuaternion(f.copy(e.quaternion).invert());const ue=re*m.x;h.rotation.x=Se.damp(h.rotation.x,-.35-_*.46+re*m.y*.49,6,z),h.rotation.y=Se.damp(h.rotation.y,.6-.9*ue,6,z),h.rotation.z=Se.damp(h.rotation.z,-.32-.38*ue+.045*Math.sin(X*.97),6,z),S.forEach(Je=>{Je.scale.set(.38,.52+_*.82,1),Je.material.opacity=.72+_*.95})}}}}const Ud={earth:"preview/earth_daymap.webp",moon:"preview/moon.webp",jupiter:"preview/jupiter.webp",sun:"preview/sun.webp",mercury:"2k_mercury.jpg",venus:"2k_venus_atmosphere.jpg",mars:"2k_mars.jpg",saturn:"2k_saturn.jpg",uranus:"2k_uranus.jpg",neptune:"2k_neptune.jpg",io:"io.webp",europa:"europa.webp",ganymede:"ganymede.webp",callisto:"callisto.webp",titan:"titan.webp",ceres:"ceres.webp",pluto:"pluto.webp"},Qi=192,Iu=new Map;function A2(n,e){const r=document.createElement("canvas");r.width=256,r.height=128;const s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,256,128);const a=s.getImageData(0,0,256,128).data,o=document.createElement("canvas");o.width=o.height=Qi;const l=o.getContext("2d"),c=l.createImageData(Qi,Qi),u=Qi/2-1;for(let h=0;h<Qi;h++)for(let m=0;m<Qi;m++){const f=(m+.5-Qi/2)/u,_=(Qi/2-h-.5)/u,S=f*f+_*_;if(S>1.02)continue;const d=Math.sqrt(Math.max(0,1-S)),p=Math.floor((.5+Math.atan2(f,d)/(2*Math.PI))*256)%256,x=Math.min(127,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,_)))/Math.PI)*128)),g=e?.12+1.1*Math.max(0,-.55*f+.5*_+.67*d):.55+.5*d,v=(x*256+p)*4,M=(h*Qi+m)*4;for(let w=0;w<3;w++)c.data[M+w]=a[v+w]*g;c.data[M+3]=255*Math.min(1,Math.max(0,(1.02-S)/.04))}return l.putImageData(c,0,0),o}function zm(n,e){if(!Ud[n])return null;const t=Iu.get(n);if(t)return t.canvas?e?.(t.canvas):e&&t.waiting.push(e),t.canvas;const i={canvas:null,waiting:e?[e]:[]};Iu.set(n,i);const r=new Image;return r.onload=()=>{i.canvas=A2(r,n!=="sun");for(const s of i.waiting)s(i.canvas);i.waiting=[]},r.onerror=()=>Iu.delete(n),r.src="./maps/"+Ud[n],null}const R2=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((n,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>n+"-"+t));function C2(){const n=new zt,e=new dn(1,10,8),t=new Ft({roughness:.68}),i=[0,1].map(()=>{const f=new ur(e,t,32);return f.frustumCulled=!1,f.userData.wrist=new F,f.userData.toward=new F,f.instanceMatrix.setUsage(Ir),n.add(f),f}),r=new rt,s=new Bt,a=new F(0,1,0),o=new F,l=o.clone(),c=o.clone(),u=o.clone(),h=o.clone();function m(f,_,S,d,p){for(const g of i)g.visible=!1;for(const g of d||S){let E=function(C,y,b,T){s.scale.set(y,b,T),s.updateMatrix(),M.setMatrixAt(w,s.matrix),M.setColorAt(w++,r.setHex(C))};var x=E;const v=d?g.s:g;if(!d&&!v.hand)continue;const M=i[v.handedness==="left"?0:1];let w=0;if(v.hand){const C=T=>{const R=v.hand.get(T);return R&&f.getJointPose(R,_)?.transform.position},y=C("wrist"),b=C("middle-finger-phalanx-proximal");if(!y||!b)continue;u.copy(y),h.subVectors(b,u).normalize();for(const T of R2){o.copy(u);for(let R=0;R<T.length;R++){const D=C(T[R]);if(!D)break;l.copy(D);const O=R<2?.019:.0115;s.position.lerpVectors(o,l,.5),s.quaternion.setFromUnitVectors(a,c.subVectors(l,o).normalize()),E(R===T.length-1?6385798:14936559,O,o.distanceTo(l)*.5+.009,O),o.copy(l)}}}else{const C=v.gripSpace&&f.getPose(v.gripSpace,_)?.transform;if(!C)continue;s.position.copy(C.position),s.quaternion.copy(C.orientation),E(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(s.quaternion),u.copy(s.position).addScaledVector(h,-.066);const y=v.handedness==="left"?-1:1;for(let b=0;b<4;b++)s.position.set(.009*y,.045-b*.027,-.039+.004*b).applyQuaternion(s.quaternion).add(C.position),E(15134453,.041,.014,.025);s.position.set(-.036*y,.034,-.011).applyQuaternion(s.quaternion).add(C.position),E(13029853,.023,.032,.044)}p&&u.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(a,h),s.position.copy(u).addScaledVector(h,.019),E(15265268,.047,.048,.047),s.position.copy(u),E(6583948,.052,.021,.052),M.userData.wrist.copy(u),M.userData.toward.copy(h),M.count=w,M.visible=!0,M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}}return{group:n,draw:m}}const tl=new F,ks=new F,Uu=new Fn;function sh(n,e,t,i=0){if(Uu.copy(n.quaternion).invert(),ks.subVectors(e,n.position).applyQuaternion(Uu),tl.copy(t).applyQuaternion(Uu),tl.z>=-.001||ks.z<=0)return 1/0;const r=-ks.z/tl.z;return ks.addScaledVector(tl,r),Math.abs(ks.x)<=n.scale.x/2+i&&Math.abs(ks.y)<=n.scale.y/2+i?r:1/0}function P2(n,e,t){const i=Object.entries(lc).map(([v,[M,w]])=>{const E=(w-.5)*Math.PI,C=M*2*Math.PI,y=J(-Math.cos(C)*Math.cos(E),Math.sin(E),Math.sin(C)*Math.cos(E));return{key:v,body:xi[v][1],title:ze(xi[v][0]),normal:y}});i.push({key:"cabin",body:"station",title:ze(xi.cabin[0]),local:J(0,0,9.02)},{key:"record",body:"voyager",title:ze("近看唱片"),local:J(0,.05,1.119)},{key:"rings",body:"saturn",title:ze(xi.rings[0]),local:J(1.7,0,0)});const r=J(),s=J(),a=J(),o=J(),l=J(),c=J(0,1,0),u=J(),h=[],m=new zt;n.add(m);const f=new fn(1,1),_={transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1},S=new Rt({..._,color:16766608}),d=new Mi(.2,.35,20);function p(v){const M=en(512,122,y=>{y.fillStyle="#071625ef",y.strokeStyle="#ffd690",y.lineWidth=4,y.beginPath(),y.roundRect(3,3,506,116,38),y.fill(),y.stroke(),y.fillStyle="#fff4da",y.textBaseline="middle",y.font="600 54px system-ui",y.fillText(v.title,28,59,377),y.beginPath(),y.moveTo(430,79),y.lineTo(468,41),y.moveTo(436,41),y.lineTo(468,41),y.lineTo(468,73),y.stroke()}),w=new Mt(f,new Rt({..._,map:M}));w.name="site-"+v.key,w.scale.set(.49,.117,1);const E=new Mt(d,S);E.scale.set(.04,.04,1);const C=new Ec(new At().setFromPoints([J(),J()]),new gs({..._,color:16767898,opacity:.78}));C.frustumCulled=!1,C.renderOrder=8001,E.renderOrder=8002,w.renderOrder=8003,m.add(C,E,w),Object.assign(v,{line:C,dot:E,name:w})}function x(v,M,w,E,C){if(!v.tag){const L=document.createElement("button");L.dataset.landmark=v.key;const N=document.createElement("span");N.textContent=v.title+"  ↗",L.append(N),L.onclick=()=>t(v.key),document.getElementById("markers").append(L),v.tag=L}const y=v.tag,b=innerWidth,T=innerHeight,R=E*Math.min(b*.15,158),D=Se.clamp(M+R,68,b-68),O=Se.clamp(Math.min(w-20,C.last-39),104,T-(b<690?288:188));O>C.last-35||(C.last=O,y.hidden=!1,y.style.transform="translate("+D+"px,"+O+"px) translate(-50%,-50%)",y.style.setProperty("--length",Math.hypot(M-D,w-O)+"px"),y.style.setProperty("--angle",Math.atan2(w-O,M-D)+"rad"))}function g(v,M){h.length=0;for(const y of i)y.tag&&(y.tag.hidden=!0),y.name&&(y.name.visible=y.dot.visible=y.line.visible=!1);if(!v?.obj?.visible||v.d>7*v.r||!i.some(y=>y.body===v.id))return;const w=v.id==="saturn"?v.obj:v.obj.children[0];if(r.copy(v.obj.position).normalize(),M.active&&M.source==="controller"&&r.dot(M.rayDirection)<.76)return;s.crossVectors(r,c),s.lengthSq()<1e-6?s.set(1,0,0):s.normalize(),a.crossVectors(s,r),w.updateWorldMatrix(!0,!1),o.copy(M.active?M.head:e.position),w.worldToLocal(o),M.active||e.updateMatrixWorld();for(const y of i)if(y.body===v.id){if(y.normal){if(o.dot(y.normal)<=1.01)continue}else if(y.key==="rings"){if(l.subVectors(y.local,o),u.copy(o).addScaledVector(l,Se.clamp(-o.dot(l)/l.lengthSq(),0,1)).lengthSq()<1)continue}else if(o.z<y.local.z||y.key==="record"&&v.d<.0025)continue;if(u.copy(y.normal||y.local).applyMatrix4(w.matrixWorld),M.active){if(u.sub(M.head).normalize(),u.dot(M.look)<.38||u.dot(r)<.15)continue;const b=2.5/u.dot(r);y.x=u.dot(s)*b,y.y=u.dot(a)*b,(!y.side||Math.abs(y.x)>.035)&&(y.side=y.x<0?-1:1)}else{if(l.subVectors(u,e.position),l.transformDirection(e.matrixWorldInverse).z>=0||(u.project(e),Math.abs(u.x)>.99||Math.abs(u.y)>.99||u.z>1))continue;y.x=(1+u.x)*innerWidth/2,y.y=(1-u.y)*innerHeight/2,(!y.side||Math.abs(u.x)>.03)&&(y.side=u.x<0?-1:1)}h.push(y)}h.sort((y,b)=>M.active?y.y-b.y:b.y-y.y);let E=1/0,C;for(const y of[-1,1]){const b={last:1/0};let T=-1/0;for(const R of h){if(R.side!==y)continue;if(!M.active){x(R,R.x,R.y,y,b);continue}R.name||p(R);const{name:D,dot:O,line:L,x:N,y:j}=R;D.visible=O.visible=L.visible=!0,O.position.copy(M.head).addScaledVector(r,2.5).addScaledVector(s,N).addScaledVector(a,j),O.lookAt(M.head);const k=Math.max(T+.154,j+.053);T=k,D.position.copy(O.position).addScaledVector(s,y*.39).addScaledVector(a,k-j),D.lookAt(M.head);const $=L.geometry.attributes.position;if($.setXYZ(0,...O.position),$.setXYZ(1,...D.position),$.needsUpdate=!0,D.material.color.setHex(16777215),!M.trackingLabel)continue;const ae=Math.min(sh(D,M.rayOrigin,M.rayDirection,.009),sh(O,M.rayOrigin,M.rayDirection));ae<E&&(E=ae,C=R)}}return C&&(C.name.material.color.setHex(7798752),M.placeCursor(E)),C?.key}return g}function L2(n){const e=new n.Vector3,t=new n.Vector3,i=new n.Vector3,r=new n.Vector3,s=new n.Vector3;let a=null,o=null,l=-1/0,c=-1/0;function u(){a=o=null,l=c=-1/0}function h(m,f,_,S,d){let p=!1,x=!1,g=!1,v=!1;for(const w of S){if(!w.hand)continue;const E=ae=>{const X=w.hand.get(ae);return X&&f.getJointPose(X,_)?.transform.position},C=E("wrist"),y=E("index-finger-phalanx-proximal"),b=y||E("middle-finger-phalanx-proximal")||C,T=w.handedness==="left",R=(T?o:a)!=null;if(!b){T?v=!0:w.handedness==="right"&&(g=!0);continue}const D=Math.hypot(b.x-d.x,b.z-d.z),O=d.y-b.y,L=D>=.11&&O<=(D>.24?.6:.48)+(R?.06:0);if(T){x=L;continue}if(w.handedness!=="right")continue;const N=E("index-finger-phalanx-intermediate"),j=y||N,k=E("index-finger-tip")||E("index-finger-phalanx-distal");if(!k||!j){g=!0;continue}e.subVectors(k,j);const $=e.length();if($>(y?.03:.015)&&$<.16){if(e.normalize(),y&&N){const ae=R?.65:.68;if(s.subVectors(N,y).normalize().dot(e)<ae||s.subVectors(k,N).normalize().dot(e)<ae)continue}else if(C&&r.subVectors(j,C).normalize().dot(e)<-.18&&Math.abs(e.y)<.55)continue;if(!L){const ae=Math.max(D,C?Math.hypot(C.x-d.x,C.z-d.z):0);if(!(O<(R?-.05:-.1)&&e.y>.75)&&(O>.95||ae<(R?.08:.11)||e.y>(R?-.35:-.48))||$<(y?.042:.022))continue}a==null||m-l>180||t.dot(e)<-.95?t.copy(e):t.lerp(e,1-Math.exp((l-m)/18)).normalize(),p=!0}}if(!p)return(!g||m-l>180)&&u(),null;if(l=m,a??=m,x?(o??=m,c=m):(!v||m-c>180)&&(o=null),m-a<160)return null;const M=n.MathUtils.smoothstep(Math.hypot(t.x,t.z),.18,.42);return i.set(t.x*M,t.y,t.z*M).normalize(),{direction:i,boost:x&&o!=null&&m-o>=180}}return{sample:h,reset:u,get pointing(){return a!=null}}}function Om(n){return n.targetRayMode==="tracked-pointer"&&!n.hand&&(n.gamepad||n.gripSpace)&&!n.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function D2(){const n=new Map;let e=null;function t(){n.clear(),e=null}function i(r,s,a,o,l=null,c=null){const u=[];for(const f of n.keys())o.includes(f)||n.delete(f);for(const f of o){if(!Om(f))continue;const _=s.getPose(f.targetRaySpace,a)?.transform;if(!_){n.delete(f);continue}const S=f.gripSpace&&s.getPose(f.gripSpace,a)?.transform||_,{position:d,orientation:p}=S;let x=n.get(f);x||(x={p:d,q:p,last:-1/0},n.set(f,x));const g=Math.hypot(d.x-x.p.x,d.y-x.p.y,d.z-x.p.z),v=Math.abs(p.x*x.q.x+p.y*x.q.y+p.z*x.q.z+p.w*x.q.w),M=c&&d.y>c.y-.49&&Math.hypot(d.x-c.x,d.z-c.z)>.12,w=r-x.last<2800||f===e&&M,E=w?g>.008||v<.9998:g>.035||v<.996,C=f.gamepad?.buttons||[],y=f.gamepad?.axes||[],b=f===l||C.some(R=>R.pressed||R.value>.15),T=b||C.some(R=>R.touched)||y.some(R=>Math.abs(R)>.18);if((E||T)&&(x.last=r,x.p=d,x.q=p),w||E||T){const R=C[0]?.pressed||f===l?5:C[5]?.pressed?4:f===e?3:b?2:1;u.push({s:f,ray:_,buttons:C,axes:y,priority:R})}}let h=null;for(const f of u)(!h||f.priority>h.priority||f.priority===h.priority&&f.s===e)&&(h=f);const m=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:m}}return{sample:i,reset:t}}const I2=1e3,U2=.66,N2=.095,F2=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],z2=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function O2(n,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let i;try{i=F2.map(C=>{const y=e.hand.get(C);return y?n.getJointPose?.(y,t)?.transform.position:null})}catch{return null}if(!i.every(z2))return null;const[r,s,a,o,l,c]=i,u=a.x-o.x,h=a.y-o.y,m=a.z-o.z,f=s.x-r.x,_=s.y-r.y,S=s.z-r.z,d=Math.hypot(u,h,m),p=Math.hypot(f,_,S);if(d<.025||d>.16||p<.025||p>.19)return null;const x=h*S-m*_,g=m*f-u*S,v=u*_-h*f,M=Math.hypot(x,g,v);if(M<d*p*.45)return null;const w=g/M*(e.handedness==="left"?-1:1),E=(C,y)=>{const b=C.x-y.x,T=C.y-y.y,R=C.z-y.z;return(b*f+T*_+R*S)/p>=p*.3};return{normalY:w,openFingers:E(l,s)&&E(c,a),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function k2(){let n=null,e=null,t=0,i=null;const r=()=>{n=null,e=null,i=null,t=0};function s(a,o,l,c,u){let h=null,m=null,f=!1,_=!1;const S=u.position,d=u.matrix,p=-(d?.[8]??0),x=-(d?.[10]??1),g=Math.hypot(p,x);for(const M of c){const w=O2(o,M,l);if(!w)continue;f=!0;const{point:E,normalY:C,openFingers:y}=w,b=E.x-S.x,T=E.z-S.z,R=E.y-S.y,D=g<.2||(b*p+T*x)/g>.08,O=y&&C>=U2&&R>=-.5&&R<=.32&&D&&Math.hypot(b,T)<1.15;if(M.handedness===i&&!O&&(i=null),!!O){if(M.handedness===i){_=!0;continue}(!h||M===n)&&(h=M,m=E)}}if(!h)return n=null,e=null,{tracked:f,held:_,progress:0,anchor:null,open:!1};(n!==h||!e||a<t||Math.hypot(m.x-e.x,m.y-e.y,m.z-e.z)>N2)&&(n=h,e=m,t=a);const v=Math.max(0,Math.min(1,(a-t)/I2));return v===1?(i=h.handedness,n=null,e=null,{tracked:f,progress:v,anchor:m,open:!0}):{tracked:f,progress:v,anchor:m,open:!1}}return{reset:r,sample:s}}function Nd(){let n=null,e=0,t=!1;return(i,r,s=!1)=>{(n!==i||r<e)&&(n=i,e=r,t=!1);const a=n==null?0:Math.min(1,(r-e)/1e3),o=n!=null&&!t&&(s||a===1);return o&&(t=!0),{progress:a,fire:o}}}function ul(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function B2(n,e,t,i){const r=m=>{const f=e.hand.get(m);return f&&n.getJointPose(f,t)?.transform.position},s=r("thumb-tip"),a=r("index-finger-tip"),o=r("index-finger-metacarpal"),l=r("pinky-finger-metacarpal"),c=r("wrist"),u=r("middle-finger-phalanx-proximal"),h=c&&u?ul(c,u):o&&l?ul(o,l):0;return!!(s&&a&&h>.025&&ul(s,a)/h<(i?.46:.28))}function V2(n,e,t,i){const r=d=>{const p=e.hand.get(d);return p&&n.getJointPose(p,t)?.transform.position},s=r("wrist"),a=r("middle-finger-phalanx-proximal"),o=r("index-finger-tip");if(!s||!a||!o)return!1;const l=ul(s,a);if(l<.025)return!1;const c=(s.x+a.x)*.5,u=(s.y+a.y)*.5,h=(s.z+a.z)*.5,m=d=>Math.hypot(d.x-c,d.y-u,d.z-h);if(m(o)>=l*(i?.96:.76))return!1;const f=l*(i?1.05:.84);let _=0,S=0;for(const d of["middle-finger-tip","ring-finger-tip","pinky-finger-tip"]){const p=r(d);p&&(S++,m(p)<f&&_++)}return S>=2&&_>=Math.min(2,S)}const Ri=n=>ze(n.split("|")[0]),Ci=Math.PI*2,Fd=n=>Math.abs(n)>.18?n:0;function H2(n,e,t,i,r){const[s,a,o]=r.colors,l=new n.Group,c=new n.PerspectiveCamera(60,1,.045,i.far);c.layers.mask=i.layers.mask,l.add(c),r.gloves&&l.add(r.gloves.group),l.renderOrder=1e4;const u=()=>new n.Vector3,h=u(),m=u(),f=u(),_=u(),S=u();let d;const p=new n.Quaternion,x=new n.Vector3(0,1,0),g=new n.Quaternion,v=u().set(1,0,0),M=r.aimLimit??0,w={position:h,orientation:new n.Quaternion},E={orientation:new n.Quaternion},C=u(),y=u(),b=u();function T(oe,le,fe=1){if(oe.copy(le.orientation),!M||!fe)return;y.set(0,0,-1).applyQuaternion(oe);const H=Math.hypot(y.x,y.z);if(H<1e-6)return;const xe=Math.atan2(y.y,H),Ie=Math.min(Math.abs(xe),M,(Math.PI/2-Math.abs(xe))*.5);C.crossVectors(y,x).multiplyScalar(1/H),oe.premultiply(g.setFromAxisAngle(C,Math.sign(xe)*Ie*fe))}let R=-1/0,D=!1,O=!1;const L=k2(),N=Nd(),j=Nd(),k=new Map,$=new Map,ae=D2(),X=r.seal!==!1;let V=null,ee=null;const z={head:u(),look:u(),suitRotation:new n.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new n.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:St,draw:Pt,pulse(oe=.25,le=30){z.source==="controller"&&ee?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(oe,le)}};z.setFoveation=oe=>e.xr.setFoveation?.(oe),z.openMenu=()=>{d&&Xe(d)};let re,Y=!1,Q=0,ge=!0,ve=!1,be=!1,Qe=!1,Ge=!1,U=!1,et=-1,Ne=-1/0,Ve,Me,tt,ue=null,Je;const pt=document.createElement("button");pt.type="button",pt.className="pico-enter";const bt=Ri("进入全空间|Enter VR");pt.textContent=bt,r.entryParent||(pt.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${a};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${o};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),pt.title=Ri("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),pt.setAttribute("aria-label",bt+" · "+pt.title),pt.onpointerdown=oe=>oe.stopPropagation(),pt.onclick=async oe=>{if(oe.stopPropagation(),Y||re)return;Y=!0,pt.textContent=Ri("连接中…|Connecting…");let le;try{if(le=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),re=le,re.supportedFrameRates?.includes(90)&&re.updateTargetFrameRate?.(90).then(()=>z.governor?.rate(re?.frameRate||90)).catch(()=>{}),Ve=e.xr.enabled,Me=e.autoClear,re.addEventListener("end",ye,{once:!0}),re.addEventListener("visibilitychange",ke),re.addEventListener("selectstart",De),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.quality?.scale??r.resolution??.72),await e.xr.setSession(re),z.setFoveation(r.quality?.foveation??.65),r.watch&&(z.governor??=r.watch(r.quality,{foveation:z.setFoveation,frameRate(fe){(re.frameRate||90)>fe&&re.supportedFrameRates?.includes(fe)&&re.updateTargetFrameRate?.(fe).then(()=>z.governor.rate(fe)).catch(()=>{})}}),z.governor.start(re.frameRate||72)),re!==le)return;tt=e.xr.getReferenceSpace(),tt.addEventListener?.("reset",ke),ge=!0,z.roomYaw=z.turn=z.pitch=0,Q=0,t.add(l),z.active=!0,pt.style.display="none",r.enter?.()}catch(fe){console.warn("PICO XR",fe),le&&await le.end().catch(()=>{}),pt.style.display="block",pt.textContent=Ri("重试全空间|Retry VR")}finally{Y=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(oe=>{oe&&(r.entryParent||document.body).append(pt)}).catch(()=>{});const I=L2(n),A=u(),q=u(),te=u();let he=null,ne=!1,We=!1;function we(oe,le){if(!oe){he=null;return}const fe=le.getJointPose(oe.hand.get("middle-finger-phalanx-proximal")||oe.hand.get("wrist"),tt)?.transform.position;if(!fe){he=null;return}if(q.subVectors(fe,h),oe!==he){he=oe,ne=!1,A.copy(q),te.set(1,0,0).applyQuaternion(d.orientation).setY(0).normalize();return}q.sub(A);const H=q.dot(te),xe=q.y,Ie=Math.hypot(H,xe);if(!ne&&Ie<=.012)return;const Wt=ne?1:1-.012/Ie;A.add(q),ne=!0,z.turn-=n.MathUtils.clamp(H*3.2*Wt,-.085,.085),z.pitch=n.MathUtils.clamp(z.pitch+n.MathUtils.clamp(xe*2.6*Wt,-.07,.07),-1.48,1.48)}function He(){he=null,We=!1,I.reset(),R=-1/0,D=!1,k.clear(),$.clear(),z.x=z.y=z.drive=z.steer=z.thrust=0,z.action=z.pressed=z.grip=!1,be=!0,z.primaryHeld=ve=U=Ge=!1,ue=null,N(null,0),j(null,0),L.reset()}function ke(){ae.reset(),V=null,He(),ge=!0,z.menu=!1,z.source="head",r.release?.()}function ye(){re.removeEventListener("visibilitychange",ke),re.removeEventListener("selectstart",De),tt?.removeEventListener?.("reset",ke),tt=re=null,z.active=!1,ke(),l.removeFromParent(),e.xr.enabled=Ve,e.autoClear=Me,pt.textContent=bt,pt.style.display="block",r.leave?.()}function De(oe){const le=oe.inputSource;if(!(!z.active||!tt||re.visibilityState!=="visible")){if(Om(le)){V=le;return}le.hand||z.source==="controller"||(ue=oe.frame.getPose(le.targetRaySpace,tt)?.transform,Ge=!0)}}function nt(oe,le,fe){const H=new n.Mesh(oe,new n.MeshBasicMaterial({color:le,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:n.DoubleSide}));return H.frustumCulled=!1,H.renderOrder=1e4+fe,l.add(H),H}function Be(oe,le,fe,H,xe){const Ie=document.createElement("canvas");Ie.width=oe,Ie.height=le;const Wt=nt(new n.PlaneGeometry(fe,H),16777215,xe),on=new n.CanvasTexture(Ie);return on.colorSpace=n.SRGBColorSpace,on.generateMipmaps=!1,on.minFilter=n.LinearFilter,Wt.material.map=on,{m:Wt,c:Ie.getContext("2d"),map:on}}function Re(oe,le,fe,H,xe){oe.add(le),le.position.set(fe,H,xe)}const Ye=new n.Group,B=new n.Group;l.add(Ye,B),Ye.renderOrder=B.renderOrder=1e4;const _e=nt(new n.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);_e.rotation.x=Math.PI/2,Re(Ye,_e,0,0,0);const Ee=nt(new n.TorusGeometry(.083,.004,6,48),a,2);Re(Ye,Ee,0,0,.024);const Fe=Be(256,256,.145,.145,3);Re(Ye,Fe.m,0,0,.027);const pe=!!r.atlas,se=pe?912:640,Ce=pe?560:0,it=1152+Ce,It=it*1.08/1152,wt=se*1.08/1152,zn=Be(it,se,It,wt,1);Re(B,zn.m,0,0,0);const Jt=Be(192,192,.058,.058,9),Wi=new n.Line(new n.BufferGeometry().setFromPoints([u(),u()]),new n.LineBasicMaterial({color:a,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Wi.frustumCulled=!1,Wi.renderOrder=10008,l.add(Wi);const Qn=u(),dr=u();z.placeCursor=oe=>{if(Jt.m.visible=!0,Jt.m.position.copy(Qn).addScaledVector(dr,oe),Jt.m.scale.setScalar(Math.max(.55,oe*.53)),Wi.visible){const le=Wi.geometry.attributes.position;le.setXYZ(0,...Qn),le.setXYZ(1,...Jt.m.position),le.needsUpdate=!0}};const Ei=Be(192,192,.14,.14,10),Xi=Be(192,192,.068,.068,8);Ye.visible=B.visible=Jt.m.visible=Ei.m.visible=Xi.m.visible=!1;function Or(oe,le){const fe=oe.c;fe.translate(le/2,le/2),fe.scale(le/100,le/100),fe.lineJoin=fe.lineCap="round",fe.lineWidth=4,fe.strokeStyle=o,fe.shadowColor=a,fe.shadowBlur=14,fe.stroke(new Path2D(r.icon)),oe.map.needsUpdate=!0}Or(Fe,256),Or(Xi,192);function oa(oe,le){const fe=Math.round(le*60);if(oe.last===fe)return;oe.last=fe;const H=oe.c;H.clearRect(0,0,192,192),H.beginPath(),H.arc(96,96,76,0,Ci),H.strokeStyle=s,H.lineWidth=18,H.stroke(),H.strokeStyle=o,H.lineWidth=oe===Jt?11:5,H.stroke(),H.beginPath(),H.arc(96,96,76,-Math.PI/2,Ci*le-Math.PI/2),H.strokeStyle=a,H.lineWidth=14,H.stroke(),oe===Jt&&(H.beginPath(),H.arc(96,96,22,0,Ci),H.fillStyle=o,H.fill(),H.strokeStyle=s,H.lineWidth=5,H.stroke()),oe.map.needsUpdate=!0}const pr=pe?9:3,ei=[...r.actions,...Array(pr-3).fill(["",()=>{}]),["回正|Recenter",()=>{z.roomYaw=z.turn=z.pitch=0,ge=!0,Ke()}],["收起|Close",Ke],["退出全空间|Exit VR",()=>re?.end()]].map(([oe,le],fe)=>({text:Ri(oe),run:le,x:Ce+36+fe%3*364,y:pe?[106,246,520,660][Math.floor(fe/3)]:fe<3?116:372,w:352,h:pe?122:136})),mo=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:pr+2,x:626,y:741,w:460,h:106}];let go="",mr=!1,kr=!1,gr=!1;const qi=Ce+212,P=728,G=Ce+176,Z=91;function K(oe){const le=r.page?.();if(le)for(const[$e,[at,qe]]of le.actions.entries())ei[$e].text=at,ei[$e].run=qe;mr=!!le?.chart,kr=le?.slider!=null;const fe=String(le?.chart?.image.naturalWidth)+!!le?.portrait+oe+z.source+(le?.object?.id??"")+(le?.range??"")+(le?.title??"")+(le?.hint??"")+ei.map($e=>$e.text).join();if(go===fe)return;go=fe;const H=zn.c;H.clearRect(0,0,it,se);function xe($e,at,qe,ot,Lt,mt,Ot){H.beginPath(),H.roundRect($e,at,qe,ot,Lt),H.fillStyle=mt,H.fill(),H.lineWidth=4,H.strokeStyle=Ot,H.stroke()}function Ie($e,at,qe,ot,Lt,mt){H.fillStyle=Lt,H.font="600 "+ot+"px system-ui,sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText(ze($e),at,qe,mt)}if(xe(6,6,it-12,se-12,r.sides===4?12:58,s,a),le?.choice){Ie(le.title,it/2,102,62,o,1310);const $e=z.source==="controller";Ie($e?"指向选项，按扳机确认":"用圆点对准选项，停留一秒或捏合确认",it/2,171,34,a,1320);for(const[at,qe]of mo.entries()){const ot=qe.x+qe.w/2,Lt=oe===qe.id;if(xe(qe.x,qe.y,qe.w,qe.h,38,Lt?"#123f50":"#0b2438",Lt?o:"#2e7885"),at===2){Ie("退出全空间",ot,794,37,Lt?o:a,400);continue}const mt=361,Ot=H.createRadialGradient(ot-29,mt-34,0,ot,mt,69);if(Ot.addColorStop(0,"#e4fffa"),Ot.addColorStop(.34,at?"#7aa5ff":a),Ot.addColorStop(1,"#08152e"),H.fillStyle=Ot,H.beginPath(),H.arc(ot,mt,65,0,Ci),H.fill(),H.strokeStyle=at?"#93bdff":a,H.lineWidth=4,H.beginPath(),H.ellipse(ot,mt,135,38,-.31,0,Ci),H.stroke(),at)H.beginPath(),H.moveTo(ot-5,mt+13),H.lineTo(ot+37,mt-33),H.lineTo(ot+19,mt+28),H.lineTo(ot+10,mt+8),H.fillStyle=o,H.fill();else for(const gn of[.2,2.4,4.2])H.beginPath(),H.arc(ot+128*Math.cos(gn)+12*Math.sin(gn),mt-41*Math.cos(gn)+36*Math.sin(gn),10,0,Ci),H.fillStyle=o,H.fill();Ie(ei[at].text,ot,504,59,o,606),Ie(le.choice[at],ot,595,36,a,608)}zn.map.needsUpdate=!0;return}if(Ie(le?.title||Ri(r.title),Ce+576,61,46,o,1e3),pe){xe(28,28,525,se-56,34,"#102d40","#245062");const $e=le.object;Ie(le.article?"目标档案":"当前位置",290,87,32,a,438);const at=le.color,qe=H.createRadialGradient(256,173,7,293,224,109);qe.addColorStop(0,"#ffffff"),qe.addColorStop(.33,at),qe.addColorStop(1,"#061522"),le.portrait?H.drawImage(le.portrait,200,129,180,180):(H.fillStyle=qe,H.beginPath(),H.arc(290,219,90,0,Ci),H.fill()),H.strokeStyle=a,H.lineWidth=3,H.beginPath(),H.ellipse(290,219,163,47,-.34,0,Ci),H.stroke(),Ie($e.name,290,366,55,o,468),Ie($e.kind+"   ·   "+le.range,290,429,32,a,466),H.textAlign="left",H.textBaseline="middle",H.fillStyle=o,H.font="34px system-ui,sans-serif";let ot="",Lt=508;const mt=ze($e.info),Ot=mt.includes(" ")?mt.match(/\S+\s*/g)||[mt]:Array.from(mt);for(const gn of Ot)ot&&H.measureText(ot+gn).width>446&&(H.fillText(ot.trimEnd(),70,Lt),ot="",Lt+=49),ot+=gn;ot&&H.fillText(ot.trimEnd(),70,Lt),Ie(z.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,a,452)}if(le?.chart){const{image:$e,sites:at,point:qe}=le.chart;$e.naturalWidth&&H.drawImage($e,G,Z,800,400);for(const ot of[...at,qe])H.beginPath(),H.arc(G+400+ot.lon*800/360,Z+200-ot.lat*400/180,ot===qe?15:6,0,Ci),H.fillStyle=a,H.strokeStyle="#ffcc68",H.lineWidth=5,ot===qe?H.stroke():H.fill()}if(kr){for(const[at,qe]of[[0,Ce+36],[2,Ce+980]])xe(qe,106,136,122,28,at===oe?a:s,a),Ie(ei[at].text,qe+68,167,55,at===oe?s:o,110);xe(qi,146,P,9,5,"#244d61","#244d61");const $e=le.slider*P;H.fillStyle=a,H.fillRect(qi,146,$e,9),H.beginPath(),H.arc(qi+$e,150,oe===1?21:16,0,Ci),H.fill();for(const[at,qe]of["0.01×","0.1×","1×","10×","100×"].entries())Ie(qe,qi+at*P/4,205,27,o,105)}for(const[$e,at]of ei.entries()){if(kr&&$e<3||mr&&$e<6||!at.text)continue;xe(at.x,at.y,at.w,at.h,r.sides===4?8:36,$e===oe?a:s,$e===oe?o:a);const qe=at.text.split(`
`);Ie(qe[0],at.x+at.w/2,at.y+at.h/2-(qe[1]?21:0),41,$e===oe?s:o,320),qe[1]&&Ie(qe[1],at.x+at.w/2,at.y+at.h/2+25,28,$e===oe?s:a,329)}const Wt={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[z.source];mr||Ie(Ri(Wt)+"  ·  "+Ri(z.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),Ce+543,se/2,33,a,300),mr||Ie(Ri("移出 1 秒收起|Aim away 1 s to hide"),Ce+901,se/2,29,a,358);const on=ze(le?.hint)||Ri(z.source==="controller"&&r.controllerHint||r.hint);if(le?.article)Ie("选择「飞往目标」启航   ·   从星图选择其他目的地",Ce+576,se-72,31,a,1030);else if(on.length<=34)Ie(on,Ce+576,se-72,31,o,1050);else{const $e=Math.ceil(on.length/2);Ie(on.slice(0,$e),Ce+576,se-92,29,o,1050),Ie(on.slice($e),Ce+576,se-52,29,o,1050)}zn.map.needsUpdate=!0}const W=new n.Quaternion,me=u(),Pe=u();function Oe(oe,le){if(W.copy(oe.quaternion).invert(),me.copy(le.position).sub(oe.position).applyQuaternion(W),Pe.set(0,0,-1).applyQuaternion(le.orientation).applyQuaternion(W),Pe.z>=-.001||me.z<=0)return-2;if(f.copy(me).addScaledVector(Pe,-me.z/Pe.z),oe===Ye)return f.lengthSq()<(We?.136:.108)**2?6:-2;const fe=(f.x/It+.5)*it,H=(.5-f.y/wt)*se;if(fe<0||H<0||fe>it||H>se)return-2;if(O){if(f.distanceToSquared(b)<.052**2)return-1;O=!1}return r.choosing?.()?mo.find(xe=>fe>=xe.x&&fe<=xe.x+xe.w&&H>=xe.y&&H<=xe.y+xe.h)?.id??-1:kr&&(gr||H>=106&&H<=228)?(z.fraction=Math.max(0,Math.min(1,(fe-qi)/P)),gr||fe>=qi-32&&fe<=qi+P+32?1:fe>=Ce+36&&fe<=Ce+172?0:fe>=Ce+980&&fe<=Ce+1116?2:-1):mr&&H<512?(z.mapX=(fe-G)/800,z.mapY=(H-Z)/400,z.mapX>=0&&z.mapX<=1&&z.mapY>=0&&z.mapY<=1?0:-1):ei.findIndex(xe=>xe.text&&fe>=xe.x&&fe<=xe.x+xe.w&&H>=xe.y&&H<=xe.y+xe.h)}function Ue(oe,le,fe,H,xe){oe.quaternion.copy(le.orientation),oe.position.set(fe,H,xe).applyQuaternion(oe.quaternion).add(h)}function Ke(){z.menu=!1,gr=!1,be=!0,N(null,0),j(null,0),et=-1}function st(oe,le){O=!le,T(E.orientation,oe,le?0:.5),Ue(B,E,0,0,-1.25),O&&(T(E.orientation,oe),W.copy(B.quaternion).invert(),b.set(0,0,-1).applyQuaternion(E.orientation).applyQuaternion(W),b.multiplyScalar(-1.25/b.z))}function Xe(oe,le=z.source==="controller"){Ke(),z.menu=!0,r.menuOpen?.(),st(oe,le),r.release?.()}function St(oe,le=e.xr.getFrame()){if(!z.active||!le||!tt)return!1;const fe=le.getViewerPose(tt)?.transform;if(!fe||re.visibilityState!=="visible")return ke(),!1;h.copy(fe.position),z.roomLook.set(0,0,-1).applyQuaternion(fe.orientation),d=fe,z.dt=Q?Math.min(.05,Math.max(0,(oe-Q)/1e3)):0,(oe-Q>550||Q>oe)&&(He(),r.release?.()),Q=oe,ge&&(_.copy(h),Ue(Ye,fe,.87,-.56,-1.26),Ye.quaternion.setFromUnitVectors(m.set(0,0,1),f.subVectors(h,Ye.position).normalize()),ge=!1);const H=Array.from(re.inputSources),{pointer:xe,active:Ie,changed:Wt}=ae.sample(oe,le,tt,H,V,h);ee=xe,r.gloves?.draw(le,tt,H,xe?Ie:null,h);const on=!!xe&&V===xe.s;V=null,Wt&&(He(),be=!xe,r.release?.());let $e={},at,qe,ot=!1,Lt=!1,mt=!1,Ot=!1,gn=!1,Vn=!1,Vc=!1,Hc=!1,Gc=0,Wc=0,df=0,pf=0;const vo=r.choosing?.();vo&&!z.menu?(Xe(fe,!!xe),K(-1)):Wt&&z.menu&&st(fe,!!xe);const Xc=z.menu?B:Ye;if(xe){gn=!!xe.buttons[0]?.pressed||on,Vn=!!xe.buttons[5]?.pressed;for(const{s:tn,buttons:Br,axes:vr}of Ie)if(Hc||=!!Br[3]?.pressed,Ot||=!!Br[4]?.pressed,Vc||=!!Br[1]?.pressed,vr.length>=2){const Mf=Fd(vr[vr.length-2]),Sf=-Fd(vr[vr.length-1]);tn.handedness==="right"?(df=Mf,pf=Sf):(Gc=Mf,Wc=Sf)}}else for(const tn of H)if(tn.hand){const Br=B2(le,tn,tt,k.get(tn));k.set(tn,Br);const vr=V2(le,tn,tt,$.get(tn));$.set(tn,vr),tn.handedness==="left"?mt||=Br:(Br&&(ot=!0),vr&&(Lt=!0,qe=tn))}else tn.targetRayMode==="gaze"&&(at=le.getPose(tn.targetRaySpace,tt)?.transform);const mf=!xe&&!z.menu&&!ot&&!Lt&&!mt&&!ue&&!r.guided?.();mf||I.reset();const la=mf&&I.sample(oe,le,tt,H,h),s0=I.pointing&&r.practising?.(),xo=!xe&&oe<R;mt||ot||Lt||s0||xo||la?.boost?L.reset():xe||($e=L.sample(oe,le,tt,H,fe));const xs=mt||ot||Vn||gn||Ge,a0=xs&&!ve,o0=(mt||Vn)&&!z.primaryHeld;z.primaryHeld=mt||Vn,ve=xs,!xs&&!Vc&&!Gc&&!Wc&&(be=!1);const _o=Ot&&!U;U=Ot;const yo=at||fe;w.position=yo.position,T(w.orientation,yo);const Mo=!!ue;let _s=xe?.ray||(at?w:ue||w);z.source=xe?"controller":at?"gaze":Mo?"select":"head",xs||(gr=!1);const gf=X&&!z.menu&&!xe&&!Mo&&Oe(Ye,yo)>=0;gf&&(_s=yo);const ca=X&&(gf||!z.menu&&!xe&&Oe(Ye,_s)>=0);We=ca,!z.menu&&!ca&&!ue&&!xe&&(D=!1);const l0=ca&&!D&&!xo&&!I.pointing&&!$e.anchor&&!xs,ji=z.menu?Oe(B,_s):l0?6:-2,qc=ji!==-2,vf=(a0||Ge)&&(!be||Wt&&!!xe);ue=null,Ge=!1;const jc=N(!xe&&ji>=0?z.source+ji:null,oe,vf);vo&&(_o||$e.open)?Xe(fe,!!xe):_o&&!vo?z.menu?Ke():Xe(fe):z.menu?!vo&&j(qc?null:"away",oe).fire?Ke():gr&&ji===1?ei[1].run():ji>=0&&(xe?vf:jc.fire)&&(gr=kr&&ji===1&&xs,r.feedback?.(),xe?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,28),Ne=oe,ei[ji].run(),ji<pr&&r.dismiss?.()&&Ke(),be=!0):$e.open?Xe(fe):jc.fire&&(D=!0,Xe(at||fe));const So=Xc===(z.menu?B:Ye)&&qc;if(et=So?ji:-1,Ye.visible=X&&!z.menu&&!xe,B.visible=z.menu,Ee.scale.setScalar(1+.05*Math.sin(oe*.003)),Fe.m.position.z=.031+.006*Math.sin(oe*.003),z.menu&&(K(et),Ue(Xi.m,fe,0,0,-1.16),Xi.m.rotateZ(.14*Math.sin(oe*.004)),Xi.m.scale.setScalar(1+.1*Math.sin(oe*.005)+(oe-Ne<230?.2:0))),Xi.m.visible=z.menu&&!!xe&&!mr,z.trackingLabel=!z.menu&&!ca&&!$e.anchor&&!_o&&!ot&&!Lt,Wi.visible=!!xe,Qn.copy(_s.position),dr.set(0,0,-1).applyQuaternion(_s.orientation),Jt.m.visible=So||z.menu||!!xe,Jt.m.quaternion.copy(fe.orientation),Jt.m.visible){const tn=So?f.applyQuaternion(Xc.quaternion).add(Xc.position).distanceTo(_s.position):z.menu?1.24:3;z.placeCursor(tn)}oa(Jt,So?jc.progress:0),Ei.m.visible=!z.menu&&!!$e.anchor,Ei.m.visible&&(Ei.m.position.copy($e.anchor),Ei.m.position.y+=.055,Ei.m.quaternion.copy(fe.orientation),oa(Ei,$e.progress));const Ti=!z.menu&&!be&&!qc&&!$e.anchor&&!$e.held&&!_o;we(Ti&&!mt?qe:null,le),z.quick=Ti&&Hc&&!Qe,Qe=Hc;const xf=tn=>Math.sign(tn)*Math.pow(Math.max(0,(Math.abs(tn)-.18)/.82),1.45);if(Ti&&xe){const tn=Math.min(z.dt,.03333333333333333);z.turn-=xf(df)*tn*.79,z.pitch=n.MathUtils.clamp(z.pitch+xf(pf)*tn*.62,-1.48,1.48)}i.getWorldDirection(S);const c0=Math.atan2(-S.x,-S.z)+z.turn;p.setFromAxisAngle(x,c0).multiply(g.setFromAxisAngle(v,z.pitch)),z.suitRotation.copy(p),p.multiply(g.setFromAxisAngle(x,-z.roomYaw)),l.quaternion.copy(p),l.position.copy(i.position).sub(f.copy(_).applyQuaternion(p)),z.orientation.copy(fe.orientation).premultiply(p),z.head.copy(h).applyQuaternion(p).add(l.position),z.look.set(0,0,-1).applyQuaternion(z.orientation),z.rayOrigin.copy(Qn).applyQuaternion(p).add(l.position),z.rayDirection.copy(dr).applyQuaternion(p),m.copy(dr),z.aim=Math.atan2(m.x,-m.z)-z.turn,z.aim=Math.atan2(Math.sin(z.aim),Math.cos(z.aim)),z.elevation=m.y,z.action=Ti&&!xo&&(mt||Vn||Mo),z.pressed=!ot&&!Lt&&!gn&&Ti&&!ca&&!xo&&(o0||Mo),$e.held&&I.reset(),Ti&&la&&(R=oe+320,z.rayDirection.copy(la.direction).applyQuaternion(p)),z.grip=Ti&&(Vc||!!la?.boost),z.stickFlight=Ti&&!!xe&&!gn,z.steer=Ti&&!gn?Gc:0,z.thrust=Ti?gn||la?1:Wc:0;const _f=Math.cos(z.aim),yf=Math.sin(z.aim);return z.x=z.steer*_f+z.thrust*yf,z.y=z.thrust*_f-z.steer*yf,z.drive=z.steer||(z.thrust?Math.sign(z.aim)*Math.min(1,Math.max(0,Math.abs(z.aim)-.09)*1.6):0),Je=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(z),!0}function Pt(){if(!z.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==Je&&e.setRenderTarget(Je),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const oe=e.xr,le=oe.cameraAutoUpdate;oe.updateCamera(c);for(const fe of oe.getCamera().cameras){const{near:H,far:xe,projectionMatrix:Ie}=fe;Ie.elements[10]=H/(xe-H),Ie.elements[14]=H*xe/(xe-H),fe.projectionMatrixInverse.copy(Ie).invert()}oe.cameraAutoUpdate=!1;try{e.render(t,c)}finally{oe.cameraAutoUpdate=le}}return z}const fs={smooth:{label:"流畅",scale:.81,foveation:.8,msaa:!1,earth:"2k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:4,anisotropy:2,loops:[4,8],galaxySteps:6,haze:.6,shadow:1024,reflections:!1},balanced:{label:"均衡",scale:.9,foveation:.6,msaa:!0,earth:"4k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:8,anisotropy:4,loops:[5,9],galaxySteps:8,haze:1,shadow:1024,reflections:!0},high:{label:"精细",scale:1,foveation:.4,msaa:!0,earth:"8k_earth_daymap.jpg",clouds:"clouds.webp",keep:12,anisotropy:8,loops:[7,12],galaxySteps:14,haze:1,shadow:2048,reflections:!0}},Fa=["auto",...Object.keys(fs)],km="starflight.quality";function G2(n,e){const t=+(/Adreno\D*(\d{3})/i.exec(n||"")?.[1]||0);return t>=800?e?"high":"balanced":t>=700?"balanced":"smooth"}function W2({userAgent:n="",mobile:e=!1,gpu:t=()=>""}){return!e||/PICO\s*Space\s*Pro/i.test(n)?"high":/PICO\s*4\s*Ultra|Quest\s*3/i.test(n)?"balanced":/PICO\s*(4|Neo|G3)|Quest\s*(2|Pro)/i.test(n)?"smooth":G2(t(),/PICO|Quest|\bVR\b|XR|X11; Linux/i.test(n))}function X2(){try{const n=document.createElement("canvas").getContext("webgl2"),e=n.getExtension("WEBGL_debug_renderer_info"),t=n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER);return n.getExtension("WEBGL_lose_context")?.loseContext(),String(t)}catch{return""}}function q2(){let n;try{n=localStorage.getItem(km)}catch{}return[new URLSearchParams(globalThis.location?.search).get("quality"),n].find(t=>Fa.includes(t))||"auto"}function Bm(n){try{localStorage.setItem(km,n)}catch{}}function j2(n){const e=q2(),t=W2({userAgent:navigator.userAgent,mobile:n,gpu:X2}),i=e==="auto"?t:e;return{...fs[i],mode:e,auto:t,tier:i,mobile:n,loops:fs[i].loops.slice()}}function Y2(n,e){let t=0,i=0,r=0,s=0,a=0,o=0;const l=[()=>e.foveation(Math.max(n.foveation,.8)),()=>{n.loops=[3,5],e.foveation(1)},()=>e.frameRate(72)];return{get level(){return a},start(c){t=1e3/(c||90),i=r=s=a=0,o=180,n.loops=fs[n.tier].loops.slice()},rate(c){c&&(t=1e3/c)},sample(c,u=!1){if(!(a>=l.length||!t)){if(u||c>250){o=90,i=r=0;return}if(o>0){o--;return}i++,c>t*1.4&&r++,!(i<120)&&(s=r>i*.2?s+1:0,i=r=0,!(s<2)&&(l[a++](),s=0,o=120))}}}}const ie=n=>document.getElementById(n);document.documentElement.lang=ci;document.title=ze(document.title);dc(ie("hud"));dc(ie("panel"));dc(ie("startup"));if(!ci.startsWith("zh")){for(const n of $t){const e=Xt.findIndex(([t])=>t===n.id);n.info=bf[n.id]||Xt[e][1]}for(const n of Bi)n.info=bf[n.id]||Xt.find(e=>e[2]===n.id)[1]}const Te=new Yy,Vm=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),kn=j2(Vm),oi=new dm({logarithmicDepthBuffer:!0,antialias:kn.msaa,powerPreference:"high-performance",alpha:!1});document.body.prepend(oi.domElement);kn.reflections&&(kn.environment=o2(oi));const na=oi.domElement,Cn=new Ih,_t=new qn(60,1,.036,6e3);_t.rotation.order="YXZ";_t.userData.suit=!0;let hl=Math.min(devicePixelRatio,Vm?1:1.6);function Nc(){oi.xr.isPresenting||(oi.setPixelRatio(hl),oi.setSize(innerWidth,innerHeight),_t.aspect=innerWidth/innerHeight,_t.fov=_t.aspect<1?82:60,_t.updateProjectionMatrix())}Nc();window.addEventListener("resize",Nc);const Nr=new zt;Cn.add(Nr);const fl=T2(Nr,_t,kn,Cn);Cn.background=Nr.background;let je=null,qt=null,ah=-1;const Z2=Wy(Cn);let Cr=!0,Ar=null,Fc=!1,zi,cc=!1,dt=ce.station,Dn=0;const J2={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},zc=n=>J2[n.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][n.section],Ii=new Set;function ia(){Ii.clear(),Ar=null,Fc=!1}window.addEventListener("blur",ia);document.addEventListener("visibilitychange",ia);function is(n){const e=ie("power");e.value=String(n),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Te.throttle=10**e.value,Te.locate(),ie("factor").textContent="×"+Number(Te.throttle.toPrecision(2))}ie("less").onclick=()=>is(Number(ie("power").value)-.5);ie("more").onclick=()=>is(Number(ie("power").value)+.5);ie("power").oninput=n=>is(n.target.value);na.onwheel=n=>is(Number(ie("power").value)-Math.sign(n.deltaY)*.18);na.onpointerdown=n=>{if(!ie("panel").hidden){Si();return}Ar=[n.clientX,n.clientY],na.setPointerCapture(n.pointerId)};na.onpointermove=n=>{Ar&&(_t.rotation.y-=(n.clientX-Ar[0])*.004,_t.rotation.x=Se.clamp(_t.rotation.x-(n.clientY-Ar[1])*.004,-1.57079,1.57079),Ar=[n.clientX,n.clientY])};na.onlostpointercapture=()=>Ar=null;ie("fly").onpointerdown=n=>{Fc=!0,n.currentTarget.setPointerCapture(n.pointerId)};ie("fly").onlostpointercapture=()=>Fc=!1;window.onkeydown=n=>{if(n.code==="Escape"){Si(),li();return}n.target.id==="orbitRate"||n.repeat||(n.code==="KeyR"&&ie("panel").hidden&&Zm(),n.code==="KeyM"&&(ie("panel").hidden?po():Si()),n.code==="KeyH"&&(ie("hud").hidden=!ie("hud").hidden),n.code==="KeyF"&&(cc=!cc,Qm()),n.code==="KeyV"&&Gm(),n.code==="KeyP"&&jm(),n.code==="Space"&&(li(),n.preventDefault()),n.code==="Home"&&Kn(ce.station),ie("panel").hidden&&Ii.add(n.code))};window.onkeyup=n=>Ii.delete(n.code);const nf=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",rf={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',photo:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function vs(n,e,t,i=!1){const r=document.createElement("button");r.id=n,r.title=ze(e),r.setAttribute("aria-label",ze(e)),r.innerHTML=nf(rf[n]),r.onclick=t,r.classList.toggle("active",i),ie("tools").append(r)}const Hm=n=>ze("画质")+" · "+(n==="auto"?ze("自动")+" ("+ze(fs[kn.auto].label)+")":ze(fs[n].label));function K2(){const n=kn.mode=Fa[(Fa.indexOf(kn.mode)+1)%Fa.length];Bm(n);const e=kn.tier=n==="auto"?kn.auto:n,{scale:t,foveation:i,loops:r}=fs[e];Object.assign(kn,{scale:t,foveation:i,loops:r.slice()}),de.setFoveation(i)}function Gm(){_t.userData.suit=!_t.userData.suit,ie("suit").classList.toggle("active",_t.userData.suit)}function Wm(){Cr=!Cr,ie("labels").classList.toggle("active",Cr)}vs("labels","天体标注",Wm,!0);vs("suit","切换第一 / 第三人称 (V)",Gm,!0);vs("photo","拍照 (P)",jm);vs("sound","背景音乐与音效",Xm,!0);vs("settings","飞行设置",()=>{hr(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const n=document.createElement("select");n.id="languages",n.setAttribute("aria-label","Language");for(const[r,s]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())n.add(new Option(s,hc[r]));n.value=ci,n.onchange=()=>{try{localStorage.setItem("picopako.language",n.value)}catch{}const r=new URL(location.href);r.searchParams.set("lang",n.value),location.replace(r)},ie("content").prepend(n);const e=document.createElement("select");e.id="quality",e.setAttribute("aria-label",ze("画质"));for(const r of Fa)e.add(new Option(Hm(r),r));e.value=kn.mode,e.onchange=()=>{Bm(e.value);const r=new URL(location.href);r.searchParams.delete("quality"),location.replace(r)},n.after(e);const t=ie("orbitRate");function i(){t.value=On.fraction,t.style.setProperty("--level",t.value*100+"%"),ie("rateValue").value=(yn.rate?"":ze("暂停")+" · ")+On.label,t.setAttribute("aria-valuetext",ie("rateValue").value),ie("freeze").textContent=ze(yn.rate?"暂停运转":"继续运转")}t.oninput=()=>{On.set(+t.value),i()},ie("freeze").onclick=()=>{On.pause(),i()},ie("normalRate").onclick=()=>{On.set(.5),i()},ie("slower").onclick=()=>{On.nudge(-1),i()},ie("faster").onclick=()=>{On.nudge(1),i()},i(),ie("body").onclick=()=>{_t.userData.hideBody=!_t.userData.hideBody,Si()}});vs("help","操作指南",iM);vs("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Pr("当前浏览器不支持全屏")));ie("atlas").innerHTML=nf(rf.map)+ze("星图导航");ie("atlas").onclick=po;ie("here").onclick=()=>je?hr("<small>"+je.site.coords+"</small><h2>"+je.site.name+"</h2><p>"+je.site.info+"</p>"+sf(io(dt))):of(dt);ie("stop").onclick=li;ie("close").onclick=Si;let Rn,ts=!0;function Oc(){!ts||!window.AudioContext||(Rn||(Rn=Ay()),Rn.enable(!0))}function Xm(){ts=!ts,ts?Oc():Rn?.enable(!1),ie("sound").classList.toggle("active",ts)}window.addEventListener("pointerdown",n=>{n.target.closest("#sound")||Oc()},{capture:!0,once:!0});window.addEventListener("keydown",Oc,{once:!0});document.addEventListener("visibilitychange",()=>Rn?.enable(!document.hidden&&ts));document.addEventListener("click",n=>{n.target.closest("button")&&Rn?.cue("click")});function hr(n){ia(),ie("panel").hidden=!1,ie("content").innerHTML=n,dc(ie("content")),ie("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>ds(e.dataset.stop)}function Si(){ie("panel").hidden=!0}function ds(n){if(n==="record")return Kn(ce.voyager,!0);if(n==="landing")return Q2();if(n==="rise"&&je?.site.id==="ce3"){Si(),li(),cf();return}if(n==="reset"){Si(),je.reset(),_t.rotation.set(0,0,0),de.roomYaw=de.turn=de.pitch=0;return}const[,e,t]=xi[n];Kn(ce[e],t?n:!1)}function sf(n){return'<div class="quick">'+n.map(e=>'<button data-stop="'+e+'">'+xi[e][0]+"</button>").join("")+"</div>"}let Ni=Ic(14,36);const Nu=new Image;function $2(){return Nu.src||(Nu.src="./maps/2k_moon.jpg"),{image:Nu,point:Ni,sites:Bi}}function qm(){Ni=Ic(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function Q2(){hr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+Bi.map((t,i)=>'<button data-pin="'+i+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(je?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+Bi.map((t,i)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(je?$h(je.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=po;const n=document.querySelector(".lunarMap");function e(){n.style.setProperty("--u",50+Ni.lon/3.6+"%"),n.style.setProperty("--v",50-Ni.lat/1.8+"%"),ie("coordinates").textContent=ze("选址　"+Ni.coords)}e(),n.onclick=t=>{if(t.target!==n)return;const i=n.getBoundingClientRect();Ni=Ic(90-180*(t.clientY-i.top)/i.height,360*(t.clientX-i.left)/i.width-180),e()},ie("randomPoint").onclick=()=>{qm(),e()},ie("choosePoint").onclick=()=>za(Ni),Bi.forEach((t,i)=>{document.querySelector('[data-pin="'+i+'"]').onclick=()=>za(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>za(t)})}function za(n){Kn(ce.moon,n.custom?n:n.id)}let ri=null,Fu=!1;const Xn=new Mt(new dn(460,32,20),new Rt({color:66317,transparent:!0,side:Yt,depthWrite:!1}));Xn.renderOrder=92;function eM(n,e,t){const i=new zt;Cn.add(i,Xn);const r=n?Ly(i,oi,n,kn):Ty(i,e),s=e==="pale"?140:680,a=Nr.children.filter(_=>_.isLight).map(_=>[_,_.intensity]);function o(_){const S=new Set;return _.traverse(d=>{d.isGroup&&(d.renderOrder=100),d.material&&(d.material.transparent=!0,S.add(d.material))}),S}const l=n&&o(i);if(!n)for(const _ of i.children)_.renderOrder=100;let c,u;t&&(c=new zt,c.add(t.group,t.sky),Cn.add(c),u=o(c));function h(){t&&(t.dispose(),c.removeFromParent(),t=u=c=null,oi.shadowMap.enabled=!0)}function m(_){if(n){const d=t?1-Se.smootherstep(_,.13,.35):0;if(t){const w=Se.smoothstep(_,0,.41);c.position.set(0,-44*w,-82*w);for(const E of u)E.opacity=d;d||h()}const p=Se.smootherstep(_,.47,.74);i.visible=p>0;const x=1-Se.smoothstep(_,.42,1),g=-44*x**2,v=-110*x**2,M=Te.route;if(M?.landing){const w=M.duration*(_-M.landing.last);if(w>0){const E=Math.hypot(g-i.position.y,v-i.position.z)/w/1e3;Te.speed=Se.lerp(Te.speed,E,p)}M.landing.last=_,M.landing.altitude=r.altitude-g}i.position.set(0,g,v);for(const[w,E]of a)w.intensity=E*(1-p-d);for(const w of l)w.opacity=p;Xn.material.opacity=d+Se.smoothstep(_,.53,.74),Xn.visible=p+d>0,Xn.scale.setScalar(11),Xn.material.depthFunc=Ba,Xn.material.depthWrite=!0;return}const S=Se.smoothstep(_,.37,1);i.visible=S>0,i.position.z=-s*(1-S)**2,Xn.material.opacity=Se.smoothstep(_,.43,.82),r.update(0),e==="pale"&&(ie("aim").hidden=!0)}function f(_){if(h(),n){Xn.visible=!0,Xn.scale.setScalar(1),Xn.material.depthFunc=Lr,Xn.material.depthWrite=!1;for(const S of l)S.transparent=!1,S.opacity=1;i.traverse(S=>{S.isGroup&&(S.renderOrder=0)})}for(const[S,d]of a)S.intensity=d;return _?r.dispose():Cn.add(...i.children.slice()),Cn.remove(i,Xn),ri=null,ie("aim").hidden=!1,r}return m(0),{approach:m,finish:f,site:n}}function af(n=!1){ri?.finish(!0),!(!je&&!qt)&&(qt?.dispose(),qt=null,ah=-1,ie("aim").hidden=!1,n||je?.dispose(),je=null,Nr.visible=!0,Cn.background=Nr.background,sa="")}const Ws=new Set;try{for(const n of JSON.parse(localStorage.getItem("starflight.visited"))||[])ce[n]&&Ws.add(n)}catch{}function tM(n){if(!Ws.has(n.id)){Ws.add(n.id);try{localStorage.setItem("starflight.visited",JSON.stringify([...Ws]))}catch{}}}function jm(){de.active||(oi.render(Cn,_t),na.toBlob(n=>{if(!n)return Pr("照片保存失败");const e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="starflight-"+(je?.site.id||dt.id)+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4),Pr("照片已保存")},"image/png"))}function po(){let n='<small>STAR ATLAS</small><h2>星图导航</h2><p id="explored">'+ze("已到访")+" "+Ws.size+" / "+$t.length+'</p><input id="search" type="search" autocomplete="off" aria-label="'+ze("搜索地点")+'" placeholder="'+ze("搜索地点")+'"><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+sf(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,i]of rc.entries()){n+="<h3>"+i+"</h3>";for(const r of $t.filter(s=>s.section===t))n+='<button class="row" data-id="'+r.id+'"><i class="orb" style="--dot:'+zc(r)+'"></i>'+r.name+(Ws.has(r.id)?'<em class="seen" title="'+ze("已到访")+'">✓</em>':"")+"<span>"+Zn(r.d)+"</span> ›</button>"}hr(n),ie("guidebook").onclick=Ym;const e=[...document.querySelectorAll(".row")];ie("search").oninput=t=>{const i=t.target.value.trim().toLowerCase();for(const r of e){const s=ce[r.dataset.id];r.hidden=!!i&&![s.name,ze(s.name),ze(s.kind),s.id].some(a=>a.toLowerCase().includes(i))}for(const r of ie("content").querySelectorAll(".quick,#guidebook"))r.hidden=!!i;for(const r of ie("content").querySelectorAll("h3")){let s=r.nextElementSibling;for(;s?.classList.contains("row")&&s.hidden;)s=s.nextElementSibling;r.hidden=!s?.classList.contains("row")}},ie("search").onkeydown=t=>{t.key==="Enter"&&e.find(i=>!i.hidden)?.click(),t.key!=="Escape"&&t.stopPropagation()};for(const t of document.querySelectorAll(".row"))t.onclick=()=>of(ce[t.dataset.id])}function nM(n){const e=Hy(n.id);return e.length?'<dl class="facts">'+e.map(([t,i])=>"<div><dt>"+t+"</dt><dd>"+i+"</dd></div>").join("")+"</dl>":""}function of(n){hr('<button class="back">‹ 星图导航</button><small>'+n.kind+"</small><h2>"+n.name+"</h2><p>"+n.info+"</p>"+nM(n)+sf(io(n))+"<h3>距目标中心</h3>"+Zn(n.d)+(Gs(n)?"<h3>参考半径</h3>"+Zn(n.r):"")+'<button id="go" class="primary">'+nf(rf.map)+"飞往"+n.name+'</button><button id="look" class="secondary">对准目标</button>');const e=document.createElement("div");e.id="portrait",document.querySelector(".back").after(e),zm(n.id,t=>e.replaceChildren(t)),document.querySelector(".back").onclick=po,ie("go").onclick=()=>Kn(n),ie("look").onclick=()=>{li(),af(),Si(),zi=n,_t.lookAt(n.delta),Cr=!0,ie("labels").classList.add("active")}}function iM(){if(!ci.startsWith("zh")){hr('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 P · 拍照　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),ie("home").onclick=()=>Kn(ce.station);return}hr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率，P 保存当前画面。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手握拳拖动转向，左手捏合选取标注，金色箭头可直接飞往。悬停后在胸前翻掌朝上一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),ie("home").onclick=()=>Kn(ce.station)}let zd;function Pr(n){ie("message").textContent=ze(n),ie("message").hidden=!1,clearTimeout(zd),zd=setTimeout(()=>ie("message").hidden=!0,4e3)}let ct=-1,oh=-1,Jn=!1,si=0,cn=0,jr=0,bi=!1,no=0;const nl=Math.ceil(Xt.length/5);try{const n=localStorage.getItem("starflight.route8");cn=Number(n)||0,bi=n!=null&&!!Xt[cn]}catch{}(!Number.isInteger(cn)||!Xt[cn])&&(cn=0);function rM(n){cn=n;try{localStorage.setItem("starflight.route8",String(n))}catch{}}function _i(n){Si(),ct=n-1,kc()}function Ym(){hr("<small>STARFLIGHT   /   "+Xt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(cn+1)+" 站 · "+hs[cn][0]+"</button>"+hs.map(([n],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+n+"<span>›</span></button>").join("")),ie("resumeTour").onclick=()=>_i(cn);for(const n of document.querySelectorAll("[data-leg]"))n.onclick=()=>_i(+n.dataset.leg)}function lf(){ie("tour").textContent=ze(bi?"继续漫游 · "+(cn+1):"自动漫游")}function Od(){return bi&&!_n.lengthSq()&&de.source==="controller"&&Dn<no&&!Te.route}function Zm(){if(ct>=0){ra();return}if(bi){_i(cn);return}dt===ce.station&&!Te.cabin&&!Te.route&&ds("cabin")}lf();function Jm(){no=0,ct>=0&&(bi=!0,je&&(je.guided=0,je.rise=null)),lf(),ct=-1,Jn=!1,si=0,ie("journey").hidden=!0,ie("tour").hidden=!1}function ra(){Jn=!Jn,ie("pause").textContent=ze(Jn?"继续":"暂停")}function cf(){je.guided=0,je.rise=0,je.earthrise(0)}function kc(){if(ct+1===Xt.length){li(),bi=!1,cn=0,no=0,lf(),qt?.mode==="horizon"&&(hf=Dn+5);try{localStorage.removeItem("starflight.route8")}catch{}return}Jn&&ra();const[n,e,t]=Xt[++ct];rM(ct),bi=!1,no=0;const i=ce[n];ie("journey").hidden=!1,ie("tour").hidden=!0,ie("stage").textContent=ct+1+" / "+Xt.length+"　"+hs[ct][0],ie("caption").textContent=hs[ct][1],ie("skip").textContent=ze(ct===Xt.length-1?"完成":"下一站"),ie("pause").textContent=ze("暂停"),si=0,oh=-1,t==="rise"&&je?.site.id==="ce3"&&!Te.route?(ie("caption").textContent=e,cf(),si=Xt[ct][3],ie("special").replaceChildren(),sa=""):ct===0&&dt===i&&i.d<.08&&!Te.route&&!Te.cabin?(ie("special").replaceChildren(),sa="",zi=i,si=Xt[0][3],ie("caption").textContent=e):Kn(i,t,!0)}ie("tour").onclick=()=>_i(bi?cn:0);ie("prev").onclick=()=>_i(Math.max(0,ct-1));ie("legs").onclick=Ym;ie("pause").onclick=ra;ie("leaveTour").onclick=li;ie("skip").onclick=kc;function li(){ri?.finish(!0),Jm(),Te.route=null,Te.stopMotion(),ie("path").hidden=!0}const il=n=>Math.atan2(Math.sin(n),Math.cos(n)),zu=n=>Math.atan2(-n.x,-n.z),Ou=n=>Math.atan2(n.y,Math.hypot(n.x,n.z));function sM(n){const e=n.end.clone().normalize().negate(),t=n.dock||!n.target.d?e:n.target.delta,i=de.active?de.roomYaw:0,r=de.active?il(zu(de.roomLook)-i):0,s=de.active?Ou(de.roomLook):0,a=_t.rotation.y+(de.active?de.turn:0),o=de.active?de.pitch:_t.rotation.x,l=zu(t),c=Ou(t),u=zu(e),h=Ou(e),m=il(u-a-r),f=h-s-o,_=il(l-a-r-m*.5);n.turn={yaw:a,pitch:o,room:i,recenter:r,tilt:s,dy:m,dp:f,start:l,lift:c,bend:_,sweep:il(u-l),rise:h-c},n.dock||(n.sight=t.clone().normalize()),n.duration=Math.max(n.duration,3.3+Math.abs(m)*1.37),de.active&&(_t.rotation.y=a,de.turn=0)}function aM(n){const e=n.turn,t=Se.smootherstep(n.p,0,.46),i=e.start+e.sweep*t,r=e.lift+e.rise*t;n.sight?.set(-Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r));const s=.38*t*(1-t),a=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let o=e.pitch+(e.dp+(n.target===ce.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(n.landing){const l=Se.smoothstep(n.p,.34,.64),c=Se.smoothstep(n.p,.64,1);o+=l*Se.lerp(-.26,n.landing.pitch,c)}_t.rotation.set(de.active?0:o,a,0),de.active&&(de.roomYaw=e.room+e.recenter*t,de.pitch+=o-(e.lastPitch??e.pitch),e.lastPitch=o)}function Kn(n,e=!1,t=!1){t||Jm(),n===ce.voyager&&xm();const i=e?.custom?e:Bi.find(u=>u.id===(e==="rise"?"ce3":e)),r=i&&je;af(!!r),Si(),ia(),zi=n,Rn?.cue("launch");const s=Te.cabin&&e!=="cabin",a=e==="cabin"&&(n.d>=.15||Te.stationLocal.z<.00902&&!Te.cabin),o=s||a?[n,e,t]:null;o&&(n=ce.station,e=s?"undock":!1),Te.goto(n,e),hh=Dn+1.5;const l=Te.route;l.next=o,l.guided=t,Te.stopMotion(),sM(l);const c=o?null:i;(c||e==="pale"||n===ce.horizon)&&(ri=eM(c,e==="pale"?"pale":"horizon",r),l.duration=Math.max(c?8.4:5.8,l.duration),c&&(l.landing={pitch:e==="rise"?.08:c.custom?-.31:c.china?-.063:.045,start:r?.9:Math.min(.99,n.r/n.d),last:0,transfer:r?$h(r.location,c).km:0})),fl.prepare(n,e,Te.route),c&&(n.obj.userData.focus=[.5+c.lon/360,.5+c.lat/180]),ie("path").hidden=t,ie("target").textContent=ze("飞往 "+(c?.name||n.name)),ie("special").replaceChildren(),sa=""}function lh(n){if(n.id==="tri"){const e=n.obj.userData;e.start=e.start==null?Dn:null,e.start!=null&&(Rn?.cue("unfold"),de.pulse(.35,140)),Pr(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(n.id==="voyager"){if(de.active){Kn(n,!0);return}hr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),ie("zoom").onclick=()=>Kn(n,!0),ie("ping").onclick=()=>$m(ie("answer"))}}let Km="";function $m(n){const e=i=>{Km=i,n?n.textContent=ze(i):Pr(i)};e("上行信号已发送 · 等待模拟回波…");const t=Zn(ce.voyager.d);ce.voyager.obj?.userData.ping?.(Dn),de.pulse(.22,35),Rn?.cue("ping"),setTimeout(()=>{e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),de.pulse(.18,28)},1450)}let ch="",sa="";function Qm(){const n=dt,e=je?.site;if(Te.route?.landing&&Te.route.p>=.65?(ie("region").textContent=ze(ce.moon.name),ie("place").textContent=ze(ri.site.name),ie("meta").textContent=ze("高度 "+Te.route.landing.altitude.toFixed(1)+" m")):e?(ie("region").textContent=ze(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),ie("place").textContent=ze(e.name),ie("meta").textContent=ze(e.coords+" · 高度 "+je.altitude.toFixed(1)+" m"+(cc?" · "+ch:""))):(ie("region").textContent=ze(rc[n.section]+"  /  "+n.kind),ie("place").textContent=ze(Te.cabin?"天和核心舱":n.name),ie("meta").textContent=ze((n.id==="station"?"轨道高度 "+Zn(ce.earth.d-ce.earth.r):Gs(n)?"距表面 "+Zn(Math.max(0,n.d-n.r)):"距中心 "+Zn(n.d))+(cc?" · "+ch:""))),!Te.route){const i=ct<0&&!Te.speed?e?.id||(Te.cabin?"home":n.id):"";if(sa!==i){if(sa=i,ie("special").replaceChildren(),i)for(const r of io(n)){const s=document.createElement("button");s.textContent=ze(e&&r==="landing"?"月面路标":xi[r][0]),s.onclick=()=>ds(r),ie("special").append(s)}if(i==="voyager"||i==="tri"){const r=document.createElement("button");if(r.textContent=ze(i==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>lh(n),ie("special").append(r),i==="tri"){const s=document.createElement("button");s.textContent=ze("从轨道看"),s.onclick=()=>ds("outside"),ie("special").append(s)}}}}}let sn="main",uf=0,uh=!1,Di=null,ku=0,Yr=0;const Pi=n=>()=>{sn=n},kd=n=>()=>{uf=$t.indexOf(n),sn="info"},rn=n=>()=>{uh=!0,n()},xn=n=>n==="landing"?["月面着陆",Pi("landing")]:[xi[n][0],rn(()=>ds(n))],io=n=>({station:[Te.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:je?["landing","reset","orbit",...je.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[n.id]||[];let Oa=!1,Kt=-1,nr=0,hf=0;function Bd(n){Oa=!1,n?ct<0?_i(0):Jn&&ra():(li(),Kt=0,nr=0)}const e0=.24;function oM(n){if(Kt<0||Kt>=2||de.menu)return;nr=de.thrust>0&&(de.source!=="controller"||!de.stickFlight)&&(!Kt||de.grip)?nr+n:Math.max(0,nr-n),nr>=e0&&(Kt++,nr=0,Rn?.cue("arrive"))}const ff="这里可以循环飞行。要离开，请从星图选择目的地。";function t0(){if(Kt<0)return qt?.mode==="horizon"&&Dn<hf?{title:dt.name,hint:ff}:null;const e=de.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(Kt+1)+" / 3",hint:e[Kt],progress:Kt<2?nr/e0:null}}function lM(){const n=$t[uf],e=f=>Array.from({length:9},(_,S)=>f[S]||["",()=>{}]),t=["主菜单",Pi("main")],i=["星图导航",Pi("groups")],r=["操作帮助",Pi("help")],s=["飞行设置",Pi("settings")],a=je?xn("orbit"):["本站介绍",kd(dt)],o=dt.id==="tri"?[["展开 / 收回",rn(()=>lh(dt))],xn("outside")]:dt.id==="voyager"?[["近看唱片",rn(()=>lh(dt))],["模拟通信",()=>$m()],xn("pale")]:io(dt).map(xn),l=de.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达":"右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航",u=(f,_,S,d=!1)=>{const p=d?n:je?.site||dt;return{title:f,hint:_,actions:e(S),article:d,object:p,color:zc(p.coords?ce.moon:p),portrait:zm(p.coords?"moon":p.id),range:p.coords||Zn(p.d)}};if(Oa)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",rn(()=>Bd(!0))],["自由活动",rn(()=>Bd(!1))]])};if(sn==="practice"||sn==="graduated"){const f=sn==="graduated",_=()=>{Kt=-1,nr=0};return u(f?"教学完成":"飞行教学",f?"从星图选择目的地，点「飞往目标」即可出发。":t0().hint,[[f?"开始探索":"继续练习",rn(()=>{f&&_()})],f?["星图导航",()=>{_(),sn="groups"}]:["跳过教学",rn(_)],["重新练习",rn(()=>{Kt=0,nr=0})]])}const h=["自动漫游",()=>{jr=Math.floor(cn/5),sn="journey"}],m=bi?["继续漫游 · "+(cn+1),rn(()=>_i(cn))]:h;if(sn==="journey"){const f=jr*5,S=hs.slice(f,f+5).map(([d],p)=>[f+p+1+" · "+d,rn(()=>_i(f+p))]);for(;S.length<5;)S.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(jr+1)+" / "+nl,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[bi||cn?"继续第 "+(cn+1)+" 站":"从天宫出发",rn(()=>_i(cn))],...S,["上一页",()=>jr=(jr+nl-1)%nl],t,["下一页",()=>jr=(jr+1)%nl]])}if(sn==="chart"){const f=$2();return{...u("自由选址  /  "+Ni.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Ni=Ic(90-de.mapY*180,de.mapX*360-180)}],null,null,null,null,null,["在此着陆",rn(()=>za(Ni))],["随机选址",qm],["月面路标",Pi("landing")]]),chart:f}}if(sn==="landing")return u(je?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...Bi.map(f=>[f.name+(je?`
`+$h(je.location,f).text:""),rn(()=>za(f))]),["自由选址",Pi("chart")]]);if(sn==="groups")return u("星图导航   /   "+$t.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...rc.map((f,_)=>[f,()=>{ku=_,Yr=0,sn="catalog"}]),xn("system"),xn("galaxy"),xn("core"),t]);if(sn==="catalog"){const f=$t.filter(_=>_.section===ku);return u(rc[ku]+"  /  "+(1+Yr/6)+" · "+Math.ceil(f.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(f.slice(Yr,Yr+6).map(_=>[_.name,kd(_)])).slice(0,6),i,f.length>6?[Yr?"上一页":"下一页",()=>{Yr=Yr?0:6}]:r,t])}return sn==="info"?u(n.name+"  /  "+n.kind+"  ·  "+Zn(n.d),n.info,[["飞往目标",rn(()=>Kn(n))],i,t,...n===dt?o:io(n).map(xn)],!0):sn==="settings"?{...u("自转与公转   "+(yn.rate?"":"暂停 · ")+On.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>On.nudge(-1)],["滑杆",()=>On.set(de.fraction)],["+",()=>On.nudge(1)],[yn.rate?"暂停运转":"继续运转",()=>On.pause()],["恢复 1×",()=>On.set(.5)],t,["推力 ÷ 10",()=>is(Number(ie("power").value)-1)],["背包 ×"+Number(Te.throttle.toPrecision(2))+`
重置为 1×`,()=>is(0)],["推力 × 10",()=>is(Number(ie("power").value)+1)]]),slider:On.fraction}:sn==="help"?u("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[i,h,s,[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody],[Cr?"关闭标注":"开启标注",Wm],t,[ts?"关闭声音":"开启声音",Xm],xn("rings"),[Hm(kn.mode).replace(" · ",`
`),K2]]):qt?.mode==="horizon"?u(dt.name,ff,[i,h,s,a,r,ct>=0?[Jn?"继续":"暂停",rn(ra)]:[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody]]):sn==="leave"&&ct>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Pi("main")],null,null,null,null,null,["自由飞行",rn(li)]]):ct>=0?u("自动漫游  "+(ct+1)+" / "+Xt.length,Xt[ct][1],[[Jn?"继续":"暂停",rn(ra)],[ct===Xt.length-1?"完成":"下一站",rn(kc)],["自由飞行",l?rn(li):Pi("leave")],["行程目录",h[1]],["重游本站",rn(()=>_i(ct))],s,i,a,r]):je?u("月面漫游  /  "+je.site.kind+" · "+(je.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[i,["月面路标",Pi("landing")],xn("orbit"),xn("reset"),r,s,m,h,je.site.id==="ce3"?xn("rise"):xn("system")]):u("星图导航  /  "+(Te.cabin?"天和核心舱":dt.name),dt.id==="voyager"&&Km||c,[i,a,r,o[0]||xn("system"),o[1]||xn("galaxy"),dt.id==="milky"?xn("arm"):dt.id==="moon"?xn("earthMoon"):xn("landing"),Te.route?["停止航行",rn(li)]:m,s,[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody]])}const dl=C2(),de=H2(fy,oi,Cn,_t,{aimLimit:Math.abs(Rm),entryParent:document.querySelector("header"),practising:()=>Kt===0||Kt===1,title:"星海漫游",atlas:!0,seal:!1,gloves:dl,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",po],["速度",()=>{}],["互动",()=>{}]],choosing:()=>Oa,guided:()=>Kt===2||ct>=0&&qt?.mode!=="horizon",page:lM,feedback:()=>Rn?.cue("click"),menuOpen:()=>{sn=Kt===2?"graduated":Kt>=0?"practice":"main",Kt===2&&(Kt=-1)},dismiss:()=>{const n=uh;return uh=!1,n},enter:()=>{Oc(),Si(),ia(),Oa=!0,sn="main",ie("hud").hidden=!0},leave:()=>{Oa=!1,Kt=-1,ie("hud").hidden=!1,Nc()},release:ia,quality:kn,watch:Y2}),n0=[];for(let n=-12;n<=12;n++){const e=document.createElement("i");n%3===0&&(e.className="major"),ie("ticks").append(e),n0.push(e)}for(const n of $t){const e=document.createElement("button");e.style.setProperty("--dot",zc(n)),e.innerHTML="<i></i>"+ze(n.name)+"<small></small>",e.onclick=()=>of(n),e.hidden=!0,n.tag=e,ie("markers").append(e)}function cM(n){const e=en(512,104,i=>{i.fillStyle="#05121ecc",i.beginPath(),i.roundRect(0,0,512,104,32),i.fill(),i.fillStyle=zc(n),i.beginPath(),i.arc(47,52,12,0,Math.PI*2),i.fill(),i.fillStyle="white",i.font="600 57px system-ui",i.textBaseline="middle",i.fillText(ze(n.name),84,52,411)}),t=new Mt(new fn(1,1),new Rt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,Cn.add(t),n.sprite=t}const uM=P2(Cn,_t,ds);let uc;const ba=J(),Wn=J(),Zr=[],Vd=new Fn;function Hd(){const n=Di;Zr.length=0,Di=null;let e=1/0,t=1/0;for(const s of $t)s.wasShown=s.show,s.show=!1;const i=de.active&&de.source==="controller";if(!qt&&!je&&i&&de.trackingLabel&&!Te.cabin){for(const s of $t){if(!s.obj?.visible||s.id==="milky"&&ce.sun.d<Vt*18e3)continue;Wn.subVectors(s.obj.position,de.rayOrigin);const a=s.obj.scale.x*(s.id==="station"||s.id==="voyager"?s.r*1e3:1),o=Wn.dot(de.rayDirection),l=Wn.lengthSq()-o*o;if(o<=0||l>a*a)continue;const c=o-Math.sqrt(a*a-l),u=c*s.d/s.obj.position.length();c>0&&u<t&&(Di=s,e=c,t=u)}Di&&(e=Math.min(3,e))}if(ct<0&&!qt&&!je&&!i&&Cr&&!Te.cabin&&!Te.speed&&!Te.route&&ce.voyager.d>.0025){const s=ce.sun.d>Vt*14e3,a=s?[zi,dt,ce.hole,...$t]:[zi,dt,ce.moon,ce.sun,ce.earth,...$t];Vd.copy(_t.quaternion).invert();for(const o of a)if(!(!o||o.show||!o.d||Zr.length>=3)&&!(s&&o.id==="sun")&&!(o===dt&&o.d/o.r<1.45)&&!(dt===ce.station&&o!==dt&&o.r/o.d<.04)&&!((dt.id==="tri"||dt.id==="voyager")&&o!==dt)&&!(o===dt&&dt.id==="tri")&&!(Math.abs(ce.sun.delta.y)>14e5&&ce.sun.d<8e7&&o!==ce.sun)&&!(o!==dt&&o!==zi&&(s&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>Vt*1e3&&dt.section<4&&!s||o.section===3&&o.id!=="voyager"&&ce.sun.d<cl*60||o.section===2&&o.kind==="卫星"&&o.d>cl*.3||o.d>cl*6&&o.r/o.d<1e-6&&dt.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(Wn.copy(o.delta).normalize(),!$t.some(l=>l!==o&&Gs(l)&&l.obj?.visible&&l.d<o.d&&l.delta.dot(Wn)>l.d*Math.sqrt(Math.max(0,1-(l.angularRadius??l.r/l.d)**2)))))if(de.active){if(o!==zi&&o!==dt&&Wn.dot(de.rayDirection)<.98||(o===dt&&(Wn.y+=.37),Wn.normalize(),de.menu||Wn.dot(de.look)<(o.wasShown?.28:.37))||Zr.some(u=>u.dot(Wn)>(o.wasShown?.976:.97)))continue;o.sprite||cM(o);const l=o.sprite;l.position.copy(Wn).multiplyScalar(3).add(de.head),l.lookAt(de.head);const c=sh(l,de.rayOrigin,de.rayDirection,o===n?.009:0);de.trackingLabel&&c<e&&(Di=o,e=c),o.show=!0,Zr.push(Wn.clone())}else{if(ba.copy(Wn).applyQuaternion(Vd),ba.z>=0)continue;ba.applyMatrix4(_t.projectionMatrix);let l=innerWidth*(.5+ba.x*.5)+21,c=innerHeight*(.5-ba.y*.5)-48;(o===dt||o.d<o.r*5)&&(l+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const u=innerWidth<690?113:184;if(l<26||c<88||l>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(l=Math.min(l,innerWidth-u),Zr.some(f=>Math.abs(f.x-l)<202&&Math.abs(f.y-c)<55))||Zr.length>=(innerWidth<690?3:6))continue;Zr.push({x:l,y:c}),o.show=!0,o.tag.style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=o.tag.lastChild,m=ze(Zn(o.d));h.textContent!==m&&(h.textContent=m)}}Di&&de.placeCursor(e);const r=Cr&&ct<0&&!qt&&!je&&!Te.cabin&&!Te.speed&&!Te.route&&!de.menu&&Kt<0;uc=uM(r?dt:null,de),uc&&(Di=null);for(const s of $t)s.sprite&&(s.sprite.visible=de.active&&s.show,s.sprite.material.color.setHex(s===Di?8781789:16777215)),de.active||(s.tag.hidden=!s.show)}let hh=0,Bu=0,Gd=0,Wd=0,Vu=0,rl=0,Hu=0;const _n=J(),hM=J(1,0,0);function i0(){const n=Te.speed;ie("speed").textContent=ze(Em(Jn?0:n));const e=zi||dt,{angle:t,behind:i,aligned:r}=Tm(Te.route?.sight||e.delta,_t.quaternion),s=ie("pointer");s.hidden=!!ri||!!qt||!!je||r||!Cr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=ze(e.name+(i?" · 身后":""))),ie("state").textContent=ze(je?.descent?"着陆中":Jn?"暂停":!Te.route&&!n&&dt.id==="voyager"?"跟飞":Am(Te));const a=(-_t.rotation.y*180/Math.PI%360+360)%360;if(ie("bearing").textContent=String(Math.round(a)%360).padStart(3,"0")+"°",n0.forEach((l,c)=>l.style.left=50+(c-12-a%15/5)*5+"%"),Te.route){const{p:l,duration:c,target:u}=Te.route;document.querySelector("progress").value=l,ie("eta").textContent=ze("剩余")+" "+Math.max(1,Math.ceil((1-l)*c))+" s · "+ze(Zn(u.d))}if(ct>=0){const l=Xt[ct][3]||7,c=!Te.route&&si>0?Math.max(0,Math.min(100,(1-si/l)*100)):0;ie("dwellBar").style.setProperty("--dwell",c.toFixed(1)+"%"),ie("prev").disabled=ct<=0}const o=!de.active&&(!!Ar||Te.speed>0||!!_n.lengthSq())&&ct<0&&!Te.route;ie("aim").classList.toggle("idle",!o),Qm()}function r0(n,e){if(de.active&&!de.begin(n,e))return;de.active&&de.governor?.sample(n-Bu,Dn<hh);const t=Math.min(.05,Math.max(0,(n-Bu)/1e3));if(Bu=n,Dn+=t,rl++,n-Vu>=1200){const u=rl*1e3/(n-Vu);ch=Math.round(u)+" FPS",!de.active&&u<49&&rl>10&&hl>.8&&!document.hidden?++Hu>=2&&(hl=Math.max(.8,hl*.85),Nc(),Hu=0):Hu=0,Vu=n,rl=0}if(de.active)de.stickFlight?_n.set(de.steer,0,-de.thrust).applyQuaternion(de.suitRotation):_n.copy(de.rayDirection).multiplyScalar(de.thrust),Hd(),ct>=0&&qt?.mode!=="horizon"&&de.source!=="controller"&&_n.setScalar(0),oM(t),Kt>=0?(de.pressed&&de.source==="controller"&&de.openMenu(),Kt===2||de.menu?_n.setScalar(0):_n.multiplyScalar(.16)):de.quick&&(ct>=0||!bi||Od())?(Zm(),_n.setScalar(0)):de.pressed&&uc?(_n.setScalar(0),ds(uc)):de.pressed&&(Di||de.source==="controller")&&(uf=$t.indexOf(Di||dt),_n.setScalar(0),de.openMenu(),sn=je?"main":"info");else{const u=h=>Number(Ii.has("Key"+h));_n.set(u("D")-u("A"),0,u("S")-u("W")-Number(Fc)).applyQuaternion(_t.quaternion),_n.y+=u("E")-u("Q")}Fu&&(_n.lengthSq()?_n.setScalar(0):Fu=!1);const i=qt?.mode==="horizon";if(_n.lengthSq()&&!i){if(Te.route||ct>=0){const u=ct>=0&&de.active&&de.source==="controller";li(),u&&(no=Dn+6)}qt&&af()}const r=!de.menu&&!Jn&&ie("panel").hidden&&(de.active||!document.hidden),s=de.active?de.menu&&sn==="settings":!ie("panel").hidden&&!!ie("orbitRate");if(!je&&!qt&&(r||s&&!Jn&&!Te.route)&&Te.tick(t),r&&ct>=0&&!Te.route&&(si-=t)<=0&&kc(),ct>=0&&!Te.route&&oh!==ct&&si>0&&si<=Xt[ct][3]/2){oh=ct;const u=ky(ct);u&&(ie("caption").textContent=u)}if(Te.route&&r){const u=Te.route,h=u.detail,m=Te.cruise(t);if(u.landing?.transfer&&(Te.speed=u.landing.transfer*6*u.p*(1-u.p)/u.duration),aM(u),ri?.approach(u.p),m&&u.next){Kn(...u.next),de.active&&de.draw();return}if(m){Rn?.cue("arrive"),hh=Dn+1.5,dt=m,zi=m,tM(m),ct>=0&&(ie("caption").textContent=Xt[ct][1],si=Xt[ct][3],m===ce.tri&&(m.obj.userData.start=Dn,Rn?.cue("unfold"),de.pulse(.35,140))),ie("path").hidden=!0,(h==="pale"||m===ce.horizon)&&(qt=ri.finish(!1),ie("aim").hidden=!0,Nr.visible=!1,Cn.background=new rt(66317));const f=h?.custom?h:Bi.find(_=>_.id===(h==="rise"?"ce3":h));f&&(je=ri.finish(!1),Nr.visible=!1,Cn.background=new rt(66054),h==="rise"&&(je.descent=0,je.eye.set(2.86,1.64,8.65),cf()),!de.active&&ct<0&&Pr(f.custom?"自由着陆 · 选择月面路标前往历史任务现场":f.kind+" · "+f.year+" 年任务现场"))}}else if(je){const u=je.descent;r&&ct>=0&&je.rise==null&&(je.guided=(je.guided||0)+t),r&&je.rise!=null&&je.earthrise(je.rise+=t),r&&je.update(t,_n,Te.throttle*(de.grip||Ii.has("ShiftLeft")||Ii.has("ShiftRight")?4:1),de.active),u&&!je.descent&&je.altitude<1.7?(Rn?.cue("touchdown"),de.pulse(.45,85)):je.stepped&&(Rn?.cue("step"),de.pulse(.16,22)),Te.speed=je.speed}else if(i){const u=de.grip||Ii.has("ShiftLeft")||Ii.has("ShiftRight");Te.speed=r?qt.fly(_n,t,Te.throttle*(u?4:1)):0}else r&&Te.move(_n,t,de.grip||Ii.has("ShiftLeft")||Ii.has("ShiftRight"))==="board"&&(Fu=!0,Kn(ce.station,"cabin"));if(qt){const u=qt.update(r?t:0);if(qt.mode==="horizon"&&u!==ah){ah=u;const h=u<0?Xt.at(-1)[1]:qd(Xt.length+u,Ey[u]);ct>=0?ie("caption").textContent=h:u<0&&!qt.helpShown?(qt.helpShown=!0,hf=Dn+5,de.active||Pr(ff)):u>=0&&!de.active&&Pr(h)}}!je&&!qt&&!Te.route&&Te.speed>0&&dt.d>dt.r*5&&dt!==Te.nearest&&(dt=Te.nearest);const a=Number(r&&Te.speed>0),o=!r||Te.route?.dock?0:Te.route?Math.sin(Te.route.p*Math.PI)**2*(ri?1-Se.smoothstep(Te.route.p,.32,.67):1):a*(.26+.74*Math.min(1,Math.log1p(Te.speed/Qa)*.25));if(Rn?.update(o,Se.smoothstep(ce.hole.r/ce.hole.d,.012,.22)),dl.group.visible=!_t.userData.hideBody&&!de.menu,_t.userData.cabin=Te.cabin,!je&&!qt){fl.update(Dn,de,dl.group,t,a,o,Te.heading,Te.speed,Te.route);for(const u of $t)fl.draw(u,Dn);if(ri?.site){const{p:u,landing:h}=Te.route,m=ce.moon.obj,f=Se.lerp(h.start,.992,Se.smootherstep(u,0,.72)),_=Se.smootherstep(u,.27,.65)+(h.transfer?1-Se.smootherstep(u,.21,.44):0);m.position.setLength(2700).applyAxisAngle(hM,-(Math.asin(f)+.08)*_),m.scale.setScalar(2700*f)}ri&&Te.route?.detail==="pale"&&(ce.voyager.obj.position.y-=10*Se.smoothstep(Te.route.p,.12,.74))}else fl.pose(de,dl.group,a,t);!de.active&&n-Gd>45&&(Hd(),Gd=n),!de.active&&n-Wd>90&&(i0(),Wd=n);const l=Od()?"按下摇杆继续 · "+hs[cn][0]:"",c=ct>=0&&!Te.route&&si>0?Math.max(0,Math.min(1,1-si/(Xt[ct][3]||7))):null;Z2(Dn,de,Te,zi||dt,ct,Jn,ie("caption").textContent,l,t0(),c),de.active?de.draw():oi.render(Cn,_t)}i0();r0(performance.now());ie("startup").hidden=!0;ie("hud").hidden=!1;oi.setAnimationLoop(r0);
