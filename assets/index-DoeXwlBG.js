(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const um={万:"萬",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},Du=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function hm(n){for(const e of n){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(Du.includes(t))return t}return"en"}function fm(){let n;try{n=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return hm([new URLSearchParams(globalThis.location?.search).get("lang"),n,...e].filter(Boolean))}const Oi=fm(),Za=Du.indexOf(Oi)-2,Xr=new Map;function Gl(n){for(const e of n.trim().split(`
`)){const[t,...i]=e.split("|");if(i.length!==6)throw Error("Translation columns: "+t);Xr.set(t,i[Za]||i[0])}}Gl(`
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
注视选项一秒，或捏合确认|Look at a mode for 1 s or pinch|Mira una opción 1 s o pellizca|Fixez un mode 1 s ou pincez|1 s ansehen oder Finger zusammenführen|1秒間見つめるか、ピンチで決定|1초간 바라보거나 손가락을 맞대세요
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
右手向前伸，掌心朝下，食指指向前方。放下手悬停。|Point ahead with your right hand, palm down. Lower it to stop.|Apunta con la derecha, palma abajo. Bájala para parar.|Pointez de la main droite, paume vers le bas. Baissez-la pour arrêter.|Rechts nach vorn zeigen, Handfläche unten. Zum Stoppen senken.|右手のひらを下にして、人差し指を前へ。手を下げると停止。|오른손 손바닥을 아래로 향하고 검지로 앞을 가리키세요. 내리면 멈춥니다.
右手继续指向前方，同时抬起左手加速。|Keep pointing with your right hand. Raise your left to boost.|Sigue apuntando y levanta la izquierda para acelerar.|Continuez à pointer et levez la main gauche pour accélérer.|Rechts weiter zeigen. Linke Hand heben zum Beschleunigen.|右手で前を指したまま、左手も上げて加速。|오른손으로 계속 가리키며 왼손도 들어 가속하세요.
放下右手，摊开手掌朝上保持一秒，打开控制面板。|Lower your right hand. Hold an open palm up for 1 s for the panel.|Baja la derecha. Abre la palma hacia arriba 1 s para ver el panel.|Baissez la main droite. Paume ouverte vers le haut 1 s pour le menu.|Rechte Hand senken. Offene Handfläche 1 s nach oben halten.|右手を下ろし、手のひらを上に向けて1秒でパネルを開く。|오른손을 내리고 손바닥을 위로 1초간 펼쳐 패널을 여세요.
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
`);Gl(`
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
`);const dm=`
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
`).map(n=>n.split("|"));function rd(n,e){return Za<0?it(e):dm[n][Za]}Gl(`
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
`);for(const[n,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))Xr.set(n,Xr.get(e));Gl(`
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
`);const pm={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[n,e]of Object.entries(pm))Xr.set(n,e);const Fh=Object.fromEntries(`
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
`).map(n=>{const[e,...t]=n.split("|");return[e,t[Za]]})),mm=new RegExp([...Xr.keys()].sort((n,e)=>e.length-n.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function it(n){return!n||Oi==="zh-CN"||!/[一-鿿]/u.test(n)?n:Oi==="zh-TW"?n.replace(/[一-鿿]/gu,e=>um[e]||e):Xr.get(n)??n.replace(mm,e=>Xr.get(e))}function Wl(n){if(Oi==="zh-CN")return;const e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=it(t.nodeValue)}for(const t of["aria-label","alt"])for(const i of n.querySelectorAll("["+t+"]"))i.setAttribute(t,it(i.getAttribute(t)))}const Xl="180",sd=0,fu=1,od=2,Uu=1,ad=2,Ci=3,tr=0,qt=1,rn=2,Ni=0,Hr=1,Ds=2,du=3,pu=4,Iu=5,vr=100,ld=101,cd=102,ud=103,hd=104,fd=200,Nu=201,dd=202,pd=203,Ja=204,To=205,md=206,gd=207,vd=208,xd=209,_d=210,yd=211,Md=212,Sd=213,bd=214,Ka=0,Ao=1,$a=2,yr=3,Qa=4,el=5,tl=6,nl=7,Fu=0,Ed=1,wd=2,Ki=0,Td=1,Ad=2,Rd=3,Cd=4,Pd=5,Ld=6,Dd=7,zu=300,qr=301,Yr=302,il=303,rl=304,Xo=306,nr=1e3,xr=1001,Ro=1002,Nn=1003,Ud=1004,uo=1005,Pn=1006,Va=1007,Ji=1008,Mi=1009,Ou=1010,Bu=1011,Us=1012,ql=1013,Mr=1014,vi=1015,es=1016,Yl=1017,jl=1018,Is=1020,ku=35902,Vu=35899,Hu=1021,Gu=1022,Yn=1023,Ns=1026,Fs=1027,qo=1028,Zl=1029,Wu=1030,Jl=1031,Kl=1033,po=33776,mo=33777,go=33778,vo=33779,sl=35840,ol=35841,al=35842,ll=35843,cl=36196,ul=37492,hl=37496,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,vl=37813,xl=37814,_l=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,El=37820,wl=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,Ll=36285,Dl=36286,Id=3200,Nd=3201,Xu=0,Fd=1,Yi="",Mn="srgb",jr="srgb-linear",Co="linear",Ct="srgb",Fr=7680,mu=519,zd=512,Od=513,Bd=514,qu=515,kd=516,Vd=517,Hd=518,Gd=519,Ul=35044,Zr=35048,gu="300 es",xi=2e3,Po=2001;class ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zh=1234567;const xo=Math.PI/180,Lo=180/Math.PI;function Fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Yu(n,e){return(n%e+e)%e}function gm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vm(n,e,t){return n!==e?(t-n)/(e-n):0}function _o(n,e,t){return(1-t)*n+t*e}function xm(n,e,t,i){return _o(n,e,1-Math.exp(-t*i))}function _m(n,e=1){return e-Math.abs(Yu(n,e*2)-e)}function ym(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bm(n,e){return n+Math.random()*(e-n)}function Em(n){return n*(.5-Math.random())}function wm(n){n!==void 0&&(zh=n);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(n){return n*xo}function Am(n){return n*Lo}function Rm(n){return(n&n-1)===0&&n!==0}function Cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lm(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:xo,RAD2DEG:Lo,generateUUID:Fi,clamp:ht,euclideanModulo:Yu,mapLinear:gm,inverseLerp:vm,lerp:_o,damp:xm,pingpong:_m,smoothstep:ym,smootherstep:Mm,randInt:Sm,randFloat:bm,randFloatSpread:Em,seededRandom:wm,degToRad:Tm,radToDeg:Am,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:Lm,normalize:Pt,denormalize:mi};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const d=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(h!==_||c!==d||l!==f||u!==m){let g=1-a;const p=c*d+l*f+u*m+h*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),w=Math.atan2(S,p*y);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}const v=a*y;if(c=c*g+d*v,l=l*g+f*v,u=u*g+m*v,h=h*g+_*v,g===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _c=new U,Oh=new Dn;class ct{constructor(e,t,i,r,s,o,a,c,l){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=r[0],g=r[3],p=r[6],y=r[1],x=r[4],v=r[7],S=r[2],w=r[5],b=r[8];return s[0]=o*_+a*y+c*S,s[3]=o*g+a*x+c*w,s[6]=o*p+a*v+c*b,s[1]=l*_+u*y+h*S,s[4]=l*g+u*x+h*w,s[7]=l*p+u*v+h*b,s[2]=d*_+f*y+m*S,s[5]=d*g+f*x+m*w,s[8]=d*p+f*v+m*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,m=t*h+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yc.makeScale(e,t)),this}rotate(e){return this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new ct;function Wd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){const n=Do("canvas");return n.style.display="block",n}const Bh={};function Uo(n){n in Bh||(Bh[n]=!0,console.warn(n))}function Dm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const kh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const n={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ct&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(r.r=As(r.r),r.g=As(r.g),r.b=As(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?Co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jr]:{primaries:e,whitePoint:i,transfer:Co,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const yt=Um();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let os;class qd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{os===void 0&&(os=Do("canvas")),os.width=e.width,os.height=e.height;const r=os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Do("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Im=0;class $l{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Mc(r[o].image)):s.push(Mc(r[o]))}else s=Mc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nm=0;const Sc=new U;class cn extends ts{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=xr,r=xr,s=Pn,o=Ji,a=Yn,c=Mi,l=cn.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Fi(),this.name="",this.source=new $l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=zu;cn.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,i=0,r=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(f+1)/2,S=(p+1)/2,w=(u+d)/4,b=(h+_)/4,R=(m+g)/4;return x>v&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=b/i):v>S?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=R/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=b/s,r=R/s),this.set(i,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new cn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new $l(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr extends Yd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ju extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Er{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(s,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),oa.subVectors(this.max,Js),as.subVectors(e.a,Js),ls.subVectors(e.b,Js),cs.subVectors(e.c,Js),ur.subVectors(ls,as),hr.subVectors(cs,ls),Ar.subVectors(as,cs);let t=[0,-ur.z,ur.y,0,-hr.z,hr.y,0,-Ar.z,Ar.y,ur.z,0,-ur.x,hr.z,0,-hr.x,Ar.z,0,-Ar.x,-ur.y,ur.x,0,-hr.y,hr.x,0,-Ar.y,Ar.x,0];return!bc(t,as,ls,cs,oa)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,as,ls,cs,oa))?!1:(aa.crossVectors(ur,hr),t=[aa.x,aa.y,aa.z],bc(t,as,ls,cs,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new U,new U,new U,new U,new U,new U,new U,new U],ci=new U,sa=new Er,as=new U,ls=new U,cs=new U,ur=new U,hr=new U,Ar=new U,Js=new U,oa=new U,aa=new U,Rr=new U;function bc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Rr.fromArray(n,s);const a=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),c=e.dot(Rr),l=t.dot(Rr),u=i.dot(Rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Fm=new Er,Ks=new U,Ec=new U;class wr{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Fm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const t=Ks.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Ec)),this.expandByPoint(Ks.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gi=new U,wc=new U,la=new U,fr=new U,Tc=new U,ca=new U,Ac=new U;class Ql{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wc.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(wc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=fr.dot(this.direction),c=-fr.dot(la),l=fr.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=s*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(wc).addScaledVector(la,d),f}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),r=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,r,s){Tc.subVectors(t,e),ca.subVectors(i,e),Ac.crossVectors(Tc,ca);let o=this.direction.dot(Ac),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fr.subVectors(this.origin,e);const c=a*this.direction.dot(ca.crossVectors(fr,ca));if(c<0)return null;const l=a*this.direction.dot(Tc.cross(fr));if(l<0||c+l>o)return null;const u=-a*fr.dot(Ac);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,i,r,s,o,a,c,l,u,h,d,f,m,_,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,f,m,_,g)}set(e,t,i,r,s,o,a,c,l,u,h,d,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,m=l*u,_=l*h;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,m=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Om)}lookAt(e,t,i){const r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),dr.crossVectors(i,Vn),dr.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),dr.crossVectors(i,Vn)),dr.normalize(),ua.crossVectors(Vn,dr),r[0]=dr.x,r[4]=ua.x,r[8]=Vn.x,r[1]=dr.y,r[5]=ua.y,r[9]=Vn.y,r[2]=dr.z,r[6]=ua.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],x=i[7],v=i[11],S=i[15],w=r[0],b=r[4],R=r[8],M=r[12],E=r[1],T=r[5],P=r[9],N=r[13],B=r[2],H=r[6],G=r[10],Y=r[14],W=r[3],ce=r[7],Me=r[11],X=r[15];return s[0]=o*w+a*E+c*B+l*W,s[4]=o*b+a*T+c*H+l*ce,s[8]=o*R+a*P+c*G+l*Me,s[12]=o*M+a*N+c*Y+l*X,s[1]=u*w+h*E+d*B+f*W,s[5]=u*b+h*T+d*H+f*ce,s[9]=u*R+h*P+d*G+f*Me,s[13]=u*M+h*N+d*Y+f*X,s[2]=m*w+_*E+g*B+p*W,s[6]=m*b+_*T+g*H+p*ce,s[10]=m*R+_*P+g*G+p*Me,s[14]=m*M+_*N+g*Y+p*X,s[3]=y*w+x*E+v*B+S*W,s[7]=y*b+x*T+v*H+S*ce,s[11]=y*R+x*P+v*G+S*Me,s[15]=y*M+x*N+v*Y+S*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*f-i*c*f)+_*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+g*(+t*l*h-t*a*f-s*o*h+i*o*f+s*a*u-i*l*u)+p*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=h*g*l-_*d*l+_*c*f-a*g*f-h*c*p+a*d*p,x=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,v=u*_*l-m*h*l+m*a*f-o*_*f-u*a*p+o*h*p,S=m*h*c-u*_*c-m*a*d+o*_*d+u*a*g-o*h*g,w=t*y+i*x+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=y*b,e[1]=(_*d*s-h*g*s-_*r*f+i*g*f+h*r*p-i*d*p)*b,e[2]=(a*g*s-_*c*s+_*r*l-i*g*l-a*r*p+i*c*p)*b,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*f-i*c*f)*b,e[4]=x*b,e[5]=(u*g*s-m*d*s+m*r*f-t*g*f-u*r*p+t*d*p)*b,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*b,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*f+t*c*f)*b,e[8]=v*b,e[9]=(m*h*s-u*_*s-m*i*f+t*_*f+u*i*p-t*h*p)*b,e[10]=(o*_*s-m*a*s+m*i*l-t*_*l-o*i*p+t*a*p)*b,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*f-t*a*f)*b,e[12]=S*b,e[13]=(u*_*r-m*h*r+m*i*d-t*_*d-u*i*g+t*h*g)*b,e[14]=(m*a*r-o*_*r-m*i*c+t*_*c+o*i*g-t*a*g)*b,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*b,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,m=s*h,_=o*u,g=o*h,p=a*h,y=c*l,x=c*u,v=c*h,S=i.x,w=i.y,b=i.z;return r[0]=(1-(_+p))*S,r[1]=(f+v)*S,r[2]=(m-x)*S,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(d+p))*w,r[6]=(g+y)*w,r[7]=0,r[8]=(m+x)*b,r[9]=(g-y)*b,r[10]=(1-(d+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=us.set(r[0],r[1],r[2]).length();const o=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ui.copy(this);const l=1/s,u=1/o,h=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=xi,c=!1){const l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let m,_;if(c)m=s/(o-s),_=o*s/(o-s);else if(a===xi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Po)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xi,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r);let m,_;if(c)m=1/(o-s),_=o/(o-s);else if(a===xi)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Po)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const us=new U,ui=new Tt,zm=new U(0,0,0),Om=new U(1,1,1),dr=new U,ua=new U,Vn=new U,Hh=new Tt,Gh=new Dn;class xn{constructor(e=0,t=0,i=0,r=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Zu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bm=0;const Wh=new U,hs=new Dn,Wi=new Tt,ha=new U,$s=new U,km=new U,Vm=new Dn,Xh=new U(1,0,0),qh=new U(0,1,0),Yh=new U(0,0,1),jh={type:"added"},Hm={type:"removed"},fs={type:"childadded",child:null},Rc={type:"childremoved",child:null};class Ft extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new U,t=new xn,i=new Dn,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ct}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Yh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ha.copy(e):ha.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt($s,ha,this.up):Wi.lookAt(ha,$s,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Wi),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ft.DEFAULT_UP=new U(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new U,Xi=new U,Cc=new U,qi=new U,ds=new U,ps=new U,Zh=new U,Pc=new U,Lc=new U,Dc=new U,Uc=new Ht,Ic=new Ht,Nc=new Ht;class qn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),hi.subVectors(e,t),r.cross(hi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){hi.subVectors(r,t),Xi.subVectors(i,t),Cc.subVectors(e,t);const o=hi.dot(hi),a=hi.dot(Xi),c=hi.dot(Cc),l=Xi.dot(Xi),u=Xi.dot(Cc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Uc.setScalar(0),Ic.setScalar(0),Nc.setScalar(0),Uc.fromBufferAttribute(e,t),Ic.fromBufferAttribute(e,i),Nc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Uc,s.x),o.addScaledVector(Ic,s.y),o.addScaledVector(Nc,s.z),o}static isFrontFacing(e,t,i,r){return hi.subVectors(i,t),Xi.subVectors(e,t),hi.cross(Xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),hi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ds.subVectors(r,i),ps.subVectors(s,i),Pc.subVectors(e,i);const c=ds.dot(Pc),l=ps.dot(Pc);if(c<=0&&l<=0)return t.copy(i);Lc.subVectors(e,r);const u=ds.dot(Lc),h=ps.dot(Lc);if(u>=0&&h<=u)return t.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ds,o);Dc.subVectors(e,s);const f=ds.dot(Dc),m=ps.dot(Dc);if(m>=0&&f<=m)return t.copy(s);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ps,a);const g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Zh.subVectors(s,r),a=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(Zh,a);const p=1/(g+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(ds,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=Yu(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Fc(o,s,e+1/3),this.g=Fc(o,s,e),this.b=Fc(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=Zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return yt.workingToColorSpace(yn.copy(this),e),Math.round(ht(yn.r*255,0,255))*65536+Math.round(ht(yn.g*255,0,255))*256+Math.round(ht(yn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(yn.copy(this),t);const i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Mn){yt.workingToColorSpace(yn.copy(this),e);const t=yn.r,i=yn.g,r=yn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(fa);const i=_o(pr.h,fa.h,t),r=_o(pr.s,fa.s,t),s=_o(pr.l,fa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Qe;Qe.NAMES=Zd;let Gm=0;class or extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Hr,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=To,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==To&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nt extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ji=Wm();function Wm(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Xm(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ht(n,-65504,65504),ji.floatView[0]=n;const e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function qm(n){const e=n>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(n&1023)]+ji.exponentTable[e],ji.floatView[0]}class Jd{static toHalfFloat(e){return Xm(e)}static fromHalfFloat(e){return qm(e)}}const en=new U,da=new xe;let Ym=0;class En{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}}class Ju extends En{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ku extends En{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class et extends En{constructor(e,t,i){super(new Float32Array(e),t,i)}}let jm=0;const $n=new Tt,zc=new Ft,ms=new U,Hn=new Er,Qs=new Er,dn=new U;class At extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?Ku:Ju)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Hn.min,Qs.min),Hn.expandByPoint(dn),dn.addVectors(Hn.max,Qs.max),Hn.expandByPoint(dn)):(Hn.expandByPoint(Qs.min),Hn.expandByPoint(Qs.max))}Hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(dn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(e,l),dn.add(ms)),r=Math.max(r,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new U,c[R]=new U;const l=new U,u=new U,h=new U,d=new xe,f=new xe,m=new xe,_=new U,g=new U;function p(R,M,E){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,E),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),m.fromBufferAttribute(s,E),u.sub(l),h.sub(l),f.sub(d),m.sub(d);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(T),a[R].add(_),a[M].add(_),a[E].add(_),c[R].add(g),c[M].add(g),c[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){const E=y[R],T=E.start,P=E.count;for(let N=T,B=T+P;N<B;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new U,v=new U,S=new U,w=new U;function b(R){S.fromBufferAttribute(r,R),w.copy(S);const M=a[R];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(w,M);const T=v.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,T)}for(let R=0,M=y.length;R<M;++R){const E=y[R],T=E.start,P=E.count;for(let N=T,B=T+P;N<B;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new En(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jh=new Tt,Cr=new Ql,pa=new wr,Kh=new U,ma=new U,ga=new U,va=new U,Oc=new U,xa=new U,$h=new U,_a=new U;class Ut extends Ft{constructor(e=new At,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){xa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Oc.fromBufferAttribute(h,e),o?xa.addScaledVector(Oc,u):xa.addScaledVector(Oc.sub(t),u))}t.add(xa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(pa.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(pa,Kh)===null||Cr.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=x;v<S;v+=3){const w=a.getX(v),b=a.getX(v+1),R=a.getX(v+2);r=ya(this,p,e,i,l,u,h,w,b,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);r=ya(this,o,e,i,l,u,h,y,x,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=x;v<S;v+=3){const w=v,b=v+1,R=v+2;r=ya(this,p,e,i,l,u,h,w,b,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=g,x=g+1,v=g+2;r=ya(this,o,e,i,l,u,h,y,x,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Zm(n,e,t,i,r,s,o,a){let c;if(e.side===qt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===tr,a),c===null)return null;_a.copy(a),_a.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(_a);return l<t.near||l>t.far?null:{distance:l,point:_a.clone(),object:n}}function ya(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,ma),n.getVertexPosition(c,ga),n.getVertexPosition(l,va);const u=Zm(n,e,t,i,ma,ga,va,$h);if(u){const h=new U;qn.getBarycoord($h,ma,ga,va,h),r&&(u.uv=qn.getInterpolatedAttribute(r,a,c,l,h,new xe)),s&&(u.uv1=qn.getInterpolatedAttribute(s,a,c,l,h,new xe)),o&&(u.normal=qn.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};qn.getNormal(ma,ga,va,d.normal),u.face=d,u.barycoord=h}return u}class ar extends At{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function m(_,g,p,y,x,v,S,w,b,R,M){const E=v/b,T=S/R,P=v/2,N=S/2,B=w/2,H=b+1,G=R+1;let Y=0,W=0;const ce=new U;for(let Me=0;Me<G;Me++){const X=Me*T-N;for(let te=0;te<H;te++){const _e=te*E-P;ce[_]=_e*y,ce[g]=X*x,ce[p]=B,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[g]=0,ce[p]=w>0?1:-1,u.push(ce.x,ce.y,ce.z),h.push(te/b),h.push(1-Me/R),Y+=1}}for(let Me=0;Me<R;Me++)for(let X=0;X<b;X++){const te=d+X+H*Me,_e=d+X+H*(Me+1),Pe=d+(X+1)+H*(Me+1),de=d+(X+1)+H*Me;c.push(te,_e,de),c.push(_e,Pe,de),W+=6}a.addGroup(f,W,M),f+=W,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Cn(n){const e={};for(let t=0;t<n.length;t++){const i=zs(n[t]);for(const r in i)e[r]=i[r]}return e}function Jm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const $d={clone:zs,merge:Cn};var Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class $u extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mr=new U,Qh=new xe,ef=new xe;class Xn extends $u{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ef),t.subVectors(ef,Qh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const gs=-90,vs=1;class Qd extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(gs,vs,e,t);r.layers=this.layers,this.add(r);const s=new Xn(gs,vs,e,t);s.layers=this.layers,this.add(s);const o=new Xn(gs,vs,e,t);o.layers=this.layers,this.add(o);const a=new Xn(gs,vs,e,t);a.layers=this.layers,this.add(a);const c=new Xn(gs,vs,e,t);c.layers=this.layers,this.add(c);const l=new Xn(gs,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Qu extends cn{constructor(e=[],t=qr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ep extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ar(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Ni});s.uniforms.tEquirect.value=t;const o=new Ut(r,s),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Pn),new Qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Vt extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qm={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class tp extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class np{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new U;class Io{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new En(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Io(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ec extends or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let xs;const eo=new U,_s=new U,ys=new U,Ms=new xe,to=new xe,ip=new Tt,Ma=new U,no=new U,Sa=new U,tf=new xe,Bc=new xe,nf=new xe;class eh extends Ft{constructor(e=new ec){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new np(t,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Io(i,3,0,!1)),xs.setAttribute("uv",new Io(i,2,3,!1))}this.geometry=xs,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-ys.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ba(Ma.set(-.5,-.5,0),ys,o,_s,r,s),ba(no.set(.5,-.5,0),ys,o,_s,r,s),ba(Sa.set(.5,.5,0),ys,o,_s,r,s),tf.set(0,0),Bc.set(1,0),nf.set(1,1);let a=e.ray.intersectTriangle(Ma,no,Sa,!1,eo);if(a===null&&(ba(no.set(-.5,.5,0),ys,o,_s,r,s),Bc.set(0,1),a=e.ray.intersectTriangle(Ma,Sa,no,!1,eo),a===null))return;const c=e.ray.origin.distanceTo(eo);c<e.near||c>e.far||t.push({distance:c,point:eo.clone(),uv:qn.getInterpolation(eo,Ma,no,Sa,tf,Bc,nf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ba(n,e,t,i,r,s){Ms.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(to.x=s*Ms.x-r*Ms.y,to.y=r*Ms.x+s*Ms.y):to.copy(Ms),n.copy(e),n.x+=to.x,n.y+=to.y,n.applyMatrix4(ip)}class Yo extends cn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Nn,u=Nn,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends En{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ss=new Tt,rf=new Tt,Ea=[],sf=new Er,e0=new Tt,io=new Ut,ro=new wr;class ir extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,e0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),sf.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(sf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),ro.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),e.ray.intersectsSphere(ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ss),rf.multiplyMatrices(i,Ss),io.matrixWorld=rf,io.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){const c=Ea[o];c.instanceId=s,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(r*this.count),r,this.count,qo,vi));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const kc=new U,t0=new U,n0=new ct;class gr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=kc.subVectors(i,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||n0.getNormalMatrix(e),r=this.coplanarPoint(kc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pr=new wr,i0=new xe(.5,.5),wa=new U;class tc{constructor(e=new gr,t=new gr,i=new gr,r=new gr,s=new gr,o=new gr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],g=s[10],p=s[11],y=s[12],x=s[13],v=s[14],S=s[15];if(r[0].setComponents(l-o,f-u,p-m,S-y).normalize(),r[1].setComponents(l+o,f+u,p+m,S+y).normalize(),r[2].setComponents(l+a,f+h,p+_,S+x).normalize(),r[3].setComponents(l-a,f-h,p-_,S-x).normalize(),i)r[4].setComponents(c,d,g,v).normalize(),r[5].setComponents(l-c,f-d,p-g,S-v).normalize();else if(r[4].setComponents(l-c,f-d,p-g,S-v).normalize(),t===xi)r[5].setComponents(l+c,f+d,p+g,S+v).normalize();else if(t===Po)r[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);const t=i0.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(wa.x=r.normal.x>0?e.max.x:e.min.x,wa.y=r.normal.y>0?e.max.y:e.min.y,wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qs extends or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nl=new U,Fl=new U,of=new Tt,so=new Ql,Ta=new wr,Vc=new U,af=new U;class th extends Ft{constructor(e=new At,t=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Nl.fromBufferAttribute(t,r-1),Fl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Nl.distanceTo(Fl);e.setAttribute("lineDistance",new et(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),Ta.radius+=s,e.ray.intersectsSphere(Ta)===!1)return;of.copy(r).invert(),so.copy(e.ray).applyMatrix4(of);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=u.getX(_),y=u.getX(_+1),x=Aa(this,e,so,c,p,y,_);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=Aa(this,e,so,c,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=Aa(this,e,so,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Aa(this,e,so,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Aa(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Nl.fromBufferAttribute(a,r),Fl.fromBufferAttribute(a,s),t.distanceSqToSegment(Nl,Fl,Vc,af)>i)return;Vc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Vc);if(!(l<e.near||l>e.far))return{distance:l,point:af.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const lf=new U,cf=new U;class nc extends th{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)lf.fromBufferAttribute(t,r),cf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lf.distanceTo(cf);e.setAttribute("lineDistance",new et(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jo extends or{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const uf=new Tt,vu=new Ql,Ra=new wr,Ca=new U;class ic extends Ft{constructor(e=new At,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;uf.copy(r).invert(),vu.copy(e.ray).applyMatrix4(uf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);Ca.fromBufferAttribute(h,g),hf(Ca,g,c,r,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Ca.fromBufferAttribute(h,m),hf(Ca,m,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function hf(n,e,t,i,r,s,o){const a=vu.distanceSqToPoint(n);if(a<t){const c=new U;vu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class rp extends cn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nh extends cn{constructor(e,t,i=Mr,r,s,o,a=Nn,c=Nn,l,u=Ns,h=1){if(u!==Ns&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ih extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zo extends At{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new U,u=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Jt extends At{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let m=0;const _=[],g=i/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function y(){const v=new U,S=new U;let w=0;const b=(t-e)/i;for(let R=0;R<=s;R++){const M=[],E=R/s,T=E*(t-e)+e;for(let P=0;P<=r;P++){const N=P/r,B=N*c+a,H=Math.sin(B),G=Math.cos(B);S.x=T*H,S.y=-E*i+g,S.z=T*G,h.push(S.x,S.y,S.z),v.set(H,b,G).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-E),M.push(m++)}_.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){const E=_[M][R],T=_[M+1][R],P=_[M+1][R+1],N=_[M][R+1];(e>0||M!==0)&&(u.push(E,T,N),w+=3),(t>0||M!==s-1)&&(u.push(T,P,N),w+=3)}l.addGroup(p,w,0),p+=w}function x(v){const S=m,w=new xe,b=new U;let R=0;const M=v===!0?e:t,E=v===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),m++;const T=m;for(let P=0;P<=r;P++){const B=P/r*c+a,H=Math.cos(B),G=Math.sin(B);b.x=M*G,b.y=g*E,b.z=M*H,h.push(b.x,b.y,b.z),d.push(0,E,0),w.x=H*.5+.5,w.y=G*.5*E+.5,f.push(w.x,w.y),m++}for(let P=0;P<r;P++){const N=S+P,B=T+P;v===!0?u.push(B,B+1,N):u.push(B+1,B,N),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rc extends Jt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new rc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jo extends At{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new U,v=new U,S=new U;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],v),f(t[w+2],S),c(x,v,S,y)}function c(y,x,v,S){const w=S+1,b=[];for(let R=0;R<=w;R++){b[R]=[];const M=y.clone().lerp(v,R/w),E=x.clone().lerp(v,R/w),T=w-R;for(let P=0;P<=T;P++)P===0&&R===w?b[R][P]=M:b[R][P]=M.clone().lerp(E,P/T)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const E=Math.floor(M/2);M%2===0?(d(b[R][E+1]),d(b[R+1][E]),d(b[R][E])):(d(b[R][E+1]),d(b[R+1][E+1]),d(b[R+1][E]))}}function l(y){const x=new U;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function u(){const y=new U;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const v=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(v,1-S)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],S=o[y+4],w=Math.max(x,v,S),b=Math.min(x,v,S);w>.9&&b<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function m(){const y=new U,x=new U,v=new U,S=new U,w=new xe,b=new xe,R=new xe;for(let M=0,E=0;M<s.length;M+=9,E+=6){y.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),w.set(o[E+0],o[E+1]),b.set(o[E+2],o[E+3]),R.set(o[E+4],o[E+5]),S.copy(y).add(x).add(v).divideScalar(3);const T=g(S);_(w,E+0,y,T),_(b,E+2,x,T),_(R,E+4,v,T)}}function _(y,x,v,S){S<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.vertices,e.indices,e.radius,e.details)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new xe:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,c=new Tt;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ht(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ht(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sc extends bi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sp extends sc{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Pa=new U,Hc=new rh,Gc=new rh,Wc=new rh;class Os extends bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Pa.subVectors(r[0],r[1]).add(r[0]),l=Pa);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Pa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Hc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,_,g),Gc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,_,g),Wc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Gc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Wc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(Hc.calc(c),Gc.calc(c),Wc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ff(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function r0(n,e){const t=1-n;return t*t*e}function s0(n,e){return 2*(1-n)*n*e}function o0(n,e){return n*n*e}function yo(n,e,t,i){return r0(n,e)+s0(n,t)+o0(n,i)}function a0(n,e){const t=1-n;return t*t*t*e}function l0(n,e){const t=1-n;return 3*t*t*n*e}function c0(n,e){return 3*(1-n)*n*n*e}function u0(n,e){return n*n*n*e}function Mo(n,e,t,i,r){return a0(n,e)+l0(n,t)+c0(n,i)+u0(n,r)}class sh extends bi{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Mo(e,r.x,s.x,o.x,a.x),Mo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class op extends bi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Mo(e,r.x,s.x,o.x,a.x),Mo(e,r.y,s.y,o.y,a.y),Mo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class oh extends bi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends bi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ah extends bi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(yo(e,r.x,s.x,o.x),yo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lh extends bi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(yo(e,r.x,s.x,o.x),yo(e,r.y,s.y,o.y),yo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ch extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(ff(a,c.x,l.x,u.x,h.x),ff(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new xe().fromArray(r))}return this}}var xu=Object.freeze({__proto__:null,ArcCurve:sp,CatmullRomCurve3:Os,CubicBezierCurve:sh,CubicBezierCurve3:op,EllipseCurve:sc,LineCurve:oh,LineCurve3:ap,QuadraticBezierCurve:ah,QuadraticBezierCurve3:lh,SplineCurve:ch});class lp extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new xu[r.type]().fromJSON(r))}return this}}class _u extends lp{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new oh(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ah(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new sh(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ch(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){const l=new sc(e,t,i,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class uh extends _u{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new _u().fromJSON(r))}return this}}function h0(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=cp(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=g0(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){const f=n[d],m=n[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return No(s,o,t,a,c,l,0),o}function cp(n,e,t,i,r){let s;if(r===A0(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=df(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=df(o/i|0,n[o],n[o+1],s);return s&&Bs(s,s.next)&&(zo(s),s=s.next),s}function Jr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bs(t,t.next)||Wt(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function No(n,e,t,i,r,s,o){if(!n)return;!o&&s&&M0(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?d0(n,i,r,s):f0(n)){e.push(c.i,n.i,l.i),zo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=p0(Jr(n),e),No(n,e,t,i,r,s,2)):o===2&&m0(n,e,t,i,r,s):No(Jr(n),e,t,i,r,s,1);break}}}function f0(n){const e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&ho(r,a,s,c,o,l,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function d0(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Wt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),_=Math.max(a,c,l),g=Math.max(u,h,d),p=yu(f,m,e,t,i),y=yu(_,g,e,t,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&ho(a,u,c,h,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&ho(a,u,c,h,l,d,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&ho(a,u,c,h,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&ho(a,u,c,h,l,d,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function p0(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Bs(i,r)&&hp(i,t,t.next,r)&&Fo(i,r)&&Fo(r,i)&&(e.push(i.i,t.i,r.i),zo(t),zo(t.next),t=n=r),t=t.next}while(t!==n);return Jr(t)}function m0(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let c=fp(o,a);o=Jr(o,o.next),c=Jr(c,c.next),No(o,e,t,i,r,s,0),No(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function g0(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=cp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(b0(l))}r.sort(v0);for(let s=0;s<r.length;s++)t=x0(r[s],t);return t}function v0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function x0(n,e){const t=_0(n,e);if(!t)return e;const i=fp(t,n);return Jr(i,i.next),Jr(t,t.next)}function _0(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Bs(n,t))return t;do{if(Bs(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&up(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Fo(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&y0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function y0(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function M0(n,e,t,i){let r=n;do r.z===0&&(r.z=yu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,S0(r)}function S0(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function yu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function b0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function up(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ho(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&up(n,e,t,i,r,s,o,a)}function E0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!w0(n,e)&&(Fo(n,e)&&Fo(e,n)&&T0(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Bs(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bs(n,e){return n.x===e.x&&n.y===e.y}function hp(n,e,t,i){const r=Da(Wt(n,e,t)),s=Da(Wt(n,e,i)),o=Da(Wt(t,i,n)),a=Da(Wt(t,i,e));return!!(r!==s&&o!==a||r===0&&La(n,t,e)||s===0&&La(n,i,e)||o===0&&La(t,n,i)||a===0&&La(t,e,i))}function La(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Da(n){return n>0?1:n<0?-1:0}function w0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fo(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function T0(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function fp(n,e){const t=Mu(n.i,n.x,n.y),i=Mu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function df(n,e,t,i){const r=Mu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class R0{static triangulate(e,t,i=2){return h0(e,t,i)}}class Rs{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Rs.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];pf(e),mf(i,e);let o=e.length;t.forEach(pf);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,mf(i,t[c]);const a=R0.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function pf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Kr extends Jo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kr(e.radius,e.detail)}}class Ko extends At{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/t,h=new U,d=new xe,f=new U,m=new U,_=new U;let g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=t;y++){const x=i+y*u*r,v=Math.sin(x),S=Math.cos(x);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*S,o.push(h.x,h.y,h.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);const b=c[3*w+0]*v,R=c[3*w+1],M=c[3*w+0]*S;l.push(b,R,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,S=v,w=v+e.length,b=v+e.length+1,R=v+1;s.push(S,w,R),s.push(b,R,w)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.points,e.segments,e.phiStart,e.phiLength)}}class oc extends Jo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oc(e.radius,e.detail)}}class pn extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const y=p*d-o;for(let x=0;x<l;x++){const v=x*h-s;m.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,v=y+l*(p+1),S=y+1+l*(p+1),w=y+1+l*p;f.push(x,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.widthSegments,e.heightSegments)}}class rr extends At{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=e;const d=(t-e)/r,f=new U,m=new xe;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){const p=s+g/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<r;_++){const g=_*(i+1);for(let p=0;p<i;p++){const y=p+g,x=y,v=y+i+1,S=y+i+2,w=y+1;a.push(x,v,w),a.push(v,S,w)}}this.setIndex(a),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ac extends At{constructor(e=new uh([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(s,3)),this.setAttribute("uv",new et(o,2));function l(u){const h=r.length/3,d=u.extractPoints(t);let f=d.shape;const m=d.holes;Rs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const y=m[g];Rs.isClockWise(y)===!0&&(m[g]=y.reverse())}const _=Rs.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){const y=f[g];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=_.length;g<p;g++){const y=_[g],x=y[0]+h,v=y[1]+h,S=y[2]+h;i.push(x,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return C0(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new ac(i,e.curveSegments)}}function C0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class zn extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new U,d=new U,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const y=[],x=p/i;let v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const w=S/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(w+v,1-x),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const x=u[p][y+1],v=u[p][y],S=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&f.push(x,v,w),(p!==i-1||c<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class si extends At{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new U,h=new U,d=new U;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){const _=m/r*s,g=f/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){const _=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,y=(r+1)*f+m;o.push(_,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $r extends At{constructor(e=new lh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new xe;let u=new U;const h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function _(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),y(),p()}function g(x){u=e.getPointAt(x/t,u);const v=o.normals[x],S=o.binormals[x];for(let w=0;w<=r;w++){const b=w/r*Math.PI*2,R=Math.sin(b),M=-Math.cos(b);c.x=M*v.x+R*S.x,c.y=M*v.y+R*S.y,c.z=M*v.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=r;v++){const S=(r+1)*(x-1)+(v-1),w=(r+1)*x+(v-1),b=(r+1)*x+v,R=(r+1)*(x-1)+v;m.push(S,w,R),m.push(w,b,R)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=r;v++)l.x=x/t,l.y=v/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new $r(new xu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Qt extends or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dp extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pp extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ga={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class mp{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const gp=new mp;class lc{constructor(e){this.manager=e!==void 0?e:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}lc.DEFAULT_MATERIAL_NAME="__DEFAULT";const bs=new WeakMap;class vp extends lc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ga.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=bs.get(o);h===void 0&&(h=[],bs.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=Do("img");function c(){u(),t&&t(this);const h=bs.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}bs.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Ga.remove(`image:${e}`);const d=bs.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}bs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class hh extends lc{constructor(e){super(e)}load(e,t,i,r){const s=new cn,o=new vp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class fh extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dh extends fh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xc=new Tt,gf=new U,vf=new U;class P0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ph extends $u{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class L0 extends P0{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zl extends fh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new L0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xp extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class _p extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function xf(n,e,t,i){const r=D0(i);switch(t){case Hu:return n*e;case qo:return n*e/r.components*r.byteLength;case Zl:return n*e/r.components*r.byteLength;case Wu:return n*e*2/r.components*r.byteLength;case Jl:return n*e*2/r.components*r.byteLength;case Gu:return n*e*3/r.components*r.byteLength;case Yn:return n*e*4/r.components*r.byteLength;case Kl:return n*e*4/r.components*r.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case go:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:case ll:return Math.max(n,16)*Math.max(e,8)/4;case sl:case al:return Math.max(n,8)*Math.max(e,8)/2;case cl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(n){switch(n){case Mi:case Ou:return{byteLength:1,components:1};case Us:case Bu:case es:return{byteLength:2,components:1};case Yl:case jl:return{byteLength:2,components:4};case Mr:case ql:case vi:return{byteLength:4,components:1};case ku:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);function yp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function U0(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`struct PhysicalMaterial {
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
}`,Ug=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:I0,alphahash_pars_fragment:N0,alphamap_fragment:F0,alphamap_pars_fragment:z0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:$0,color_fragment:Q0,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:rg,defaultnormal_vertex:sg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:ug,colorspace_pars_fragment:hg,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:vg,fog_pars_vertex:xg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Eg,lights_pars_begin:wg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ug,lights_fragment_maps:Ig,lights_fragment_end:Ng,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:jg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:$g,normal_pars_fragment:Qg,normal_pars_vertex:e1,normal_vertex:t1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:u1,dithering_fragment:h1,dithering_pars_fragment:f1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:v1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:M1,skinnormal_vertex:S1,specularmap_fragment:b1,specularmap_pars_fragment:E1,tonemapping_fragment:w1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:P1,uv_vertex:L1,worldpos_vertex:D1,background_vert:U1,background_frag:I1,backgroundCube_vert:N1,backgroundCube_frag:F1,cube_vert:z1,cube_frag:O1,depth_vert:B1,depth_frag:k1,distanceRGBA_vert:V1,distanceRGBA_frag:H1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:j1,meshlambert_vert:Z1,meshlambert_frag:J1,meshmatcap_vert:K1,meshmatcap_frag:$1,meshnormal_vert:Q1,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:rv,meshtoon_vert:sv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:uv,sprite_vert:hv,sprite_frag:fv},Ee={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},di={basic:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Cn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Cn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Cn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Cn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Cn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Cn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Cn([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Cn([Ee.lights,Ee.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};di.physical={uniforms:Cn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Ua={r:0,b:0,g:0},Lr=new xn,dv=new Tt;function pv(n,e,t,i,r,s,o){const a=new Qe(0);let c=s===!0?0:1,l,u,h=null,d=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const S=m(x);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,v){const S=m(v);S&&(S.isCubeTexture||S.mapping===Xo)?(u===void 0&&(u=new Ut(new ar(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:zs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Lr.copy(v.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(Lr)),u.material.toneMapped=yt.getTransfer(S.colorSpace)!==Ct,(h!==S||d!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ut(new pn(2,2),new Ln({name:"BackgroundMaterial",uniforms:zs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=yt.getTransfer(S.colorSpace)!==Ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Ua,Kd(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:_,addToRenderList:g,dispose:y}}function mv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,T,P,N,B){let H=!1;const G=h(N,P,T);s!==G&&(s=G,l(s.object)),H=f(E,N,P,B),H&&m(E,N,P,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(E,T,P,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,T,P){const N=P.wireframe===!0;let B=i[E.id];B===void 0&&(B={},i[E.id]=B);let H=B[T.id];H===void 0&&(H={},B[T.id]=H);let G=H[N];return G===void 0&&(G=d(c()),H[N]=G),G}function d(E){const T=[],P=[],N=[];for(let B=0;B<t;B++)T[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:N,object:E,attributes:{},index:null}}function f(E,T,P,N){const B=s.attributes,H=T.attributes;let G=0;const Y=P.getAttributes();for(const W in Y)if(Y[W].location>=0){const Me=B[W];let X=H[W];if(X===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),Me===void 0||Me.attribute!==X||X&&Me.data!==X.data)return!0;G++}return s.attributesNum!==G||s.index!==N}function m(E,T,P,N){const B={},H=T.attributes;let G=0;const Y=P.getAttributes();for(const W in Y)if(Y[W].location>=0){let Me=H[W];Me===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Me=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Me=E.instanceColor));const X={};X.attribute=Me,Me&&Me.data&&(X.data=Me.data),B[W]=X,G++}s.attributes=B,s.attributesNum=G,s.index=N}function _(){const E=s.newAttributes;for(let T=0,P=E.length;T<P;T++)E[T]=0}function g(E){p(E,0)}function p(E,T){const P=s.newAttributes,N=s.enabledAttributes,B=s.attributeDivisors;P[E]=1,N[E]===0&&(n.enableVertexAttribArray(E),N[E]=1),B[E]!==T&&(n.vertexAttribDivisor(E,T),B[E]=T)}function y(){const E=s.newAttributes,T=s.enabledAttributes;for(let P=0,N=T.length;P<N;P++)T[P]!==E[P]&&(n.disableVertexAttribArray(P),T[P]=0)}function x(E,T,P,N,B,H,G){G===!0?n.vertexAttribIPointer(E,T,P,B,H):n.vertexAttribPointer(E,T,P,N,B,H)}function v(E,T,P,N){_();const B=N.attributes,H=P.getAttributes(),G=T.defaultAttributeValues;for(const Y in H){const W=H[Y];if(W.location>=0){let ce=B[Y];if(ce===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),ce!==void 0){const Me=ce.normalized,X=ce.itemSize,te=e.get(ce);if(te===void 0)continue;const _e=te.buffer,Pe=te.type,de=te.bytesPerElement,q=Pe===n.INT||Pe===n.UNSIGNED_INT||ce.gpuType===ql;if(ce.isInterleavedBufferAttribute){const $=ce.data,ae=$.stride,me=ce.offset;if($.isInstancedInterleavedBuffer){for(let Le=0;Le<W.locationSize;Le++)p(W.location+Le,$.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Le=0;Le<W.locationSize;Le++)g(W.location+Le);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Le=0;Le<W.locationSize;Le++)x(W.location+Le,X/W.locationSize,Pe,Me,ae*de,(me+X/W.locationSize*Le)*de,q)}else{if(ce.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)p(W.location+$,ce.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let $=0;$<W.locationSize;$++)g(W.location+$);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let $=0;$<W.locationSize;$++)x(W.location+$,X/W.locationSize,Pe,Me,X*de,X/W.locationSize*$*de,q)}}else if(G!==void 0){const Me=G[Y];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(W.location,Me);break;case 3:n.vertexAttrib3fv(W.location,Me);break;case 4:n.vertexAttrib4fv(W.location,Me);break;default:n.vertexAttrib1fv(W.location,Me)}}}}y()}function S(){R();for(const E in i){const T=i[E];for(const P in T){const N=T[P];for(const B in N)u(N[B].object),delete N[B];delete T[P]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const T=i[E.id];for(const P in T){const N=T[P];for(const B in N)u(N[B].object),delete N[B];delete T[P]}delete i[E.id]}function b(E){for(const T in i){const P=i[T];if(P[E.id]===void 0)continue;const N=P[E.id];for(const B in N)u(N[B].object),delete N[B];delete P[E.id]}}function R(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function gv(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,i,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*d[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Yn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Mi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vi&&!R)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function xv(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new gr,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{const y=s?0:i,x=y*4;let v=p.clippingState||null;c.value=v,v=u(m,d,x,f);for(let S=0;S!==x;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function _v(n){let e=new WeakMap;function t(o,a){return a===il?o.mapping=qr:a===rl&&(o.mapping=Yr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===il||a===rl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ep(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ts=4,_f=[.125,.215,.35,.446,.526,.582],Or=20,qc=new ph,yf=new Qe;let Yc=null,jc=0,Zc=0,Jc=!1;const zr=(1+Math.sqrt(5))/2,Es=1/zr,Mf=[new U(-zr,Es,0),new U(zr,Es,0),new U(-Es,0,zr),new U(Es,0,zr),new U(0,zr,-Es),new U(0,zr,Es),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],yv=new U;class Su{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=yv}=s;Yc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,jc,Zc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:es,format:Yn,colorSpace:jr,depthBuffer:!1},r=Sf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(s)),this._blurMaterial=Sv(s,e,t)}return r}_compileMaterial(e){const t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,r,s){const c=new Xn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(yf),h.toneMapping=Ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new Nt({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new Ut(new ar,_);let p=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(yf),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const S=this._cubeSize;Ia(r,v*S,x>2?S:0,S,S),h.setRenderTarget(r),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===qr||e.mapping===Yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Ia(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,qc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mf[(r-s-1)%Mf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ut(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Or-1),_=s/m,g=isFinite(s)?1+Math.floor(u*_):Or;g>Or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Or}`);const p=[];let y=0;for(let b=0;b<Or;++b){const R=b/_,M=Math.exp(-R*R/2);p.push(M),b===0?y+=M:b<g&&(y+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;const v=this._sizeLods[r],S=3*v*(r>x-Ts?r-x+Ts:0),w=4*(this._cubeSize-v);Ia(t,S,w,3*v,2*v),c.setRenderTarget(t),c.render(h,qc)}}function Mv(n){const e=[],t=[],i=[];let r=n;const s=n-Ts+1+_f.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ts?c=_f[o-n+Ts-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,R=w>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];y.set(M,_*m*w),x.set(d,g*m*w);const E=[w,w,w,w,w,w];v.set(E,p*m*w)}const S=new At;S.setAttribute("position",new En(y,_)),S.setAttribute("uv",new En(x,g)),S.setAttribute("faceIndex",new En(v,p)),e.push(S),r>Ts&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Sf(n,e,t){const i=new Sr(n,e,t);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ia(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Sv(n,e,t){const i=new Float32Array(Or),r=new U(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function bf(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Ef(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function bv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===il||c===rl,u=c===qr||c===Yr;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Su(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Su(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ev(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Uo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wv(n,e,t,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const S=y[x+0],w=y[x+1],b=y[x+2];d.push(S,w,w,b,b,S)}}else if(m!==void 0){const y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const S=x+0,w=x+1,b=x+2;d.push(S,w,w,b,b,S)}}else return;const g=new(Wd(d)?Ku:Ju)(d,1);g.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,d*o,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(d,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Av(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Rv(n,e,t){const i=new WeakMap,r=new Ht;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let S=a.attributes.position.count*v,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*w*4*h),R=new ju(b,S,w,h);R.type=vi,R.needsUpdate=!0;const M=v*4;for(let T=0;T<h;T++){const P=p[T],N=y[T],B=x[T],H=S*w*4*T;for(let G=0;G<P.count;G++){const Y=G*M;m===!0&&(r.fromBufferAttribute(P,G),b[H+Y+0]=r.x,b[H+Y+1]=r.y,b[H+Y+2]=r.z,b[H+Y+3]=0),_===!0&&(r.fromBufferAttribute(N,G),b[H+Y+4]=r.x,b[H+Y+5]=r.y,b[H+Y+6]=r.z,b[H+Y+7]=0),g===!0&&(r.fromBufferAttribute(B,G),b[H+Y+8]=r.x,b[H+Y+9]=r.y,b[H+Y+10]=r.z,b[H+Y+11]=B.itemSize===4?r.w:1)}}d={count:h,texture:R,size:new xe(S,w)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Cv(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Mp=new cn,wf=new nh(1,1),Sp=new ju,bp=new jd,Ep=new Qu,Tf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Ys(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Tf[r];if(s===void 0&&(s=new Float32Array(r),Tf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cc(n,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Pv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function Iv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;Pf.set(i),n.uniformMatrix2fv(this.addr,!1,Pf),hn(t,i)}}function Nv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;Cf.set(i),n.uniformMatrix3fv(this.addr,!1,Cf),hn(t,i)}}function Fv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;Rf.set(i),n.uniformMatrix4fv(this.addr,!1,Rf),hn(t,i)}}function zv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Vv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function Gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Xv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(wf.compareFunction=qu,s=wf):s=Mp,t.setTexture2D(e||s,r)}function qv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||bp,r)}function Yv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ep,r)}function jv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Sp,r)}function Zv(n){switch(n){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Iv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return zv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return jv}}function Jv(n,e){n.uniform1fv(this.addr,e)}function Kv(n,e){const t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function $v(n,e){const t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function Qv(n,e){const t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function ex(n,e){const t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tx(n,e){const t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nx(n,e){const t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ix(n,e){n.uniform1iv(this.addr,e)}function rx(n,e){n.uniform2iv(this.addr,e)}function sx(n,e){n.uniform3iv(this.addr,e)}function ox(n,e){n.uniform4iv(this.addr,e)}function ax(n,e){n.uniform1uiv(this.addr,e)}function lx(n,e){n.uniform2uiv(this.addr,e)}function cx(n,e){n.uniform3uiv(this.addr,e)}function ux(n,e){n.uniform4uiv(this.addr,e)}function hx(n,e,t){const i=this.cache,r=e.length,s=cc(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Mp,s[o])}function fx(n,e,t){const i=this.cache,r=e.length,s=cc(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||bp,s[o])}function dx(n,e,t){const i=this.cache,r=e.length,s=cc(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ep,s[o])}function px(n,e,t){const i=this.cache,r=e.length,s=cc(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Sp,s[o])}function mx(n){switch(n){case 5126:return Jv;case 35664:return Kv;case 35665:return $v;case 35666:return Qv;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return rx;case 35668:case 35672:return sx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return lx;case 36295:return cx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}class gx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}}class vx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}}class xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function Lf(n,e){n.seq.push(e),n.map[e.id]=e}function _x(n,e,t){const i=n.name,r=i.length;for(Kc.lastIndex=0;;){const s=Kc.exec(i),o=Kc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Lf(t,l===void 0?new gx(a,n,e):new vx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new xx(a),Lf(t,h)),t=h}}}class Wa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);_x(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Df(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const yx=37297;let Mx=0;function Sx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Uf=new ct;function bx(n){yt._getMatrix(Uf,yt.workingColorSpace,n);const e=`mat3( ${Uf.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Co:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function If(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Sx(n.getShaderSource(e),a)}else return s}function Ex(n,e){const t=bx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wx(n,e){let t;switch(e){case Td:t="Linear";break;case Ad:t="Reinhard";break;case Rd:t="Cineon";break;case Cd:t="ACESFilmic";break;case Ld:t="AgX";break;case Dd:t="Neutral";break;case Pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Na=new U;function Tx(){yt.getLuminanceCoefficients(Na);const n=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Rx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fo(n){return n!==""}function Nf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ff(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(n){return n.replace(Px,Dx)}const Lx=new Map;function Dx(n,e){let t=ut[e];if(t===void 0){const i=Lx.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bu(t)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(n){return n.replace(Ux,Ix)}function Ix(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Of(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Nx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Fx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Yr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ox(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ed:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function Bx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kx(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Nx(t),l=Fx(t),u=zx(t),h=Ox(t),d=Bx(t),f=Ax(t),m=Rx(s),_=r.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(g=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ki?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=bu(o),o=Nf(o,t),o=Ff(o,t),a=bu(a),a=Nf(a,t),a=Ff(a,t),o=zf(o),a=zf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+o,v=y+p+a,S=Df(r,r.VERTEX_SHADER,x),w=Df(r,r.FRAGMENT_SHADER,v);r.attachShader(_,S),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(T){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(S)||"",B=r.getShaderInfoLog(w)||"",H=P.trim(),G=N.trim(),Y=B.trim();let W=!0,ce=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,S,w);else{const Me=If(r,S,"vertex"),X=If(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+Me+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||Y==="")&&(ce=!1);ce&&(T.diagnostics={runnable:W,programLog:H,vertexShader:{log:G,prefix:g},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(S),r.deleteShader(w),R=new Wa(r,_),M=Cx(r,_)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,yx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let Vx=0;class Hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Gx(e),t.set(e,i)),i}}class Gx{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}}function Wx(n,e,t,i,r,s,o){const a=new Zu,c=new Hx,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,E,T,P,N){const B=P.fog,H=N.geometry,G=M.isMeshStandardMaterial?P.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),W=Y&&Y.mapping===Xo?Y.image.height:null,ce=m[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,X=Me!==void 0?Me.length:0;let te=0;H.morphAttributes.position!==void 0&&(te=1),H.morphAttributes.normal!==void 0&&(te=2),H.morphAttributes.color!==void 0&&(te=3);let _e,Pe,de,q;if(ce){const gt=di[ce];_e=gt.vertexShader,Pe=gt.fragmentShader}else _e=M.vertexShader,Pe=M.fragmentShader,c.update(M),de=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);const $=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),me=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,tt=!!M.map,je=!!M.matcap,D=!!Y,st=!!M.aoMap,Ue=!!M.lightMap,fe=!!M.bumpMap,ge=!!M.normalMap,nt=!!M.displacementMap,Se=!!M.emissiveMap,qe=!!M.metalnessMap,Rt=!!M.roughnessMap,Dt=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,V=M.iridescence>0,j=M.sheen>0,re=M.transmission>0,Z=Dt&&!!M.anisotropyMap,Be=L&&!!M.clearcoatMap,he=L&&!!M.clearcoatNormalMap,Fe=L&&!!M.clearcoatRoughnessMap,Oe=V&&!!M.iridescenceMap,ue=V&&!!M.iridescenceThicknessMap,ye=j&&!!M.sheenColorMap,We=j&&!!M.sheenRoughnessMap,ke=!!M.specularMap,be=!!M.specularColorMap,rt=!!M.specularIntensityMap,z=re&&!!M.transmissionMap,se=re&&!!M.thicknessMap,ve=!!M.gradientMap,Ne=!!M.alphaMap,oe=M.alphaTest>0,ee=!!M.alphaHash,Ie=!!M.extensions;let Ke=Ki;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ke=n.toneMapping);const Mt={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:Pe,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:me,instancingColor:me&&N.instanceColor!==null,instancingMorph:me&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:jr,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:je,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:W,aoMap:st,lightMap:Ue,bumpMap:fe,normalMap:ge,displacementMap:d&&nt,emissiveMap:Se,normalMapObjectSpace:ge&&M.normalMapType===Fd,normalMapTangentSpace:ge&&M.normalMapType===Xu,metalnessMap:qe,roughnessMap:Rt,anisotropy:Dt,anisotropyMap:Z,clearcoat:L,clearcoatMap:Be,clearcoatNormalMap:he,clearcoatRoughnessMap:Fe,dispersion:A,iridescence:V,iridescenceMap:Oe,iridescenceThicknessMap:ue,sheen:j,sheenColorMap:ye,sheenRoughnessMap:We,specularMap:ke,specularColorMap:be,specularIntensityMap:rt,transmission:re,transmissionMap:z,thicknessMap:se,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Hr&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:oe,alphaHash:ee,combine:M.combine,mapUv:tt&&_(M.map.channel),aoMapUv:st&&_(M.aoMap.channel),lightMapUv:Ue&&_(M.lightMap.channel),bumpMapUv:fe&&_(M.bumpMap.channel),normalMapUv:ge&&_(M.normalMap.channel),displacementMapUv:nt&&_(M.displacementMap.channel),emissiveMapUv:Se&&_(M.emissiveMap.channel),metalnessMapUv:qe&&_(M.metalnessMap.channel),roughnessMapUv:Rt&&_(M.roughnessMap.channel),anisotropyMapUv:Z&&_(M.anisotropyMap.channel),clearcoatMapUv:Be&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(M.sheenRoughnessMap.channel),specularMapUv:ke&&_(M.specularMap.channel),specularColorMapUv:be&&_(M.specularColorMap.channel),specularIntensityMapUv:rt&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:se&&_(M.thicknessMap.channel),alphaMapUv:Ne&&_(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||Dt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(tt||Ne),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===Ct,decodeVideoTextureEmissive:Se&&M.emissiveMap.isVideoTexture===!0&&yt.getTransfer(M.emissiveMap.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===rn,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&M.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)E.push(T),E.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(E,M),x(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const E=m[M.type];let T;if(E){const P=di[E];T=$d.clone(P.uniforms)}else T=M.uniforms;return T}function S(M,E){let T;for(let P=0,N=u.length;P<N;P++){const B=u[P];if(B.cacheKey===E){T=B,++T.usedTimes;break}}return T===void 0&&(T=new kx(n,E,M,s),u.push(T)),T}function w(M){if(--M.usedTimes===0){const E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function b(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:R}}function Xx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kf(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,f,m,_,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,d,f,m,_,g){const p=o(h,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(h,d,f,m,_,g){const p=o(h,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||qx),i.length>1&&i.sort(d||Bf),r.length>1&&r.sort(d||Bf)}function u(){for(let h=e,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Yx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new kf,n.set(i,[o])):r>=s.length?(o=new kf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Qe};break;case"SpotLight":t={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Zx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Jx=0;function Kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $x(n){const e=new jx,t=Zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const r=new U,s=new Tt,o=new Tt;function a(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,S=0,w=0,b=0;l.sort(Kx);for(let M=0,E=l.length;M<E;M++){const T=l[M],P=T.color,N=T.intensity,B=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=P.r*N,h+=P.g*N,d+=P.b*N;else if(T.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(T.sh.coefficients[G],N);b++}else if(T.isDirectionalLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Y=T.shadow,W=t.get(T);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=T.shadow.matrix,y++}i.directional[f]=G,f++}else if(T.isSpotLight){const G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(P).multiplyScalar(N),G.distance=B,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,i.spot[_]=G;const Y=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,Y.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[_]=Y.matrix,T.castShadow){const W=t.get(T);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=H,v++}_++}else if(T.isRectAreaLight){const G=e.get(T);G.color.copy(P).multiplyScalar(N),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=G,g++}else if(T.isPointLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){const Y=T.shadow,W=t.get(T);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=T.shadow.matrix,x++}i.point[m]=G,m++}else if(T.isHemisphereLight){const G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(N),G.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=G,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=b,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=b,i.version=Jx++)}function c(l,u){let h=0,d=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Vf(n){const e=new $x(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Qx(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Vf(n),e.set(r,[a])):s>=o.length?(a=new Vf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function n_(n,e,t){let i=new tc;const r=new xe,s=new xe,o=new Ht,a=new dp({depthPacking:Nd}),c=new pp,l={},u=t.maxTextureSize,h={[tr]:qt,[qt]:tr,[rn]:rn},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new At;m.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ut(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let p=this.type;this.render=function(w,b,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ni),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=p!==Ci&&this.type===Ci,B=p===Ci&&this.type!==Ci;for(let H=0,G=w.length;H<G;H++){const Y=w[H],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const ce=W.getFrameExtents();if(r.multiply(ce),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,W.mapSize.y=s.y)),W.map===null||N===!0||B===!0){const X=this.type!==Ci?{minFilter:Nn,magFilter:Nn}:{};W.map!==null&&W.map.dispose(),W.map=new Sr(r.x,r.y,X),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const Me=W.getViewportCount();for(let X=0;X<Me;X++){const te=W.getViewport(X);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),P.viewport(o),W.updateMatrices(Y,X),i=W.getFrustum(),v(b,R,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===Ci&&y(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,E,T)};function y(w,b){const R=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Sr(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,R,f,_,null)}function x(w,b,R,M){let E=null;const T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)E=T;else if(E=R.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const P=E.uuid,N=b.uuid;let B=l[P];B===void 0&&(B={},l[P]=B);let H=B[N];H===void 0&&(H=E.clone(),B[N]=H,b.addEventListener("dispose",S)),E=H}if(E.visible=b.visible,E.wireframe=b.wireframe,M===Ci?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:h[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=n.properties.get(E);P.light=R}return E}function v(w,b,R,M,E){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ci)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const N=e.update(w),B=w.material;if(Array.isArray(B)){const H=N.groups;for(let G=0,Y=H.length;G<Y;G++){const W=H[G],ce=B[W.materialIndex];if(ce&&ce.visible){const Me=x(w,ce,M,E);w.onBeforeShadow(n,w,b,R,N,Me,W),n.renderBufferDirect(R,null,N,Me,w,W),w.onAfterShadow(n,w,b,R,N,Me,W)}}}else if(B.visible){const H=x(w,B,M,E);w.onBeforeShadow(n,w,b,R,N,H,null),n.renderBufferDirect(R,null,N,H,w,null),w.onAfterShadow(n,w,b,R,N,H,null)}}const P=w.children;for(let N=0,B=P.length;N<B;N++)v(P[N],b,R,M,E)}function S(w){w.target.removeEventListener("dispose",S);for(const R in l){const M=l[R],E=w.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const i_={[Ka]:Ao,[$a]:tl,[Qa]:nl,[yr]:el,[Ao]:Ka,[tl]:$a,[nl]:Qa,[el]:yr};function r_(n,e){function t(){let z=!1;const se=new Ht;let ve=null;const Ne=new Ht(0,0,0,0);return{setMask:function(oe){ve!==oe&&!z&&(n.colorMask(oe,oe,oe,oe),ve=oe)},setLocked:function(oe){z=oe},setClear:function(oe,ee,Ie,Ke,Mt){Mt===!0&&(oe*=Ke,ee*=Ke,Ie*=Ke),se.set(oe,ee,Ie,Ke),Ne.equals(se)===!1&&(n.clearColor(oe,ee,Ie,Ke),Ne.copy(se))},reset:function(){z=!1,ve=null,Ne.set(-1,0,0,0)}}}function i(){let z=!1,se=!1,ve=null,Ne=null,oe=null;return{setReversed:function(ee){if(se!==ee){const Ie=e.get("EXT_clip_control");ee?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),se=ee;const Ke=oe;oe=null,this.setClear(Ke)}},getReversed:function(){return se},setTest:function(ee){ee?$(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(ee){ve!==ee&&!z&&(n.depthMask(ee),ve=ee)},setFunc:function(ee){if(se&&(ee=i_[ee]),Ne!==ee){switch(ee){case Ka:n.depthFunc(n.NEVER);break;case Ao:n.depthFunc(n.ALWAYS);break;case $a:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=ee}},setLocked:function(ee){z=ee},setClear:function(ee){oe!==ee&&(se&&(ee=1-ee),n.clearDepth(ee),oe=ee)},reset:function(){z=!1,ve=null,Ne=null,oe=null,se=!1}}}function r(){let z=!1,se=null,ve=null,Ne=null,oe=null,ee=null,Ie=null,Ke=null,Mt=null;return{setTest:function(gt){z||(gt?$(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(gt){se!==gt&&!z&&(n.stencilMask(gt),se=gt)},setFunc:function(gt,On,Bn){(ve!==gt||Ne!==On||oe!==Bn)&&(n.stencilFunc(gt,On,Bn),ve=gt,Ne=On,oe=Bn)},setOp:function(gt,On,Bn){(ee!==gt||Ie!==On||Ke!==Bn)&&(n.stencilOp(gt,On,Bn),ee=gt,Ie=On,Ke=Bn)},setLocked:function(gt){z=gt},setClear:function(gt){Mt!==gt&&(n.clearStencil(gt),Mt=gt)},reset:function(){z=!1,se=null,ve=null,Ne=null,oe=null,ee=null,Ie=null,Ke=null,Mt=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,S=null,w=null,b=new Qe(0,0,0),R=0,M=!1,E=null,T=null,P=null,N=null,B=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Y>=2);let ce=null,Me={};const X=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),_e=new Ht().fromArray(X),Pe=new Ht().fromArray(te);function de(z,se,ve,Ne){const oe=new Uint8Array(4),ee=n.createTexture();n.bindTexture(z,ee),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ve;Ie++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(se+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ee}const q={};q[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(yr),fe(!1),ge(fu),$(n.CULL_FACE),st(Ni);function $(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function ae(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function me(z,se){return h[z]!==se?(n.bindFramebuffer(z,se),h[z]=se,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=se),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Le(z,se){let ve=f,Ne=!1;if(z){ve=d.get(se),ve===void 0&&(ve=[],d.set(se,ve));const oe=z.textures;if(ve.length!==oe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ie=oe.length;ee<Ie;ee++)ve[ee]=n.COLOR_ATTACHMENT0+ee;ve.length=oe.length,Ne=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(ve)}function tt(z){return m!==z?(n.useProgram(z),m=z,!0):!1}const je={[vr]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};je[ud]=n.MIN,je[hd]=n.MAX;const D={[fd]:n.ZERO,[Nu]:n.ONE,[dd]:n.SRC_COLOR,[Ja]:n.SRC_ALPHA,[_d]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[To]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function st(z,se,ve,Ne,oe,ee,Ie,Ke,Mt,gt){if(z===Ni){_===!0&&(ae(n.BLEND),_=!1);return}if(_===!1&&($(n.BLEND),_=!0),z!==Iu){if(z!==g||gt!==M){if((p!==vr||v!==vr)&&(n.blendEquation(n.FUNC_ADD),p=vr,v=vr),gt)switch(z){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,x=null,S=null,w=null,b.set(0,0,0),R=0,g=z,M=gt}return}oe=oe||se,ee=ee||ve,Ie=Ie||Ne,(se!==p||oe!==v)&&(n.blendEquationSeparate(je[se],je[oe]),p=se,v=oe),(ve!==y||Ne!==x||ee!==S||Ie!==w)&&(n.blendFuncSeparate(D[ve],D[Ne],D[ee],D[Ie]),y=ve,x=Ne,S=ee,w=Ie),(Ke.equals(b)===!1||Mt!==R)&&(n.blendColor(Ke.r,Ke.g,Ke.b,Mt),b.copy(Ke),R=Mt),g=z,M=!1}function Ue(z,se){z.side===rn?ae(n.CULL_FACE):$(n.CULL_FACE);let ve=z.side===qt;se&&(ve=!ve),fe(ve),z.blending===Hr&&z.transparent===!1?st(Ni):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(z){E!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),E=z)}function ge(z){z!==sd?($(n.CULL_FACE),z!==T&&(z===fu?n.cullFace(n.BACK):z===od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),T=z}function nt(z){z!==P&&(G&&n.lineWidth(z),P=z)}function Se(z,se,ve){z?($(n.POLYGON_OFFSET_FILL),(N!==se||B!==ve)&&(n.polygonOffset(se,ve),N=se,B=ve)):ae(n.POLYGON_OFFSET_FILL)}function qe(z){z?$(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function Rt(z){z===void 0&&(z=n.TEXTURE0+H-1),ce!==z&&(n.activeTexture(z),ce=z)}function Dt(z,se,ve){ve===void 0&&(ce===null?ve=n.TEXTURE0+H-1:ve=ce);let Ne=Me[ve];Ne===void 0&&(Ne={type:void 0,texture:void 0},Me[ve]=Ne),(Ne.type!==z||Ne.texture!==se)&&(ce!==ve&&(n.activeTexture(ve),ce=ve),n.bindTexture(z,se||q[z]),Ne.type=z,Ne.texture=se)}function L(){const z=Me[ce];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(z){_e.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),_e.copy(z))}function We(z){Pe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Pe.copy(z))}function ke(z,se){let ve=l.get(se);ve===void 0&&(ve=new WeakMap,l.set(se,ve));let Ne=ve.get(z);Ne===void 0&&(Ne=n.getUniformBlockIndex(se,z.name),ve.set(z,Ne))}function be(z,se){const Ne=l.get(se).get(z);c.get(se)!==Ne&&(n.uniformBlockBinding(se,Ne,z.__bindingPointIndex),c.set(se,Ne))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,Me={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,S=null,w=null,b=new Qe(0,0,0),R=0,M=!1,E=null,T=null,P=null,N=null,B=null,_e.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:ae,bindFramebuffer:me,drawBuffers:Le,useProgram:tt,setBlending:st,setMaterial:Ue,setFlipSided:fe,setCullFace:ge,setLineWidth:nt,setPolygonOffset:Se,setScissorTest:qe,activeTexture:Rt,bindTexture:Dt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:Oe,texImage3D:ue,updateUBOMapping:ke,uniformBlockBinding:be,texStorage2D:he,texStorage3D:Fe,texSubImage2D:j,texSubImage3D:re,compressedTexSubImage2D:Z,compressedTexSubImage3D:Be,scissor:ye,viewport:We,reset:rt}}function s_(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,A){return f?new OffscreenCanvas(L,A):Do("canvas")}function _(L,A,V){let j=1;const re=Dt(L);if((re.width>V||re.height>V)&&(j=V/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(j*re.width),Be=Math.floor(j*re.height);h===void 0&&(h=m(Z,Be));const he=A?m(Z,Be):h;return he.width=Z,he.height=Be,he.getContext("2d").drawImage(L,0,0,Z,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Z+"x"+Be+")."),he}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,A,V,j,re=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=A;if(A===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),A===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),A===n.RGBA){const Be=re?Co:yt.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Be===Ct?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(L,A){let V;return L?A===null||A===Mr||A===Is?V=n.DEPTH24_STENCIL8:A===vi?V=n.DEPTH32F_STENCIL8:A===Us&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mr||A===Is?V=n.DEPTH_COMPONENT24:A===vi?V=n.DEPTH_COMPONENT32F:A===Us&&(V=n.DEPTH_COMPONENT16),V}function S(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){const A=L.target;A.removeEventListener("dispose",w),R(A),A.isVideoTexture&&u.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),E(A)}function R(L){const A=i.get(L);if(A.__webglInit===void 0)return;const V=L.source,j=d.get(V);if(j){const re=j[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(L),Object.keys(j).length===0&&d.delete(V)}i.remove(L)}function M(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const V=L.source,j=d.get(V);delete j[A.__cacheKey],o.memory.textures--}function E(L){const A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let re=0;re<A.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(A.__webglFramebuffer[j][re]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const V=L.textures;for(let j=0,re=V.length;j<re;j++){const Z=i.get(V[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(L)}let T=0;function P(){T=0}function N(){const L=T;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),T+=1,L}function B(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function H(L,A){const V=i.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,L,A);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function G(L,A){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){q(V,L,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function Y(L,A){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){q(V,L,A);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function W(L,A){const V=i.get(L);if(L.version>0&&V.__version!==L.version){$(V,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}const ce={[nr]:n.REPEAT,[xr]:n.CLAMP_TO_EDGE,[Ro]:n.MIRRORED_REPEAT},Me={[Nn]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[uo]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},X={[zd]:n.NEVER,[Gd]:n.ALWAYS,[Od]:n.LESS,[qu]:n.LEQUAL,[Bd]:n.EQUAL,[Hd]:n.GEQUAL,[kd]:n.GREATER,[Vd]:n.NOTEQUAL};function te(L,A){if(A.type===vi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Pn||A.magFilter===Va||A.magFilter===uo||A.magFilter===Ji||A.minFilter===Pn||A.minFilter===Va||A.minFilter===uo||A.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ce[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ce[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ce[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Me[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Me[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Nn||A.minFilter!==uo&&A.minFilter!==Ji||A.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function _e(L,A){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));const j=A.source;let re=d.get(j);re===void 0&&(re={},d.set(j,re));const Z=B(A);if(Z!==L.__cacheKey){re[Z]===void 0&&(re[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[Z].usedTimes++;const Be=re[L.__cacheKey];Be!==void 0&&(re[L.__cacheKey].usedTimes--,Be.usedTimes===0&&M(A)),L.__cacheKey=Z,L.__webglTexture=re[Z].texture}return V}function Pe(L,A,V){return Math.floor(Math.floor(L/V)/A)}function de(L,A,V,j){const Z=L.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,V,j,A.data);else{Z.sort((ue,ye)=>ue.start-ye.start);let Be=0;for(let ue=1;ue<Z.length;ue++){const ye=Z[Be],We=Z[ue],ke=ye.start+ye.count,be=Pe(We.start,A.width,4),rt=Pe(ye.start,A.width,4);We.start<=ke+1&&be===rt&&Pe(We.start+We.count-1,A.width,4)===be?ye.count=Math.max(ye.count,We.start+We.count-ye.start):(++Be,Z[Be]=We)}Z.length=Be+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ue=0,ye=Z.length;ue<ye;ue++){const We=Z[ue],ke=Math.floor(We.start/4),be=Math.ceil(We.count/4),rt=ke%A.width,z=Math.floor(ke/A.width),se=be,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,rt,z,se,ve,V,j,A.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function q(L,A,V){let j=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=n.TEXTURE_3D);const re=_e(L,A),Z=A.source;t.bindTexture(j,L.__webglTexture,n.TEXTURE0+V);const Be=i.get(Z);if(Z.version!==Be.__version||re===!0){t.activeTexture(n.TEXTURE0+V);const he=yt.getPrimaries(yt.workingColorSpace),Fe=A.colorSpace===Yi?null:yt.getPrimaries(A.colorSpace),Oe=A.colorSpace===Yi||he===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ue=_(A.image,!1,r.maxTextureSize);ue=Rt(A,ue);const ye=s.convert(A.format,A.colorSpace),We=s.convert(A.type);let ke=x(A.internalFormat,ye,We,A.colorSpace,A.isVideoTexture);te(j,A);let be;const rt=A.mipmaps,z=A.isVideoTexture!==!0,se=Be.__version===void 0||re===!0,ve=Z.dataReady,Ne=S(A,ue);if(A.isDepthTexture)ke=v(A.format===Fs,A.type),se&&(z?t.texStorage2D(n.TEXTURE_2D,1,ke,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,ke,ue.width,ue.height,0,ye,We,null));else if(A.isDataTexture)if(rt.length>0){z&&se&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,rt[0].width,rt[0].height);for(let oe=0,ee=rt.length;oe<ee;oe++)be=rt[oe],z?ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,ye,We,be.data):t.texImage2D(n.TEXTURE_2D,oe,ke,be.width,be.height,0,ye,We,be.data);A.generateMipmaps=!1}else z?(se&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,ue.width,ue.height),ve&&de(A,ue,ye,We)):t.texImage2D(n.TEXTURE_2D,0,ke,ue.width,ue.height,0,ye,We,ue.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,rt[0].width,rt[0].height,ue.depth);for(let oe=0,ee=rt.length;oe<ee;oe++)if(be=rt[oe],A.format!==Yn)if(ye!==null)if(z){if(ve)if(A.layerUpdates.size>0){const Ie=xf(be.width,be.height,A.format,A.type);for(const Ke of A.layerUpdates){const Mt=be.data.subarray(Ke*Ie/be.data.BYTES_PER_ELEMENT,(Ke+1)*Ie/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ke,be.width,be.height,1,ye,Mt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,ue.depth,ye,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ke,be.width,be.height,ue.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,ue.depth,ye,We,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ke,be.width,be.height,ue.depth,0,ye,We,be.data)}else{z&&se&&t.texStorage2D(n.TEXTURE_2D,Ne,ke,rt[0].width,rt[0].height);for(let oe=0,ee=rt.length;oe<ee;oe++)be=rt[oe],A.format!==Yn?ye!==null?z?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,ye,We,be.data):t.texImage2D(n.TEXTURE_2D,oe,ke,be.width,be.height,0,ye,We,be.data)}else if(A.isDataArrayTexture)if(z){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ke,ue.width,ue.height,ue.depth),ve)if(A.layerUpdates.size>0){const oe=xf(ue.width,ue.height,A.format,A.type);for(const ee of A.layerUpdates){const Ie=ue.data.subarray(ee*oe/ue.data.BYTES_PER_ELEMENT,(ee+1)*oe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ue.width,ue.height,1,ye,We,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ye,We,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ue.width,ue.height,ue.depth,0,ye,We,ue.data);else if(A.isData3DTexture)z?(se&&t.texStorage3D(n.TEXTURE_3D,Ne,ke,ue.width,ue.height,ue.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ye,We,ue.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ue.width,ue.height,ue.depth,0,ye,We,ue.data);else if(A.isFramebufferTexture){if(se)if(z)t.texStorage2D(n.TEXTURE_2D,Ne,ke,ue.width,ue.height);else{let oe=ue.width,ee=ue.height;for(let Ie=0;Ie<Ne;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,ke,oe,ee,0,ye,We,null),oe>>=1,ee>>=1}}else if(rt.length>0){if(z&&se){const oe=Dt(rt[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ke,oe.width,oe.height)}for(let oe=0,ee=rt.length;oe<ee;oe++)be=rt[oe],z?ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ye,We,be):t.texImage2D(n.TEXTURE_2D,oe,ke,ye,We,be);A.generateMipmaps=!1}else if(z){if(se){const oe=Dt(ue);t.texStorage2D(n.TEXTURE_2D,Ne,ke,oe.width,oe.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,We,ue)}else t.texImage2D(n.TEXTURE_2D,0,ke,ye,We,ue);g(A)&&p(j),Be.__version=Z.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function $(L,A,V){if(A.image.length!==6)return;const j=_e(L,A),re=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const Z=i.get(re);if(re.version!==Z.__version||j===!0){t.activeTexture(n.TEXTURE0+V);const Be=yt.getPrimaries(yt.workingColorSpace),he=A.colorSpace===Yi?null:yt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Yi||Be===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const Oe=A.isCompressedTexture||A.image[0].isCompressedTexture,ue=A.image[0]&&A.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!Oe&&!ue?ye[ee]=_(A.image[ee],!0,r.maxCubemapSize):ye[ee]=ue?A.image[ee].image:A.image[ee],ye[ee]=Rt(A,ye[ee]);const We=ye[0],ke=s.convert(A.format,A.colorSpace),be=s.convert(A.type),rt=x(A.internalFormat,ke,be,A.colorSpace),z=A.isVideoTexture!==!0,se=Z.__version===void 0||j===!0,ve=re.dataReady;let Ne=S(A,We);te(n.TEXTURE_CUBE_MAP,A);let oe;if(Oe){z&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,rt,We.width,We.height);for(let ee=0;ee<6;ee++){oe=ye[ee].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){const Ke=oe[Ie];A.format!==Yn?ke!==null?z?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ke.width,Ke.height,ke,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,rt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ke.width,Ke.height,ke,be,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,rt,Ke.width,Ke.height,0,ke,be,Ke.data)}}}else{if(oe=A.mipmaps,z&&se){oe.length>0&&Ne++;const ee=Dt(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,rt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ue){z?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,ke,be,ye[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,ye[ee].width,ye[ee].height,0,ke,be,ye[ee].data);for(let Ie=0;Ie<oe.length;Ie++){const Mt=oe[Ie].image[ee].image;z?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,Mt.width,Mt.height,ke,be,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,rt,Mt.width,Mt.height,0,ke,be,Mt.data)}}else{z?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,be,ye[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,ke,be,ye[ee]);for(let Ie=0;Ie<oe.length;Ie++){const Ke=oe[Ie];z?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,ke,be,Ke.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,rt,ke,be,Ke.image[ee])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),Z.__version=re.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ae(L,A,V,j,re,Z){const Be=s.convert(V.format,V.colorSpace),he=s.convert(V.type),Fe=x(V.internalFormat,Be,he,V.colorSpace),Oe=i.get(A),ue=i.get(V);if(ue.__renderTarget=A,!Oe.__hasExternalTextures){const ye=Math.max(1,A.width>>Z),We=Math.max(1,A.height>>Z);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Z,Fe,ye,We,A.depth,0,Be,he,null):t.texImage2D(re,Z,Fe,ye,We,0,Be,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,re,ue.__webglTexture,0,nt(A)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,re,ue.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(L,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const j=A.depthTexture,re=j&&j.isDepthTexture?j.type:null,Z=v(A.stencilBuffer,re),Be=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=nt(A);Se(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Z,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,L)}else{const j=A.textures;for(let re=0;re<j.length;re++){const Z=j[re],Be=s.convert(Z.format,Z.colorSpace),he=s.convert(Z.type),Fe=x(Z.internalFormat,Be,he,Z.colorSpace),Oe=nt(A);V&&Se(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Fe,A.width,A.height):Se(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Fe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);const re=j.__webglTexture,Z=nt(A);if(A.depthTexture.format===Ns)Se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(A.depthTexture.format===Fs)Se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function tt(L){const A=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){const re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=j}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const j=L.texture.mipmaps;j&&j.length>0?Le(A.__webglFramebuffer[0],L):Le(A.__webglFramebuffer,L)}else if(V){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=n.createRenderbuffer(),me(A.__webglDepthbuffer[j],L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}else{const j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),me(A.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(L,A,V){const j=i.get(L);A!==void 0&&ae(j.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&tt(L)}function D(L){const A=L.texture,V=i.get(L),j=i.get(A);L.addEventListener("dispose",b);const re=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Be=re.length>1;if(Be||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=A.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)V.__webglFramebuffer[he][Fe]=n.createFramebuffer()}else V.__webglFramebuffer[he]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<A.mipmaps.length;he++)V.__webglFramebuffer[he]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Be)for(let he=0,Fe=re.length;he<Fe;he++){const Oe=i.get(re[he]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Se(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<re.length;he++){const Fe=re[he];V.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const Oe=s.convert(Fe.format,Fe.colorSpace),ue=s.convert(Fe.type),ye=x(Fe.internalFormat,Oe,ue,Fe.colorSpace,L.isXRRenderTarget===!0),We=nt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,ye,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,V.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),me(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),te(n.TEXTURE_CUBE_MAP,A);for(let he=0;he<6;he++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)ae(V.__webglFramebuffer[he][Fe],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe);else ae(V.__webglFramebuffer[he],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let he=0,Fe=re.length;he<Fe;he++){const Oe=re[he],ue=i.get(Oe);let ye=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ue.__webglTexture),te(ye,Oe),ae(V.__webglFramebuffer,L,Oe,n.COLOR_ATTACHMENT0+he,ye,0),g(Oe)&&p(ye)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,j.__webglTexture),te(he,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)ae(V.__webglFramebuffer[Fe],L,A,n.COLOR_ATTACHMENT0,he,Fe);else ae(V.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,he,0);g(A)&&p(he),t.unbindTexture()}L.depthBuffer&&tt(L)}function st(L){const A=L.textures;for(let V=0,j=A.length;V<j;V++){const re=A[V];if(g(re)){const Z=y(L),Be=i.get(re).__webglTexture;t.bindTexture(Z,Be),p(Z),t.unbindTexture()}}}const Ue=[],fe=[];function ge(L){if(L.samples>0){if(Se(L)===!1){const A=L.textures,V=L.width,j=L.height;let re=n.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(L),he=A.length>1;if(he)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);const Fe=L.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);const ue=i.get(A[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,re,n.NEAREST),c===!0&&(Ue.length=0,fe.length=0,Ue.push(n.COLOR_ATTACHMENT0+Oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ue.push(Z),fe.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);const ue=i.get(A[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function nt(L){return Math.min(r.maxSamples,L.samples)}function Se(L){const A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(L){const A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Rt(L,A){const V=L.colorSpace,j=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==jr&&V!==Yi&&(yt.getTransfer(V)===Ct?(j!==Yn||re!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Se}function wp(n,e){function t(i,r=Yi){let s;const o=yt.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ou)return n.BYTE;if(i===Bu)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===es)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===Yn)return n.RGBA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===qo)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===Wu)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===vo)if(o===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===po)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===po)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===ol||i===al||i===ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===ul||i===hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cl||i===ul)return o===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fl||i===dl||i===pl||i===ml||i===gl||i===vl||i===xl||i===_l||i===yl||i===Ml||i===Sl||i===bl||i===El||i===wl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===Rl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return o===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Pl||i===Ll||i===Dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`;class l_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ih(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c_ extends ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new l_,p={},y=t.getContextAttributes();let x=null,v=null;const S=[],w=[],b=new xe;let R=null;const M=new Xn;M.viewport=new Ht;const E=new Xn;E.viewport=new Ht;const T=[M,E],P=new _p;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=S[q];return $===void 0&&($=new Ha,S[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=S[q];return $===void 0&&($=new Ha,S[q]=$),$.getGripSpace()},this.getHand=function(q){let $=S[q];return $===void 0&&($=new Ha,S[q]=$),$.getHandSpace()};function H(q){const $=w.indexOf(q.inputSource);if($===-1)return;const ae=S[$];ae!==void 0&&(ae.update(q.inputSource,q.frame,l||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Y);for(let q=0;q<S.length;q++){const $=w[q];$!==null&&(w[q]=null,S[q].disconnect($))}N=null,B=null,g.reset();for(const q in p)delete p[q];e.setRenderTarget(x),f=null,d=null,h=null,r=null,v=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,Le=null;y.depth&&(Le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Fs:Ns,me=y.stencil?Is:Mr);const tt={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(tt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Sr(d.textureWidth,d.textureHeight,{format:Yn,type:Mi,depthTexture:new nh(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Sr(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(q){for(let $=0;$<q.removed.length;$++){const ae=q.removed[$],me=w.indexOf(ae);me>=0&&(w[me]=null,S[me].disconnect(ae))}for(let $=0;$<q.added.length;$++){const ae=q.added[$];let me=w.indexOf(ae);if(me===-1){for(let tt=0;tt<S.length;tt++)if(tt>=w.length){w.push(ae),me=tt;break}else if(w[tt]===null){w[tt]=ae,me=tt;break}if(me===-1)break}const Le=S[me];Le&&Le.connect(ae)}}const W=new U,ce=new U;function Me(q,$,ae){W.setFromMatrixPosition($.matrixWorld),ce.setFromMatrixPosition(ae.matrixWorld);const me=W.distanceTo(ce),Le=$.projectionMatrix.elements,tt=ae.projectionMatrix.elements,je=Le[14]/(Le[10]-1),D=Le[14]/(Le[10]+1),st=(Le[9]+1)/Le[5],Ue=(Le[9]-1)/Le[5],fe=(Le[8]-1)/Le[0],ge=(tt[8]+1)/tt[0],nt=je*fe,Se=je*ge,qe=me/(-fe+ge),Rt=qe*-fe;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Rt),q.translateZ(qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Le[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Dt=je+qe,L=D+qe,A=nt-Rt,V=Se+(me-Rt),j=st*D/L*Dt,re=Ue*D/L*Dt;q.projectionMatrix.makePerspective(A,V,j,re,Dt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function X(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let $=q.near,ae=q.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),P.near=E.near=M.near=$,P.far=E.far=M.far=ae,(N!==P.near||B!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,B=P.far),P.layers.mask=q.layers.mask|6,M.layers.mask=P.layers.mask&3,E.layers.mask=P.layers.mask&5;const me=q.parent,Le=P.cameras;X(P,me);for(let tt=0;tt<Le.length;tt++)X(Le[tt],me);Le.length===2?Me(P,M,E):P.projectionMatrix.copy(M.projectionMatrix),te(q,P,me)};function te(q,$,ae){ae===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Lo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(q){return p[q]};let _e=null;function Pe(q,$){if(u=$.getViewerPose(l||o),m=$,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let me=!1;ae.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let D=0;D<ae.length;D++){const st=ae[D];let Ue=null;if(f!==null)Ue=f.getViewport(st);else{const ge=h.getViewSubImage(d,st);Ue=ge.viewport,D===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let fe=T[D];fe===void 0&&(fe=new Xn,fe.layers.enable(D),fe.viewport=new Ht,T[D]=fe),fe.matrix.fromArray(st.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(st.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),D===0&&(P.matrix.copy(fe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(fe)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const D=h.getDepthInformation(ae[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<ae.length;D++){const st=ae[D].camera;if(st){let Ue=p[st];Ue||(Ue=new ih,p[st]=Ue);const fe=h.getCameraImage(st);Ue.sourceTexture=fe}}}}for(let ae=0;ae<S.length;ae++){const me=w[ae],Le=S[ae];me!==null&&Le!==void 0&&Le.update(me,$,l||o)}_e&&_e(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}const de=new yp;de.setAnimationLoop(Pe),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}}const Dr=new xn,u_=new Tt;function h_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Kd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Dr.copy(v),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),g.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(Dr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function f_(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;i.uniformBlockBinding(y,v)}function l(y,x){let v=r[y.id];v===void 0&&(m(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",g));const S=x.program;i.updateUBOMapping(y,S);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function u(y){const x=h();y.__bindingPointIndex=x;const v=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=r[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,b=v.length;w<b;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,E=R.length;M<E;M++){const T=R[M];if(f(T,w,M,S)===!0){const P=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let B=0;for(let H=0;H<N.length;H++){const G=N[H],Y=_(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,P+B,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,v,S){const w=y.value,b=x+"_"+v;if(S[b]===void 0)return typeof w=="number"||typeof w=="boolean"?S[b]=w:S[b]=w.clone(),!0;{const R=S[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[b]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(y){const x=y.uniforms;let v=0;const S=16;for(let b=0,R=x.length;b<R;b++){const M=Array.isArray(x[b])?x[b]:[x[b]];for(let E=0,T=M.length;E<T;E++){const P=M[E],N=Array.isArray(P.value)?P.value:[P.value];for(let B=0,H=N.length;B<H;B++){const G=N[B],Y=_(G),W=v%S,ce=W%Y.boundary,Me=W+ce;v+=ce,Me!==0&&S-Me<Y.storage&&(v+=S-Me),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Y.storage}}}const w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Tp{constructor(e={}){const{canvas:t=Xd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=Mn;let w=0,b=0,R=null,M=-1,E=null;const T=new Ht,P=new Ht;let N=null;const B=new Qe(0);let H=0,G=t.width,Y=t.height,W=1,ce=null,Me=null;const X=new Ht(0,0,G,Y),te=new Ht(0,0,G,Y);let _e=!1;const Pe=new tc;let de=!1,q=!1;const $=new Tt,ae=new U,me=new Ht,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function je(){return R===null?W:1}let D=i;function st(C,I){return t.getContext(C,I)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",oe,!1),D===null){const I="webgl2";if(D=st(I,C),D===null)throw st(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ue,fe,ge,nt,Se,qe,Rt,Dt,L,A,V,j,re,Z,Be,he,Fe,Oe,ue,ye,We,ke,be,rt;function z(){Ue=new Ev(D),Ue.init(),ke=new wp(D,Ue),fe=new vv(D,Ue,e,ke),ge=new r_(D,Ue),fe.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),nt=new Av(D),Se=new Xx,qe=new s_(D,Ue,ge,Se,fe,ke,nt),Rt=new _v(v),Dt=new bv(v),L=new U0(D),be=new mv(D,L),A=new wv(D,L,nt,be),V=new Cv(D,A,L,nt),ue=new Rv(D,fe,qe),he=new xv(Se),j=new Wx(v,Rt,Dt,Ue,fe,be,he),re=new h_(v,Se),Z=new Yx,Be=new Qx(Ue),Oe=new pv(v,Rt,Dt,ge,V,f,c),Fe=new n_(v,V,fe),rt=new f_(D,nt,fe,ge),ye=new gv(D,Ue,nt),We=new Tv(D,Ue,nt),nt.programs=j.programs,v.capabilities=fe,v.extensions=Ue,v.properties=Se,v.renderLists=Z,v.shadowMap=Fe,v.state=ge,v.info=nt}z();const se=new c_(v,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(G,Y,!1))},this.getSize=function(C){return C.set(G,Y)},this.setSize=function(C,I,O=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,Y=I,t.width=Math.floor(C*W),t.height=Math.floor(I*W),O===!0&&(t.style.width=C+"px",t.style.height=I+"px"),this.setViewport(0,0,C,I)},this.getDrawingBufferSize=function(C){return C.set(G*W,Y*W).floor()},this.setDrawingBufferSize=function(C,I,O){G=C,Y=I,W=O,t.width=Math.floor(C*O),t.height=Math.floor(I*O),this.setViewport(0,0,C,I)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(X)},this.setViewport=function(C,I,O,k){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,I,O,k),ge.viewport(T.copy(X).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(te)},this.setScissor=function(C,I,O,k){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,I,O,k),ge.scissor(P.copy(te).multiplyScalar(W).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(C){ge.setScissorTest(_e=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,I=!0,O=!0){let k=0;if(C){let F=!1;if(R!==null){const ne=R.texture.format;F=ne===Kl||ne===Jl||ne===Zl}if(F){const ne=R.texture.type,le=ne===Mi||ne===Mr||ne===Us||ne===Is||ne===Yl||ne===jl,Te=Oe.getClearColor(),Ae=Oe.getClearAlpha(),Ze=Te.r,$e=Te.g,Ve=Te.b;le?(m[0]=Ze,m[1]=$e,m[2]=Ve,m[3]=Ae,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Ze,_[1]=$e,_[2]=Ve,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else k|=D.COLOR_BUFFER_BIT}I&&(k|=D.DEPTH_BUFFER_BIT),O&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Oe.dispose(),Z.dispose(),Be.dispose(),Se.dispose(),Rt.dispose(),Dt.dispose(),V.dispose(),be.dispose(),rt.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Bn),se.removeEventListener("sessionend",is),Kn.stop()};function ve(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const C=nt.autoReset,I=Fe.enabled,O=Fe.autoUpdate,k=Fe.needsUpdate,F=Fe.type;z(),nt.autoReset=C,Fe.enabled=I,Fe.autoUpdate=O,Fe.needsUpdate=k,Fe.type=F}function oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){const I=C.target;I.removeEventListener("dispose",ee),Ie(I)}function Ie(C){Ke(C),Se.remove(C)}function Ke(C){const I=Se.get(C).programs;I!==void 0&&(I.forEach(function(O){j.releaseProgram(O)}),C.isShaderMaterial&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,I,O,k,F,ne){I===null&&(I=Le);const le=F.isMesh&&F.matrixWorld.determinant()<0,Te=De(C,I,O,k,F);ge.setMaterial(k,le);let Ae=O.index,Ze=1;if(k.wireframe===!0){if(Ae=A.getWireframeAttribute(O),Ae===void 0)return;Ze=2}const $e=O.drawRange,Ve=O.attributes.position;let ft=$e.start*Ze,St=($e.start+$e.count)*Ze;ne!==null&&(ft=Math.max(ft,ne.start*Ze),St=Math.min(St,(ne.start+ne.count)*Ze)),Ae!==null?(ft=Math.max(ft,0),St=Math.min(St,Ae.count)):Ve!=null&&(ft=Math.max(ft,0),St=Math.min(St,Ve.count));const It=St-ft;if(It<0||It===1/0)return;be.setup(F,k,Te,O,Ae);let Et,wt=ye;if(Ae!==null&&(Et=L.get(Ae),wt=We,wt.setIndex(Et)),F.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*je()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(F.isLine){let He=k.linewidth;He===void 0&&(He=1),ge.setLineWidth(He*je()),F.isLineSegments?wt.setMode(D.LINES):F.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else F.isPoints?wt.setMode(D.POINTS):F.isSprite&&wt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))wt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const He=F._multiDrawStarts,Ot=F._multiDrawCounts,mt=F._multiDrawCount,wn=Ae?L.get(Ae).bytesPerElement:1,cr=Se.get(k).currentProgram.getUniforms();for(let fn=0;fn<mt;fn++)cr.setValue(D,"_gl_DrawID",fn),wt.render(He[fn]/wn,Ot[fn])}else if(F.isInstancedMesh)wt.renderInstances(ft,It,F.count);else if(O.isInstancedBufferGeometry){const He=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ot=Math.min(O.instanceCount,He);wt.renderInstances(ft,It,Ot)}else wt.render(ft,It)};function Mt(C,I,O){C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=qt,C.needsUpdate=!0,ss(C,I,O),C.side=tr,C.needsUpdate=!0,ss(C,I,O),C.side=rn):ss(C,I,O)}this.compile=function(C,I,O=null){O===null&&(O=C),p=Be.get(O),p.init(I),x.push(p),O.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),C!==O&&C.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const k=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ne=F.material;if(ne)if(Array.isArray(ne))for(let le=0;le<ne.length;le++){const Te=ne[le];Mt(Te,O,F),k.add(Te)}else Mt(ne,O,F),k.add(ne)}),p=x.pop(),k},this.compileAsync=function(C,I,O=null){const k=this.compile(C,I,O);return new Promise(F=>{function ne(){if(k.forEach(function(le){Se.get(le).currentProgram.isReady()&&k.delete(le)}),k.size===0){F(C);return}setTimeout(ne,10)}Ue.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let gt=null;function On(C){gt&&gt(C)}function Bn(){Kn.stop()}function is(){Kn.start()}const Kn=new yp;Kn.setAnimationLoop(On),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(C){gt=C,se.setAnimationLoop(C),C===null?Kn.stop():Kn.start()},se.addEventListener("sessionstart",Bn),se.addEventListener("sessionend",is),this.render=function(C,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(I),I=se.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,I,R),p=Be.get(C,x.length),p.init(I),x.push(p),$.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Pe.setFromProjectionMatrix($,xi,I.reversedDepth),q=this.localClippingEnabled,de=he.init(this.clippingPlanes,q),g=Z.get(C,y.length),g.init(),y.push(g),se.enabled===!0&&se.isPresenting===!0){const ne=v.xr.getDepthSensingMesh();ne!==null&&lr(ne,I,-1/0,v.sortObjects)}lr(C,I,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ce,Me),tt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,tt&&Oe.addToRenderList(g,C),this.info.render.frame++,de===!0&&he.beginShadows();const O=p.state.shadowsArray;Fe.render(O,C,I),de===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=g.opaque,F=g.transmissive;if(p.setupLights(),I.isArrayCamera){const ne=I.cameras;if(F.length>0)for(let le=0,Te=ne.length;le<Te;le++){const Ae=ne[le];rs(k,F,C,Ae)}tt&&Oe.render(C);for(let le=0,Te=ne.length;le<Te;le++){const Ae=ne[le];ia(g,C,Ae,Ae.viewport)}}else F.length>0&&rs(k,F,C,I),tt&&Oe.render(C),ia(g,C,I);R!==null&&b===0&&(qe.updateMultisampleRenderTarget(R),qe.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,I),be.resetDefaultState(),M=-1,E=null,x.pop(),x.length>0?(p=x[x.length-1],de===!0&&he.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function lr(C,I,O,k){if(C.visible===!1)return;if(C.layers.test(I.layers)){if(C.isGroup)O=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(I);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Pe.intersectsSprite(C)){k&&me.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);const le=V.update(C),Te=C.material;Te.visible&&g.push(C,le,Te,O,me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Pe.intersectsObject(C))){const le=V.update(C),Te=C.material;if(k&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),me.copy(C.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),me.copy(le.boundingSphere.center)),me.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Te)){const Ae=le.groups;for(let Ze=0,$e=Ae.length;Ze<$e;Ze++){const Ve=Ae[Ze],ft=Te[Ve.materialIndex];ft&&ft.visible&&g.push(C,le,ft,O,me.z,Ve)}}else Te.visible&&g.push(C,le,Te,O,me.z,null)}}const ne=C.children;for(let le=0,Te=ne.length;le<Te;le++)lr(ne[le],I,O,k)}function ia(C,I,O,k){const F=C.opaque,ne=C.transmissive,le=C.transparent;p.setupLightsView(O),de===!0&&he.setGlobalState(v.clippingPlanes,O),k&&ge.viewport(T.copy(k)),F.length>0&&ai(F,I,O),ne.length>0&&ai(ne,I,O),le.length>0&&ai(le,I,O),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function rs(C,I,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Sr(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?es:Mi,minFilter:Ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const ne=p.state.transmissionRenderTarget[k.id],le=k.viewport||T;ne.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);const Te=v.getRenderTarget(),Ae=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(B),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Oe.render(O);const $e=v.toneMapping;v.toneMapping=Ki;const Ve=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),de===!0&&he.setGlobalState(v.clippingPlanes,k),ai(C,O,k),qe.updateMultisampleRenderTarget(ne),qe.updateRenderTargetMipmap(ne),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let St=0,It=I.length;St<It;St++){const Et=I[St],wt=Et.object,He=Et.geometry,Ot=Et.material,mt=Et.group;if(Ot.side===rn&&wt.layers.test(k.layers)){const wn=Ot.side;Ot.side=qt,Ot.needsUpdate=!0,ki(wt,O,k,He,Ot,mt),Ot.side=wn,Ot.needsUpdate=!0,ft=!0}}ft===!0&&(qe.updateMultisampleRenderTarget(ne),qe.updateRenderTargetMipmap(ne))}v.setRenderTarget(Te,Ae,Ze),v.setClearColor(B,H),Ve!==void 0&&(k.viewport=Ve),v.toneMapping=$e}function ai(C,I,O){const k=I.isScene===!0?I.overrideMaterial:null;for(let F=0,ne=C.length;F<ne;F++){const le=C[F],Te=le.object,Ae=le.geometry,Ze=le.group;let $e=le.material;$e.allowOverride===!0&&k!==null&&($e=k),Te.layers.test(O.layers)&&ki(Te,I,O,Ae,$e,Ze)}}function ki(C,I,O,k,F,ne){C.onBeforeRender(v,I,O,k,F,ne),C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(v,I,O,k,C,ne),F.transparent===!0&&F.side===rn&&F.forceSinglePass===!1?(F.side=qt,F.needsUpdate=!0,v.renderBufferDirect(O,I,k,F,C,ne),F.side=tr,F.needsUpdate=!0,v.renderBufferDirect(O,I,k,F,C,ne),F.side=rn):v.renderBufferDirect(O,I,k,F,C,ne),C.onAfterRender(v,I,O,k,F,ne)}function ss(C,I,O){I.isScene!==!0&&(I=Le);const k=Se.get(C),F=p.state.lights,ne=p.state.shadowsArray,le=F.state.version,Te=j.getParameters(C,F.state,ne,I,O),Ae=j.getProgramCacheKey(Te);let Ze=k.programs;k.environment=C.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(C.isMeshStandardMaterial?Dt:Rt).get(C.envMap||k.environment),k.envMapRotation=k.environment!==null&&C.envMap===null?I.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",ee),Ze=new Map,k.programs=Ze);let $e=Ze.get(Ae);if($e!==void 0){if(k.currentProgram===$e&&k.lightsStateVersion===le)return Re(C,Te),$e}else Te.uniforms=j.getUniforms(C),C.onBeforeCompile(Te,v),$e=j.acquireProgram(Te,Ae),Ze.set(Ae,$e),k.uniforms=Te.uniforms;const Ve=k.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=he.uniform),Re(C,Te),k.needsLights=K(C),k.lightsStateVersion=le,k.needsLights&&(Ve.ambientLightColor.value=F.state.ambient,Ve.lightProbe.value=F.state.probe,Ve.directionalLights.value=F.state.directional,Ve.directionalLightShadows.value=F.state.directionalShadow,Ve.spotLights.value=F.state.spot,Ve.spotLightShadows.value=F.state.spotShadow,Ve.rectAreaLights.value=F.state.rectArea,Ve.ltc_1.value=F.state.rectAreaLTC1,Ve.ltc_2.value=F.state.rectAreaLTC2,Ve.pointLights.value=F.state.point,Ve.pointLightShadows.value=F.state.pointShadow,Ve.hemisphereLights.value=F.state.hemi,Ve.directionalShadowMap.value=F.state.directionalShadowMap,Ve.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ve.spotShadowMap.value=F.state.spotShadowMap,Ve.spotLightMatrix.value=F.state.spotLightMatrix,Ve.spotLightMap.value=F.state.spotLightMap,Ve.pointShadowMap.value=F.state.pointShadowMap,Ve.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=$e,k.uniformsList=null,$e}function ra(C){if(C.uniformsList===null){const I=C.currentProgram.getUniforms();C.uniformsList=Wa.seqWithValue(I.seq,C.uniforms)}return C.uniformsList}function Re(C,I){const O=Se.get(C);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function De(C,I,O,k,F){I.isScene!==!0&&(I=Le),qe.resetTextureUnits();const ne=I.fog,le=k.isMeshStandardMaterial?I.environment:null,Te=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:jr,Ae=(k.isMeshStandardMaterial?Dt:Rt).get(k.envMap||le),Ze=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,$e=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ve=!!O.morphAttributes.position,ft=!!O.morphAttributes.normal,St=!!O.morphAttributes.color;let It=Ki;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=v.toneMapping);const Et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,wt=Et!==void 0?Et.length:0,He=Se.get(k),Ot=p.state.lights;if(de===!0&&(q===!0||C!==E)){const sn=C===E&&k.id===M;he.setState(k,C,sn)}let mt=!1;k.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ot.state.version||He.outputColorSpace!==Te||F.isBatchedMesh&&He.batching===!1||!F.isBatchedMesh&&He.batching===!0||F.isBatchedMesh&&He.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&He.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&He.instancing===!1||!F.isInstancedMesh&&He.instancing===!0||F.isSkinnedMesh&&He.skinning===!1||!F.isSkinnedMesh&&He.skinning===!0||F.isInstancedMesh&&He.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&He.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&He.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&He.instancingMorph===!1&&F.morphTexture!==null||He.envMap!==Ae||k.fog===!0&&He.fog!==ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==$e||He.morphTargets!==Ve||He.morphNormals!==ft||He.morphColors!==St||He.toneMapping!==It||He.morphTargetsCount!==wt)&&(mt=!0):(mt=!0,He.__version=k.version);let wn=He.currentProgram;mt===!0&&(wn=ss(k,I,F));let cr=!1,fn=!1,li=!1;const _t=wn.getUniforms(),mn=He.uniforms;if(ge.useProgram(wn.program)&&(cr=!0,fn=!0,li=!0),k.id!==M&&(M=k.id,fn=!0),cr||E!==C){ge.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(D,"projectionMatrix",C.projectionMatrix),_t.setValue(D,"viewMatrix",C.matrixWorldInverse);const on=_t.map.cameraPosition;on!==void 0&&on.setValue(D,ae.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&_t.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_t.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,fn=!0,li=!0)}if(F.isSkinnedMesh){_t.setOptional(D,F,"bindMatrix"),_t.setOptional(D,F,"bindMatrixInverse");const sn=F.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),_t.setValue(D,"boneTexture",sn.boneTexture,qe))}F.isBatchedMesh&&(_t.setOptional(D,F,"batchingTexture"),_t.setValue(D,"batchingTexture",F._matricesTexture,qe),_t.setOptional(D,F,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",F._indirectTexture,qe),_t.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&_t.setValue(D,"batchingColorTexture",F._colorsTexture,qe));const Tn=O.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ue.update(F,O,wn),(fn||He.receiveShadow!==F.receiveShadow)&&(He.receiveShadow=F.receiveShadow,_t.setValue(D,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(mn.envMap.value=Ae,mn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(mn.envMapIntensity.value=I.environmentIntensity),fn&&(_t.setValue(D,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&ze(mn,li),ne&&k.fog===!0&&re.refreshFogUniforms(mn,ne),re.refreshMaterialUniforms(mn,k,W,Y,p.state.transmissionRenderTarget[C.id]),Wa.upload(D,ra(He),mn,qe)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Wa.upload(D,ra(He),mn,qe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_t.setValue(D,"center",F.center),_t.setValue(D,"modelViewMatrix",F.modelViewMatrix),_t.setValue(D,"normalMatrix",F.normalMatrix),_t.setValue(D,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const sn=k.uniformsGroups;for(let on=0,kn=sn.length;on<kn;on++){const Ei=sn[on];rt.update(Ei,wn),rt.bind(Ei,wn)}}return wn}function ze(C,I){C.ambientLightColor.needsUpdate=I,C.lightProbe.needsUpdate=I,C.directionalLights.needsUpdate=I,C.directionalLightShadows.needsUpdate=I,C.pointLights.needsUpdate=I,C.pointLightShadows.needsUpdate=I,C.spotLights.needsUpdate=I,C.spotLightShadows.needsUpdate=I,C.rectAreaLights.needsUpdate=I,C.hemisphereLights.needsUpdate=I}function K(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,I,O){const k=Se.get(C);k.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Se.get(C.texture).__webglTexture=I,Se.get(C.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:O,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,I){const O=Se.get(C);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const Ye=D.createFramebuffer();this.setRenderTarget=function(C,I=0,O=0){R=C,w=I,b=O;let k=!0,F=null,ne=!1,le=!1;if(C){const Ae=Se.get(C);if(Ae.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(D.FRAMEBUFFER,null),k=!1;else if(Ae.__webglFramebuffer===void 0)qe.setupRenderTarget(C);else if(Ae.__hasExternalTextures)qe.rebindTextures(C,Se.get(C.texture).__webglTexture,Se.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ve=C.depthTexture;if(Ae.__boundDepthTexture!==Ve){if(Ve!==null&&Se.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(C)}}const Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(le=!0);const $e=Se.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[I])?F=$e[I][O]:F=$e[I],ne=!0):C.samples>0&&qe.useMultisampledRTT(C)===!1?F=Se.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?F=$e[O]:F=$e,T.copy(C.viewport),P.copy(C.scissor),N=C.scissorTest}else T.copy(X).multiplyScalar(W).floor(),P.copy(te).multiplyScalar(W).floor(),N=_e;if(O!==0&&(F=Ye),ge.bindFramebuffer(D.FRAMEBUFFER,F)&&k&&ge.drawBuffers(C,F),ge.viewport(T),ge.scissor(P),ge.setScissorTest(N),ne){const Ae=Se.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,O)}else if(le){const Ae=I;for(let Ze=0;Ze<C.textures.length;Ze++){const $e=Se.get(C.textures[Ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,O,Ae)}}else if(C!==null&&O!==0){const Ae=Se.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,O)}M=-1},this.readRenderTargetPixels=function(C,I,O,k,F,ne,le,Te=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&le!==void 0&&(Ae=Ae[le]),Ae){ge.bindFramebuffer(D.FRAMEBUFFER,Ae);try{const Ze=C.textures[Te],$e=Ze.format,Ve=Ze.type;if(!fe.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=C.width-k&&O>=0&&O<=C.height-F&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(I,O,k,F,ke.convert($e),ke.convert(Ve),ne))}finally{const Ze=R!==null?Se.get(R).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,I,O,k,F,ne,le,Te=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&le!==void 0&&(Ae=Ae[le]),Ae)if(I>=0&&I<=C.width-k&&O>=0&&O<=C.height-F){ge.bindFramebuffer(D.FRAMEBUFFER,Ae);const Ze=C.textures[Te],$e=Ze.format,Ve=Ze.type;if(!fe.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.bufferData(D.PIXEL_PACK_BUFFER,ne.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(I,O,k,F,ke.convert($e),ke.convert(Ve),0);const St=R!==null?Se.get(R).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,St);const It=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dm(D,It,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ne),D.deleteBuffer(ft),D.deleteSync(It),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,I=null,O=0){const k=Math.pow(2,-O),F=Math.floor(C.image.width*k),ne=Math.floor(C.image.height*k),le=I!==null?I.x:0,Te=I!==null?I.y:0;qe.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,le,Te,F,ne),ge.unbindTexture()};const vt=D.createFramebuffer(),Vi=D.createFramebuffer();this.copyTextureToTexture=function(C,I,O=null,k=null,F=0,ne=null){ne===null&&(F!==0?(Uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=F,F=0):ne=0);let le,Te,Ae,Ze,$e,Ve,ft,St,It;const Et=C.isCompressedTexture?C.mipmaps[ne]:C.image;if(O!==null)le=O.max.x-O.min.x,Te=O.max.y-O.min.y,Ae=O.isBox3?O.max.z-O.min.z:1,Ze=O.min.x,$e=O.min.y,Ve=O.isBox3?O.min.z:0;else{const Tn=Math.pow(2,-F);le=Math.floor(Et.width*Tn),Te=Math.floor(Et.height*Tn),C.isDataArrayTexture?Ae=Et.depth:C.isData3DTexture?Ae=Math.floor(Et.depth*Tn):Ae=1,Ze=0,$e=0,Ve=0}k!==null?(ft=k.x,St=k.y,It=k.z):(ft=0,St=0,It=0);const wt=ke.convert(I.format),He=ke.convert(I.type);let Ot;I.isData3DTexture?(qe.setTexture3D(I,0),Ot=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(qe.setTexture2DArray(I,0),Ot=D.TEXTURE_2D_ARRAY):(qe.setTexture2D(I,0),Ot=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const mt=D.getParameter(D.UNPACK_ROW_LENGTH),wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),cr=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),li=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const _t=C.isDataArrayTexture||C.isData3DTexture,mn=I.isDataArrayTexture||I.isData3DTexture;if(C.isDepthTexture){const Tn=Se.get(C),sn=Se.get(I),on=Se.get(Tn.__renderTarget),kn=Se.get(sn.__renderTarget);ge.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Ei=0;Ei<Ae;Ei++)_t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(C).__webglTexture,F,Ve+Ei),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,ne,It+Ei)),D.blitFramebuffer(Ze,$e,le,Te,ft,St,le,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||C.isRenderTargetTexture||Se.has(C)){const Tn=Se.get(C),sn=Se.get(I);ge.bindFramebuffer(D.READ_FRAMEBUFFER,vt),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vi);for(let on=0;on<Ae;on++)_t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,F,Ve+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,F),mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,ne,It+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,ne),F!==0?D.blitFramebuffer(Ze,$e,le,Te,ft,St,le,Te,D.COLOR_BUFFER_BIT,D.NEAREST):mn?D.copyTexSubImage3D(Ot,ne,ft,St,It+on,Ze,$e,le,Te):D.copyTexSubImage2D(Ot,ne,ft,St,Ze,$e,le,Te);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ot,ne,ft,St,It,le,Te,Ae,wt,He,Et.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Ot,ne,ft,St,It,le,Te,Ae,wt,Et.data):D.texSubImage3D(Ot,ne,ft,St,It,le,Te,Ae,wt,He,Et):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ne,ft,St,le,Te,wt,He,Et.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ne,ft,St,Et.width,Et.height,wt,Et.data):D.texSubImage2D(D.TEXTURE_2D,ne,ft,St,le,Te,wt,He,Et);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,cr),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,li),ne===0&&I.generateMipmaps&&D.generateMipmap(Ot),ge.unbindTexture()},this.initRenderTarget=function(C){Se.get(C).__webglFramebuffer===void 0&&qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qe.setTextureCube(C,0):C.isData3DTexture?qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qe.setTexture2DArray(C,0):qe.setTexture2D(C,0),ge.unbindTexture()},this.resetState=function(){w=0,b=0,R=null,ge.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}const d_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Cd,AddEquation:vr,AddOperation:wd,AdditiveBlending:Ds,AgXToneMapping:Ld,AlphaFormat:Hu,AlwaysCompare:Gd,AlwaysDepth:Ao,AlwaysStencilFunc:mu,ArcCurve:sp,ArrayCamera:_p,BackSide:qt,BasicDepthPacking:Id,Box3:Er,BoxGeometry:ar,BufferAttribute:En,BufferGeometry:At,ByteType:Ou,Cache:Ga,Camera:$u,CanvasTexture:rp,CatmullRomCurve3:Os,CineonToneMapping:Rd,CircleGeometry:Zo,ClampToEdgeWrapping:xr,Color:Qe,ColorManagement:yt,ConeGeometry:rc,ConstantAlphaFactor:Sd,ConstantColorFactor:yd,CubeCamera:Qd,CubeReflectionMapping:qr,CubeRefractionMapping:Yr,CubeTexture:Qu,CubeUVReflectionMapping:Xo,CubicBezierCurve:sh,CubicBezierCurve3:op,CullFaceBack:fu,CullFaceFront:od,CullFaceNone:sd,Curve:bi,CurvePath:lp,CustomBlending:Iu,CustomToneMapping:Pd,CylinderGeometry:Jt,Data3DTexture:jd,DataArrayTexture:ju,DataTexture:Yo,DataUtils:Jd,DefaultLoadingManager:gp,DepthFormat:Ns,DepthStencilFormat:Fs,DepthTexture:nh,DirectionalLight:zl,DoubleSide:rn,DstAlphaFactor:md,DstColorFactor:vd,DynamicDrawUsage:Zr,EllipseCurve:sc,EqualCompare:Bd,EqualDepth:Qa,EquirectangularReflectionMapping:il,EquirectangularRefractionMapping:rl,Euler:xn,EventDispatcher:ts,ExternalTexture:ih,Float32BufferAttribute:et,FloatType:vi,FrontSide:tr,Frustum:tc,GLSL3:gu,GreaterCompare:kd,GreaterDepth:tl,GreaterEqualCompare:Hd,GreaterEqualDepth:el,Group:Vt,HalfFloatType:es,HemisphereLight:dh,IcosahedronGeometry:Kr,ImageLoader:vp,ImageUtils:qd,InstancedBufferAttribute:Il,InstancedBufferGeometry:xp,InstancedMesh:ir,IntType:ql,InterleavedBuffer:np,InterleavedBufferAttribute:Io,KeepStencilOp:Fr,LatheGeometry:Ko,Layers:Zu,LessCompare:Od,LessDepth:$a,LessEqualCompare:qu,LessEqualDepth:yr,Light:fh,Line:th,LineBasicMaterial:qs,LineCurve:oh,LineCurve3:ap,LineSegments:nc,LinearFilter:Pn,LinearMipmapLinearFilter:Ji,LinearMipmapNearestFilter:Va,LinearSRGBColorSpace:jr,LinearToneMapping:Td,LinearTransfer:Co,Loader:lc,LoadingManager:mp,Material:or,MathUtils:we,Matrix3:ct,Matrix4:Tt,MaxEquation:hd,Mesh:Ut,MeshBasicMaterial:Nt,MeshDepthMaterial:dp,MeshDistanceMaterial:pp,MeshStandardMaterial:Qt,MinEquation:ud,MirroredRepeatWrapping:Ro,MixOperation:Ed,MultiplyBlending:pu,MultiplyOperation:Fu,NearestFilter:Nn,NearestMipmapLinearFilter:uo,NearestMipmapNearestFilter:Ud,NeutralToneMapping:Dd,NeverCompare:zd,NeverDepth:Ka,NoBlending:Ni,NoColorSpace:Yi,NoToneMapping:Ki,NormalBlending:Hr,NotEqualCompare:Vd,NotEqualDepth:nl,Object3D:Ft,ObjectSpaceNormalMap:Fd,OctahedronGeometry:oc,OneFactor:Nu,OneMinusConstantAlphaFactor:bd,OneMinusConstantColorFactor:Md,OneMinusDstAlphaFactor:gd,OneMinusDstColorFactor:xd,OneMinusSrcAlphaFactor:To,OneMinusSrcColorFactor:pd,OrthographicCamera:ph,PCFShadowMap:Uu,PCFSoftShadowMap:ad,PMREMGenerator:Su,Path:_u,PerspectiveCamera:Xn,Plane:gr,PlaneGeometry:pn,Points:ic,PointsMaterial:jo,PolyhedronGeometry:Jo,QuadraticBezierCurve:ah,QuadraticBezierCurve3:lh,Quaternion:Dn,RED_GREEN_RGTC2_Format:Ll,RED_RGTC1_Format:Cl,REVISION:Xl,RGBADepthPacking:Nd,RGBAFormat:Yn,RGBAIntegerFormat:Kl,RGBA_ASTC_10x10_Format:bl,RGBA_ASTC_10x5_Format:yl,RGBA_ASTC_10x6_Format:Ml,RGBA_ASTC_10x8_Format:Sl,RGBA_ASTC_12x10_Format:El,RGBA_ASTC_12x12_Format:wl,RGBA_ASTC_4x4_Format:fl,RGBA_ASTC_5x4_Format:dl,RGBA_ASTC_5x5_Format:pl,RGBA_ASTC_6x5_Format:ml,RGBA_ASTC_6x6_Format:gl,RGBA_ASTC_8x5_Format:vl,RGBA_ASTC_8x6_Format:xl,RGBA_ASTC_8x8_Format:_l,RGBA_BPTC_Format:Tl,RGBA_ETC2_EAC_Format:hl,RGBA_PVRTC_2BPPV1_Format:ll,RGBA_PVRTC_4BPPV1_Format:al,RGBA_S3TC_DXT1_Format:mo,RGBA_S3TC_DXT3_Format:go,RGBA_S3TC_DXT5_Format:vo,RGBFormat:Gu,RGB_BPTC_SIGNED_Format:Al,RGB_BPTC_UNSIGNED_Format:Rl,RGB_ETC1_Format:cl,RGB_ETC2_Format:ul,RGB_PVRTC_2BPPV1_Format:ol,RGB_PVRTC_4BPPV1_Format:sl,RGB_S3TC_DXT1_Format:po,RGFormat:Wu,RGIntegerFormat:Jl,Ray:Ql,RedFormat:qo,RedIntegerFormat:Zl,ReinhardToneMapping:Ad,RenderTarget:Yd,RepeatWrapping:nr,ReverseSubtractEquation:cd,RingGeometry:rr,SIGNED_RED_GREEN_RGTC2_Format:Dl,SIGNED_RED_RGTC1_Format:Pl,SRGBColorSpace:Mn,SRGBTransfer:Ct,Scene:tp,ShaderChunk:ut,ShaderLib:di,ShaderMaterial:Ln,Shape:uh,ShapeGeometry:ac,ShapeUtils:Rs,ShortType:Bu,Source:$l,Sphere:wr,SphereGeometry:zn,SplineCurve:ch,Sprite:eh,SpriteMaterial:ec,SrcAlphaFactor:Ja,SrcAlphaSaturateFactor:_d,SrcColorFactor:dd,StaticDrawUsage:Ul,SubtractEquation:ld,SubtractiveBlending:du,TangentSpaceNormalMap:Xu,Texture:cn,TextureLoader:hh,TorusGeometry:si,Triangle:qn,TubeGeometry:$r,UVMapping:zu,Uint16BufferAttribute:Ju,Uint32BufferAttribute:Ku,UniformsLib:Ee,UniformsUtils:$d,UnsignedByteType:Mi,UnsignedInt101111Type:Vu,UnsignedInt248Type:Is,UnsignedInt5999Type:ku,UnsignedIntType:Mr,UnsignedShort4444Type:Yl,UnsignedShort5551Type:jl,UnsignedShortType:Us,VSMShadowMap:Ci,Vector2:xe,Vector3:U,Vector4:Ht,WebGLCoordinateSystem:xi,WebGLCubeRenderTarget:ep,WebGLRenderTarget:Sr,WebGLRenderer:Tp,WebGLUtils:wp,WebGPUCoordinateSystem:Po,WebXRController:Ha,ZeroFactor:fd,createCanvasElement:Xd},Symbol.toStringTag,{value:"Module"}));function p_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new At;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const h=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Hf(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const m=Hf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Hf(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new En(o,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){const _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function m_(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){const v=a[y],S=n.attributes[v];c[v]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const w=n.morphAttributes[v];w&&(l[v]||(l[v]=[]),w.forEach((b,R)=>{const M=new b.array.constructor(b.count*b.itemSize);l[v][R]=new b.constructor(M,b.itemSize,b.normalized)}))}const f=e*.5,m=Math.log10(1/e),_=Math.pow(10,m),g=f*_;for(let y=0;y<s;y++){const x=i?i.getX(y):y;let v="";for(let S=0,w=a.length;S<w;S++){const b=a[S],R=n.getAttribute(b),M=R.itemSize;for(let E=0;E<M;E++)v+=`${~~(R[h[E]](x)*_+g)},`}if(v in t)u.push(t[v]);else{for(let S=0,w=a.length;S<w;S++){const b=a[S],R=n.getAttribute(b),M=n.morphAttributes[b],E=R.itemSize,T=c[b],P=l[b];for(let N=0;N<E;N++){const B=h[N],H=d[N];if(T[H](o,R[B](x)),M)for(let G=0,Y=M.length;G<Y;G++)P[G][H](o,M[G][B](x))}}t[v]=o,u.push(o),o++}}const p=n.clone();for(const y in n.attributes){const x=c[y];if(p.setAttribute(y,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in l)for(let v=0;v<l[y].length;v++){const S=l[y][v];p.morphAttributes[y][v]=new S.constructor(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return p.setIndex(u),p}const oo=new U;function Qn(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;oo.copy(e),oo[i]=0,oo.normalize();const l=.5*o/(o+a),u=1-oo.angleTo(n)/c;return Math.sign(oo[t])===1?u*l:a/(o+a)+l+l*(1-u)}class gh extends ar{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,u=new U(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new U,g=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*s,h[p+1]=u.y*Math.sign(c.y)+l.y*s,h[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[y+0]=Qn(_,l,"z","y",s,i),f[y+1]=1-Qn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),f[y+0]=1-Qn(_,l,"z","y",s,i),f[y+1]=1-Qn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),f[y+0]=1-Qn(_,l,"x","z",s,e),f[y+1]=Qn(_,l,"z","x",s,i);break;case 3:_.set(0,-1,0),f[y+0]=1-Qn(_,l,"x","z",s,e),f[y+1]=1-Qn(_,l,"z","x",s,i);break;case 4:_.set(0,0,1),f[y+0]=1-Qn(_,l,"x","y",s,e),f[y+1]=1-Qn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),f[y+0]=Qn(_,l,"x","y",s,e),f[y+1]=1-Qn(_,l,"y","x",s,t);break}}static fromJSON(e){return new gh(e.width,e.height,e.depth,e.segments,e.radius)}}const J=(...n)=>new U(...n),Xa=1495978707e-1,zt=946073e7,Oo=299792.458,bn=44e5,g_=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),vh=n=>bn*(g_.get(n)??n**.43),$t=[],ie={},Ol=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let $o=0;function bt(n,e,t,i,r,s,o=3.05){const a={id:n,name:e,kind:t,r:i,p:r,info:s,section:$o,view:o,delta:J()};return $t.push(a),ie[n]=a,r}bt("station","天宫空间站","空间站",.022,J(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Ap=bt("earth","地球","行星",6371,J(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");bt("moon","月球","卫星",1737,Ap.clone().add(J(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");$o++;const Rp=bt("sun","太阳","恒星",696340,Ap.clone().add(J(-.48,0,-1).setLength(bn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Jn(n,e,t=0){return J(Math.cos(e),t,Math.sin(e)).setLength(vh(n)).add(Rp)}bt("mercury","水星","行星",2440,Jn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");bt("venus","金星","行星",6052,Jn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");bt("mars","火星","行星",3390,Jn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");bt("belt","小行星带","岩石群",.6,Jn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const uc=bt("jupiter","木星","行星",69911,Jn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),v_=bt("saturn","土星","行星",58232,Jn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);bt("uranus","天王星","行星",25362,Jn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");bt("neptune","海王星","行星",24622,Jn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");$o++;function Qo(n,e,t,i,r,s,o,a){bt(n,e,"卫星",t,J(s,o,1).setLength(r).add(i),a)}Qo("io","木卫一",1822,uc,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");Qo("europa","木卫二",1561,uc,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");Qo("ganymede","木卫三",2634,uc,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");Qo("callisto","木卫四",2410,uc,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");Qo("titan","土卫六",2575,v_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");bt("ceres","谷神星","矮行星",470,Jn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");bt("pluto","冥王星","矮行星",1188,Jn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");bt("haumea","妊神星","矮行星",800,Jn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");bt("makemake","鸟神星","矮行星",715,Jn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");bt("eris","阋神星","矮行星",1163,Jn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");$o++;bt("voyager","旅行者 1 号","探测器",.003,J(.31,.52,-1).setLength(Oo*86400).add(Rp),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const Cp=bt("tris","三体星","行星",8440,J(-.53,.13,-1).setLength(4.37*zt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");bt("tri","智子实验场","科幻场景",.012,Cp.clone().add(J(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[n,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])bt(n,e,"恒星",t,Cp.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");bt("sirius","天狼星","恒星",119e4,J(.82,.47,-1).setLength(8.6*zt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");bt("vega","织女星","恒星",164e4,J(-.19,.38,1).setLength(25*zt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");$o++;const Pp=J(-26e3*zt,0,0);bt("milky","银河系","棒旋星系",5e4*zt,Pp,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);bt("hole","人马座 A*","超大质量黑洞",127e5,Pp,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);bt("m31","仙女座星系","M31",105e3*zt,J(.52,-.23,-1).setLength(25e5*zt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");bt("heic0506a","涡状星系","M51",38e3*zt,J(-.34,.26,-1).setLength(23e6*zt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");bt("opo0328a","草帽星系","M104",25e3*zt,J(.87,.12,.44).setLength(29e6*zt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");bt("heic0602a","风车星系","M101",85e3*zt,J(-.67,-.32,.98).setLength(21e6*zt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");bt("horizon","宇宙的尽头","空间形态想象",1e6*zt,J(.05,.03,-1).setLength(46e9*zt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function ii(n){for(const[e,t]of[[zt*1e6,"百万光年"],[zt,"光年"],[Oo*86400,"光日"],[Xa,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(n>=e*.99999||e===.001)return(n/e).toLocaleString("en-US",{maximumFractionDigits:n/e<10?2:1})+" "+t}const Je=15001320,Xe=9543342,Bt=1516082,Sn=13144133,Bl=14495780;function ln(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const r=new rp(i);return r.colorSpace=Mn,r.anisotropy=4,r}const ks=n=>new Nt({color:n});function ri(){const n=new Map,e=new Vt;function t(l,u,h,d,f,m=0,_=0,g=0){const p=l.index?l.toNonIndexed():l;p.rotateX(m).rotateY(_).rotateZ(g).translate(h,d,f),n.has(u)||n.set(u,[]),n.get(u).push(p)}const i=(l,u,h,d,...f)=>t(new ar(u,h,d),l,...f),r=(l,u,h,d,f,...m)=>t(new gh(u,h,d,2,f),l,...m),s=(l,u,h,...d)=>t(new Jt(u,u,h,24),l,...d),o=(l,u,h,d,...f)=>t(new zn(1,24,16).scale(u,h,d),l,...f);function a(l,u,h,d){const f=J(...h),m=J(...d),_=m.clone().sub(f),g=new Jt(u,u,_.length(),8);g.applyQuaternion(new Dn().setFromUnitVectors(J(0,1),_.normalize())),t(g,l,...f.lerp(m,.5))}function c(){for(const[l,u]of n){const h=l.isMaterial?l:new Qt({color:l,roughness:l===Sn?.31:.59,metalness:l===Sn?.45:.16});e.add(new Ut(p_(u),h))}return e}return{put:t,box:i,pad:r,cyl:s,ball:o,rod:a,end:c}}const Lt=Math.PI/2;function xh(n,e,t,i){n.fillStyle="#eb2119",n.fillRect(e,t,i,i*2/3),n.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){n.beginPath();for(let a=0;a<10;a++){let c=a*Math.PI/5-Lt,l=i*o*(a%2?.42:1);n.lineTo(e+r*i+Math.cos(c)*l,t+s*i+Math.sin(c)*l)}n.fill()}}function x_(){const{box:n,cyl:e,ball:t,rod:i,put:r,end:s}=ri(),o=new Qt({map:ln(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let f=0;f<12;f++)for(let m=0;m<40;m++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(f*17+m*3)%4],d.fillRect(f*21+2,m*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let f=1;f<5;f++)d.fillRect(0,f*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),a=new Nt({map:ln(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),xh(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=ks(6811647);function l(d,f,m,_=Je){e(_,f,m,d,0,0,0,0,Lt);for(let g of[-1,1])for(let p of[.07,.24,.46])e(p===.24?Bt:Xe,f+.04,.085,d+g*(m/2-p),0,0,0,0,Lt);for(let g=0;g<12;g++){const p=g*Math.PI/6;n(Xe,m,.035,.045,d,f*Math.cos(p),f*Math.sin(p),p)}}const u=(d,f,m,_)=>r(new Jt(f,f,m,56,1,!0),d,0,0,_,Lt);u(Je,2.12,17.5,-3.06);for(const d of[-1,1])l(d*2.01,1.56,.44);for(const d of[-1,1]){l(d*6.25,1.63,8),l(d*11.12,1.36,1.8,Sn),l(d*13.1,1.03,2.3),l(d*15.1,.65,1.7,Bt),e(Bt,.4,5,d*17,0,0,0,0,Lt);for(let f=0;f<7;f++)n(f%3?Je:Xe,.88,.14,1.52,d*(2.8+f),1.56,0),n(f%2?13817563:Je,.94,1.1,.13,d*(2.7+f),.07,1.6),n(Sn,.07,.07,1.2,d*(3+f),1.9,.3),i(Xe,.045,[d*(2.5+f),1.6,0],[d*(3+f),1.9,.3]);r(new pn(3.8,.95),a,d*6.1,.12,1.7);for(const f of[-1,1]){const m=d*17.3;for(let _=0;_<3;_++){let g=f*(3.94+5.8*_);n(o,4.15,5.68,.07,m,g,0);for(const p of[-1,1])n(Xe,.047,5.76,.095,m+p*2.08,g,0);n(Sn,4.2,.065,.1,m,g+f*2.87,0)}n(Xe,.15,18,.15,m,f*9.7,-.12),n(Sn,.46,1.3,.55,m,f*.6,0),t(c,.095,.095,.095,m,f*18.47,.11)}e(Xe,.23,2,d*9,2.2,0),t(Je,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,f,m,_]of[[-5.6,1.6,8,Je],[-11,2.07,5.4,Je],[-14.2,1.55,1.3,Sn],[-17,1.1,4,Xe],[2.5,1,2,Sn],[4.4,1.26,2.3,Je],[6.7,1.05,2.5,Bt],[8.4,.98,1,Je]]){d<-12?e(_,f,m,0,0,d,Lt):d>5.6&&u(_,f,m,d);for(let g of[-.47,-.39,.4,.47])u(Xe,d<5.6&&d>-12?2.16:f+.07,.105,d+m*g)}for(const d of[-1,1]){for(const f of[-17,4.5])n(Xe,5.4,.09,.12,d*4.6,0,f),n(o,4.6,1.77,.05,d*4.2,0,f,.5);for(let f=0;f<2;f++)n(o,4.3,.08,3.56,d*(4.6+f*4.46),0,-11);e(Xe,.22,8,d*8,0,-11,0,0,Lt),i(Je,.15,[d*1.58,1.48,-4],[d*3,3,-6]),i(Je,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new si(.91+d*.133,.058,8,48),d===1?c:Xe,0,0,9.02);r(new rr(.855,1.18,64),Xe,0,0,9.01),r(new rr(.87,2.12,64),Je,0,0,5.697);const h=new Qt({color:7504540,side:qt});u(h,.875,3.38,7.335);for(let d=0;d<7;d++)r(new si(.852,.024,8,64),d%3?Bt:c,0,0,8.89-d*.49);for(let d=0;d<8;d++){const f=d*Math.PI/4;n(d%2?ks(13891327):Xe,.033,.048,3.22,.836*Math.cos(f),.836*Math.sin(f),7.33,0,0,f)}for(let d=0;d<4;d++){const f=d*Lt;n(c,.44,.09,.06,1.48*Math.cos(f),1.48*Math.sin(f),9.06,0,0,f)}return s()}function __(){const{pad:n,cyl:e,ball:t,rod:i,box:r,end:s}=ri(),o=ks(7928575),a=new Nt({map:ln(192,128,c=>xh(c,0,0,192))});n(Je,.54,.64,.37,.14,0,.1,0),t(Je,.26,.265,.265,0,.57,0),t(Bt,.255,.215,.24,0,.57,-.065),t(Sn,.249,.195,.24,0,.57,-.081),e(Xe,.235,.07,0,.36,0),n(Bt,.54,.7,.28,.055,0,.07,.21),n(Je,.495,.65,.26,.05,0,.08,.265),n(Xe,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let c=0;c<5;c++)r(Bt,.29,.014,.012,0,-.055-c*.026,.401);for(const c of[-1,1]){t(Je,.146,.155,.16,c*.29,.24,0),i(Je,.115,[.31*c,.23,0],[.457*c,-.06,-.08]),i(Bl,.119,[.34*c,.17,-.017],[.36*c,.13,-.028]),t(Xe,.111,.108,.11,.46*c,-.06,-.08),i(Je,.104,[.46*c,-.06,-.08],[.59*c,-.15,-.305]),t(Je,.09,.092,.145,c*.6,-.16,-.34),n(Je,.24,.46,.25,.096,.148*c,-.336,0,0,0,c*.12),t(Xe,.116,.12,.12,c*.18,-.534,.025),n(Je,.212,.37,.21,.067,.2*c,-.67,.135,-.55,0,c*.1),e(Bl,.11,.045,c*.2,-.71,.16,-.55),n(Je,.216,.19,.34,.045,c*.22,-.85,.17,-.5),n(Bt,.22,.05,.35,.015,c*.22,-.94,.202,-.5),e(Xe,.077,.53,.302*c,.04,.25),e(Bt,.085,.125,.302*c,-.187,.25),e(o,.089,.03,.302*c,-.237,.25),r(o,.048,.022,.03,.173*c,-.164,.405);for(let l=0;l<5;l++)e(12830407,.125,.018,c*.149,-.32-l*.035,0)}return s()}function y_(n){const{put:e,box:t,cyl:i,rod:r,end:s}=ri(),o=11765828,a=2435129;for(let h=0;h<24;h++){const d=h*Math.PI/12,f=Math.cos(d),m=Math.sin(d),_=g=>[g*f,.82+.523*g*g*.205-.852*g*m,.852*g*g*.205+.523*g*m];r(Xe,.009,_(.16),_(.9)),r(Xe,.009,_(.9),_(1.84)),h%6===3&&r(Xe,.025,_(1.8),[0,1.69,1.53]),t(h%3?o:a,.216,.39,.076,.93*f,.038,.93*m,0,Lt-d);for(let g=0;g<3;g++)t(Xe,.17,.015,.02,.975*f,.22-g*.06,.975*m,0,Lt-d);i(Xe,.006,.01,.224*f,.05+.224*m,1.119,Lt)}e(new si(1.84,.026,8,88),Xe,0,1.183,.592,1.02-Lt);for(let h=0;h<4;h++)i(h%2?Sn:a,.094-h*.01,.085,0,1.747+h*.046,1.624+h*.073,1.02);for(let h of[-1,1]){for(let d=0;d<3;d++){const f=(m,_)=>[h*(.83+m*.21),.19*Math.sin(_*2.094),.19*Math.cos(_*2.094)];for(let m=0;m<11;m++)r(Xe,.012,f(m,d),f(m+1,d)),r(o,.011,f(m,d),f(m+1,d+1));t(a,.24,.23,.31,h*3.54,.27-d*.195,.24),i(Xe,.09,.17,h*3.54,.27-d*.195,.45,Lt),i(397353,.073,.018,h*3.54,.27-d*.195,.54,Lt)}for(let d=0;d<9;d++)t(d%2?Xe:o,.14,.022,.012,h*.345,-.155+d*.048,1.077);for(let d=0;d<4;d++)r(d%2?Xe:Sn,.007,[h*.46,.19-d*.027,1.02],[h*.675,-.26,.78])}for(let h=0;h<3;h++){const d=-2.98-h*.49;i(a,.189,.46,d,0,0,0,0,Lt);for(let f=0;f<10;f++)t(Xe,.442,.025,.55,d,0,0,f*.314)}for(let h=0;h<32;h++){const d=(f,m)=>[-.7-f*.262,.23+f*.127+m*.074,-f*.0625];r(Xe,.009,d(h,1),d(h+1,1)),r(Xe,.007,d(h,h%2),d(h+1,1-h%2))}const c=[];for(let h=0;h<24;h++)c.push(new xe(h*.08,(h*.08)**2*.205));e(new Ko(c,72),new Qt({color:Je,side:rn}),0,.82,0,1.02),i(Bt,.92,.67,0,.05,0),i(Sn,.96,.12,0,.36,0),i(Sn,.96,.08,0,-.28,0),t(Bt,.93,.55,.52,0,.04,.805),i(Sn,.232,.07,0,.05,1.08,Lt);const l=new Zo(.214,64),u=l.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,.238+(u.getX(h)-.5)*.456,.51+(u.getY(h)-.5)*.807);e(l,new Nt({map:n}),0,.05,1.119);for(let h of[-1,1]){r(Je,.032,[h*1.4,1.13,.54],[0,1.69,1.53]),r(Xe,.016,[h*.53,-.19,0],[h*4,-3.55,.5]);for(let d=0;d<3;d++)r(Xe,.018,[h*.8,.21*Math.cos(d*2),.19*Math.sin(d*2)],[h*3.14,0,0]);for(let d=0;d<12;d++)r(Xe,.013,[h*(.92+.18*d),-.13,0],[h*(1.13+.18*d),.13,0])}i(Sn,.115,.26,0,1.69,1.53,1.02);for(let h=0;h<15;h++)i(Bt,.21,.079,-2.73-.098*h,0,0,0,0,Lt);for(let h=0;h<3;h++)t(Sn,.31,.25,.56,2.82+h*.32,0,0);return r(Xe,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function M_(){const{box:n,pad:e,cyl:t,ball:i,end:r}=ri(),s=ks(5369087);e(Je,.46,.54,.31,.1,0,-.455,.1),e(Xe,.43,.58,.24,.046,0,-.45,.31);for(const te of[-1,1])t(Je,.079,.49,.236*te,-.47,.32),t(Bt,.06,.062,.236*te,-.742,.32);e(Bt,.39,.2,.145,.04,0,-.36,-.075),e(Xe,.36,.165,.135,.023,0,-.36,-.097),e(Bt,.228,.15,.092,.019,0,-.335,-.14);for(let te=0;te<6;te++)n(s,.021,.006,.034,(te-2.5)*.031,-.257,-.15);for(const te of[-1,1])t(Bt,.029,.038,te*.154,-.275,-.118),t(s,.025,.012,te*.154,-.252,-.118),i(Je,.115,.12,.12,te*.235,-.275,.049);const o=r(),a=ri();for(const te of[-1,1]){const{rod:_e,cyl:Pe,ball:de,pad:q,box:$}=a;_e(Je,.105,[te*.111,-.625,.06],[te*.174,-1.014,-.163]);for(let ae=0;ae<6;ae++)Pe(ae===4?Bl:Xe,.109,.015,te*(.14+ae*.005),-.82-ae*.03,-.045-ae*.016,.52);de(Bt,.1,.123,.118,te*.175,-1.022,-.17),q(Je,.215,.17,.162,.047,te*.174,-1.02,-.222,.24),_e(Je,.097,[te*.176,-1.06,-.163],[te*.21,-1.38,-.46]),Pe(Bl,.1,.044,te*.202,-1.31,-.399,.74),q(Je,.218,.204,.348,.063,te*.216,-1.445,-.525,.34),q(Bt,.227,.057,.354,.018,te*.216,-1.547,-.542,.34);for(let ae=0;ae<4;ae++)$(Xe,.14,.014,.014,te*.216,-1.324-ae*.008,-.54-ae*.023)}const c=a.end();c.position.set(0,-.625,.06);for(const te of c.children)te.position.sub(c.position);o.add(c);const l=new Jt(1,1,1,16),u=new ir(l,new Qt({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(Zr);const h=new ir(new zn(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(Zr),o.add(u,h);const d=[-1,1].map(te=>{const{pad:_e,ball:Pe,end:de}=ri();_e(Je,.104,.083,.12,.037,0,0,0),_e(Bt,.082,.013,.064,.006,0,.043,0);for(let $=0;$<4;$++)Pe(Je,.014,.028,.052,.023*($-1.5),-.006,-.078+.007*Math.abs($-1.5));Pe(Je,.026,.026,.047,-te*.05,-.01,-.024,.2,te*.5);const q=de();return o.add(q),q}),f=new Ft,m=new Qe,_=J(0,1),g=J(),p=J(),y=J(),x=J(),v=J();let S=0;function w(te,_e,Pe,de){f.position.lerpVectors(te,_e,.5),f.quaternion.setFromUnitVectors(_,g.subVectors(_e,te).normalize()),f.scale.set(Pe,te.distanceTo(_e)+.012,Pe),f.updateMatrix(),u.setMatrixAt(S,f.matrix),u.setColorAt(S++,m.setHex(de))}function b(te,_e,Pe,de){f.position.copy(_e),f.scale.setScalar(Pe),f.updateMatrix(),h.setMatrixAt(te,f.matrix),h.setColorAt(te,m.setHex(de))}const R=J(),M=new Dn,E=J(),T=J(),P=J(),N=J(),B=J(),H=[J(-.75,-1,.45).normalize(),J(.75,-1,.45).normalize()],G=new xn(0,0,0,"YXZ");let Y=0,W=0,ce=0,Me=0;o.userData.pose=(te,_e,Pe,de,q,$=0,ae)=>{q?o.quaternion.copy(q):o.quaternion.identity(),M.copy(o.quaternion).invert(),E.copy(_e).applyQuaternion(M);const me=we.smoothstep(-E.y,.22,.96),Le=de&&ae;Le&&T.copy(ae).applyQuaternion(M);const tt=Le?T:E,je=Math.hypot(tt.x,tt.z)>.12?Math.atan2(-tt.x,-tt.z):Y,D=Le||!q?je:je*we.smoothstep(Math.abs(je),.23,1.36),st=1-Math.exp(-$*5);Y+=Math.atan2(Math.sin(D-Y),Math.cos(D-Y))*st,W+=((Le?-.48+.53*T.y:-.13*me)-W)*st,Me+=((Le?0:me)-Me)*st,c.rotation.x=.51*Me,c.visible=E.y<-.18,ce+=((Le?-.15*T.x:0)-ce)*st,o.position.set(0,-.27,.062+.234*Me).applyAxisAngle(_,Y).applyQuaternion(o.quaternion).add(te),o.quaternion.multiply(M.setFromEuler(G.set(W,Y,ce))),o.position.sub(R.set(0,-.27,.048).applyQuaternion(o.quaternion));for(const Ue of o.children)Ue.isMesh&&Ue!==u&&Ue!==h&&(Ue.visible=E.y<-.18);o.updateMatrixWorld(!0),M.copy(o.quaternion).invert(),S=0;for(let Ue=0;Ue<2;Ue++){const fe=Ue===0?-1:1,ge=Pe?.children[Ue];x.set(fe*.235,-.27,.048),d[Ue].visible=!ge?.visible,ge?.visible?(p.copy(ge.userData.wrist),o.worldToLocal(ge.localToWorld(p)),B.copy(ge.userData.toward).transformDirection(ge.matrixWorld).applyQuaternion(M)):(p.set((.42+.09*me)*fe,-.61,-.29+.095*me),d[Ue].rotation.set(-.18,fe*.32,fe*-.46),B.set(0,0,-1).applyQuaternion(d[Ue].quaternion),d[Ue].position.copy(p).addScaledVector(B,.045)),P.subVectors(p,x);const nt=P.length();nt<1e-5?P.set(0,0,-1):P.divideScalar(nt),x.addScaledVector(P,.065*we.smoothstep(nt,.49,.71));const Se=Math.max(1e-5,x.distanceTo(p)),qe=.33,Rt=Math.max(.3,qe-Se*.5),Dt=Se>qe+Rt?Se*qe/(qe+Rt):(qe**2-Rt**2+Se*Se)/(2*Se),L=Math.sqrt(Math.max(0,qe**2-Dt**2)),A=H[Ue];N.set(fe*.89,-.97,.59).addScaledVector(B,-.65),N.addScaledVector(P,-N.dot(P)).normalize(),A.lerp(N,1-Math.exp(-$*18)),A.addScaledVector(P,-A.dot(P)).normalize(),A.lengthSq()<.01&&A.crossVectors(P,Math.abs(P.y)<.9?_:g.set(0,0,1)).normalize(),y.copy(x).addScaledVector(P,Dt).addScaledVector(A,L),w(x,y,.083,Je),w(x,v.lerpVectors(x,y,.3),.085,Xe),w(v.lerpVectors(x,y,.35),X.lerpVectors(x,y,.43),.086,665e4),b(Ue*2,y,.085,Xe),w(y,p,.067,Je),w(v.lerpVectors(y,p,.76),X.lerpVectors(y,p,.94),.071,Bt),w(v.lerpVectors(y,p,.8),X.lerpVectors(y,p,.85),.072,Xe),b(Ue*2+1,p,.068,Bt)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const X=J();return o}function S_(n){const e=ln(2048,2048,i=>{function r(l,u,h,d,f){i.fillStyle=f,i.fillRect(l,u,h,d)}function s(l,u,h,d,f){i.fillStyle=f,i.font="bold "+d+"px system-ui",i.fillText(l,u,h)}function o(l,u,h,d){for(let f=0;f<d;f++){r(l,u+9*f,h,6,"#63717e"),r(l,u+9*f,h,2,"#2a3544");for(let m=32;m<h;m+=44)r(l+m,u+9*f,4,6,"#acb9bf")}}function a(l,u,h,d){r(l,u,h,d,"#71808c"),r(l+2,u+3,h-4,d-5,"#faf9f5");const f=i.createLinearGradient(0,u,0,u+d);for(const[m,_]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(m,_);r(l+4,u+6,h-8,d-9,f);for(const m of[l+12,l+h-12])for(const _ of[u+13,u+d-14])i.beginPath(),i.arc(m,_,4,0,Math.PI*2),i.fillStyle="#869298",i.fill(),r(m-2,_-1,5,2,"#40505b")}const c=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let l=0;l<16;l++){if(i.save(),i.translate(l%4*512,Math.floor(l/4)*512),r(0,0,512,512,"#647684"),l<12){a(2,2,508,508);const u=l===6?"#c43d29":l>7?"#167d84":"#215b96";if(r(21,23,470,52,u),s("TH  "+(l+1).toString().padStart(2,"0")+"   /   "+c[l],31,60,28,"white"),l%3===0)for(let h=0;h<3;h++)a(19,88+h*121,306,115),o(45,114+h*121,110,6),r(188,133+h*121,85,20,"#536778"),r(192,136+h*121,77,9,"#aec4d3");else if(l%3===1){r(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let d=0;d<3;d++){const f=44+h*69,m=116+d*102;r(f,m,55,69,"#1e3043"),r(f+9,m+14,38,14,d===2?"#e6a13b":"#68ecc6"),s("K"+(d*4+h+1),f+9,m+55,18,"#dcecf6")}}else{a(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,u);for(let h=0;h<8;h++)r(75,179+h*14,164-h%3*20,4,"#94a2ad");o(60,337,211,7)}a(337,91,154,348),o(359,122,106,9);for(let h=0;h<2;h++){const d=263+h*102;r(355,d,118,50,"#4a5a69"),r(363,d+8,102,16,"#adbabe"),s(h?"备用":"电源",396,d-8,17,"#314763")}for(let h=0;h<53;h++)r(346+h*2.4,456,h%3===0?3:1,25,"#354656");s("CSS  /  "+(l+21)+"B",31,485,18,"#536377")}else if(l<14){for(let u=0;u<3;u++){a(2+u*170,2,168,508);for(const h of[41,370])o(20+u*170,h,131,11);r(32+u*170,223,106,56,"#a0acb8"),r(44+u*170,234,82,23,"#4d5e6d"),r(44+u*170,247,82,16,"#dbe3e5")}if(l===13)for(let u=0;u<32;u++)r(0,u*16,512,7,"#72879d70")}else if(l===14){r(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)r(u,0,1,512,"#c9c6ba"),r(0,u,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)r(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const d=h*36+5,f=u*79+24;r(d,f,32,66,"#1d2c3a"),r(d+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(u*14+h)%26),d+7,f+36,18,"white")}}i.restore()}}),t=new Nt({map:e});return(i,r,s,...o)=>{const a=new pn(r,s),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,(i%4+.008+.984*c.getX(l))/4,(3-Math.floor(i/4)+.008+.984*c.getY(l))/4);n(a,t,...o)}}function b_(){const{box:n,put:e,rod:t,cyl:i,pad:r,end:s}=ri(),o=2118806,a=ks(14875391),c=ks(3931608),l=new Nt({map:ln(512,320,x=>{x.fillStyle="#062241",x.fillRect(0,0,512,320),x.fillStyle="#1484c1",x.fillRect(0,0,512,52),x.fillStyle="white",x.font="bold 27px sans-serif",x.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){x.fillStyle=v%2?"#17456a":"#123657",x.fillRect(10,66+40*v,490,36),x.fillStyle="#62ffe3",x.font="23px monospace",x.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let S=0;S<60;S++)x.fillRect(251+3.8*S,82+40*v+9*Math.sin(.26*S+v),3,3)}})}),u=new Nt({map:ln(512,100,x=>{x.fillStyle="#132d54",x.fillRect(0,0,512,100),xh(x,15,12,110),x.fillStyle="white",x.font="bold 42px sans-serif",x.fillText("天和   TIANHE",160,65)})}),h=S_(e),d=14840878,f=5990523,m=14210503,_=new Nt({map:ln(768,480,x=>{x.fillStyle="#092438",x.fillRect(0,0,768,480),x.fillStyle="#17799e",x.fillRect(0,0,768,60),x.font="bold 30px sans-serif",x.fillStyle="#fff",x.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let S=0;S<11;S++)x.fillStyle="#16526c",x.fillRect(22+32*v,80+32*S,30,30);for(let v=0;v<720;v++){const S=240-126*Math.sin(v*.012);x.fillStyle="#ffca60",x.fillRect(22+v,S,4,5),x.fillStyle="#7bdcd0",x.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}x.fillStyle="white",x.fillRect(367,337,19,19),x.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),g=(x,v,...S)=>e(new $r(new Os(S.map(w=>J(...w))),22,v,6,!1),x,0,0,0);for(const x of[-1,1]){n(f,.08,3.28,18,x*1.74,0,-3),n(f,3.46,.08,18,0,x*1.61,-3);for(const v of[-1,1]){n(Xe,.52,.54,18,x*1.49,v*1.37,-3,0,0,Math.PI/4);for(let S=0;S<3;S++){const w=x*(1.19+S*.064),b=v*(1.14-S*.054);t([o,Je,f][S],.023,[w,b,6],[w,b,-12])}}for(let v=0;v<10;v++){const S=5-v*1.69,w=v<2?0:v<5?1:2,b=v===1&&x===1||v===3&&x>0||v===6&&x<0||v===9,R=x<0?v===2||v===8:v===4||v===6;for(let M=0;M<3;M++){const E=(M-1)*.76;for(let T=0;T<2;T++){const P=S+(T-.5)*.807;n(Je,.14,.738,.795,x*1.59,E,P),h(4*w+(v+M+2*T+(x===1?1:0))%4,.783,.722,x*1.517,E,P,0,-x*Lt);for(const N of[-1,1])n(Xe,.084,.037,.035,x*1.476,E+N*.095,P+.29);n(o,.04,.224,.04,x*1.424,E,P+.29)}if(M===1){n(Xe,.11,.235,.38,x*1.462,E+.095,S-.4),n(Bt,.04,.2,.34,x*1.392,E+.095,S-.4);for(let T=0;T<4;T++)n(T===3?c:d,.033,.029,.043,x*1.363,E+.155,S-.5+T*.068),i(Xe,.02,.04,x*1.355,E+.058,S-.5+T*.068,0,0,Lt)}}n(13095897,2.16,.07,1.61,0,x*1.535,S),h(x>0?12:13,2.14,1.626,0,x*1.496,S,x*Lt);for(const M of[-1,1]){n(M>0?a:o,.158,.06,1.59,x*1.07,M*1.394,S,0,0,-x*M*.6),n(Je,.115,.1,.065,x*1.19,M*1.15,S-.58),t(o,.023,[x*.88,M*1.356,S-.5],[x*.88,M*1.356,S+.5]);for(const E of[-1,1])t(Xe,.025,[x*.88,M*1.355,S+E*.49],[x*.88,M*1.5,S+E*.49])}if(b)for(let M=0;M<(v===3?2:1);M++){const E=-.78+M*.625;r(m,.39,.6,.8,.055,x*1.298,E,S),h(14,.63,.44,x*1.1,E,S,0,-x*Lt),h(14,.304,.38,x*1.3,E,S+.401);for(const T of[-1,1])n(Je,.42,.61,.055,x*1.298,E,S+.265*T);n(o,.032,.08,.38,x*1.081,E+.22,S)}if(x<0&&v===3){r(Je,.415,.77,1.18,.044,-1.303,-.23,S),n(1520715,.061,.56,1.03,-1.091,-.21,S),n(a,.23,.034,1.03,-1.015,.065,S);for(const M of[-1,1])n(Xe,.25,.61,.033,-1.01,-.216,S+M*.517);for(let M=0;M<5;M++){const E=S+(M-2)*.187;i(o,.079,.115,-.976,-.419,E);for(let T=0;T<4;T++){const P=T*1.571+M,N=[-.977+Math.cos(P)*.05,-.175+.067*Math.sin(M*3+T),E+.07*Math.sin(P)];t(7316295,.007,[-.976,-.36,E],N),e(new zn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...N,0,P,.53)}}n(Je,.258,.063,1.08,-1.01,-.51,S),n(o,.026,.039,1.07,-.884,-.356,S)}if(R){const M=-x*.83;n(Bt,.62,.423,.046,x*1.192,.102,S,0,M),e(new pn(.58,.373),x>0?_:l,x*1.173,.105,S+.019,0,M),n(Xe,.61,.034,.362,x*1.051,-.124,S+.13,0,M),h(15,.551,.22,x*1.042,-.104,S+.131,-Lt,M),g(Bt,.012,[x*1.29,-.12,S+.2],[x*1.305,-.38,S+.42],[x*1.22,-.48,S+.21],[x*1.397,.06,S-.42])}if(v%3!==0)for(let M=0;M<3;M++)g([f,Je,d][M],.014,[x*1.32,1.07,S+.805],[x*(1.21+M*.05),.89-M*.08,S+.29],[x*(1.22+M*.06),.72-M*.084,S-.17],[x*1.45,.906-M*.074,S-.58]);if(v===2&&x>0||v===7&&x<0){r(Je,.19,.63,.88,.028,x*1.395,.2,S);for(let M=0;M<3;M++){const E=S+.235*(M-1);i(f,.085,.17,x*1.276,.26,E,0,0,Lt),i([o,d,Xe][M],.078,.1,x*1.181,.26,E,0,0,Lt),g(M===1?o:m,.033,[x*1.13,.26,E],[x*1.03,.18,E],[x*1.07,-.33-M*.07,E-.18],[x*1.43,-.57,E-.22])}}if(v===7&&x<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,S),r(Je,.18,.38,.79,.08,-1.17,.467,S);for(let M=0;M<7;M++)r(12964315,.18,.149,.83,.045,-1.15,.169-M*.157,S);for(const M of[-1,1])n(o,.04,1.3,.062,-1.042,-.246,S+M*.313),n(d,.039,.095,.113,-1.02,-.15,S+M*.313)}if(v===4&&x<0||v===7&&x>0){r(Je,.55,.063,.98,.019,x*1.236,-.36,S);for(let M=0;M<4;M++){const E=S+(M-1.5)*.207;i(Xe,.074,.24,x*1.21,-.2,E),i(M%2?o:d,.078,.039,x*1.21,-.065,E),i(Je,.075,.097,x*1.21,-.195,E)}t(o,.015,[x*1.103,-.17,S-.46],[x*1.103,-.17,S+.46])}}}for(const x of[5.68,-3.2,-11.6]){for(const v of[-1,1])n(Je,.64,3.2,.18,v*1.41,0,x),n(Je,2.42,.57,.18,0,v*1.37,x);for(let v=0;v<4;v++)e(new si(1.05+v*.075,.061,8,56),[o,Je,Xe,Je][v],0,0,x);for(let v=0;v<24;v++){const S=v*Math.PI/12,w=Math.cos(S),b=Math.sin(S);i(f,.035,.17,1.136*w,1.136*b,x+.063,Lt),i(Je,.019,.025,1.136*w,1.136*b,x+.154,Lt),v%3===1&&(n(Xe,.095,.139,.151,1.024*w,1.024*b,x+.071,0,0,S),n(d,.058,.109,.074,1.017*w,1.017*b,x+.175,0,0,S))}for(const v of[-1,1]){e(new si(.932,.028,6,19,.66),o,0,0,x+.216,0,0,v===1?-.33:Math.PI-.33);for(const S of[-.297,.297])t(Xe,.022,[.89*v,S,x+.216],[1.06*v,S,x+.08]);for(let S=0;S<3;S++)n(S===2?c:a,.065,.09,.04,v*(1.07+S*.093),.74,x+.11)}e(new pn(1.13,.219),u,0,1.285,x+.16)}i(Xe,1.7,.08,0,0,-11.81,Lt),i(o,.7,.09,0,0,-11.7,Lt),i(Bt,.6,.1,0,0,-11.64,Lt),e(new pn(.78,.48),_,0,0,-11.565);for(let x=0;x<2;x++){const v=x?-5.61:.54;for(const S of[-1,1]){const w=S*.24;n(f,.32,.078,.52,w,-1.442,v),g(o,.034,[w-.13,-1.4,v],[w-.12,-1.27,v],[w+.12,-1.27,v],[w+.13,-1.4,v])}}const p=s(),y=new Ut(new zn(.014,8,6),c);return p.add(y),p.userData.tick=x=>{const v=x*.052%1*720;y.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},p}function E_(n,e){const t=new Vt,{put:i,ball:r,end:s}=ri(),o=new Qt({color:14805225,roughness:.32,metalness:.28,side:rn}),a=new Qt({color:[1787220,4078674,3355992][e],metalness:.27,roughness:.65,side:rn}),c=new Qt({color:11968888,metalness:.48,roughness:.4}),l=new Nt({color:n});function u(S,w,b,R){const M=new Os(b.map(G=>J(...G))),E=4*(R.length-1),T=new $r(M,E,1,10,!1),P=T.attributes.position,N=T.attributes.normal,B=J(),H=J();for(let G=0;G<=E;G++){M.getPointAt(G/E,B);const Y=Math.min(R.length-2,Math.floor(G/4)),W=we.lerp(R[Y],R[Y+1],G/4-Y);for(let ce=G*11;ce<G*11+11;ce++)H.fromBufferAttribute(N,ce).multiplyScalar(W).add(B),P.setXYZ(ce,H.x,H.y,H.z)}T.computeVertexNormals(),S.put(T,w,0,0,0)}const h={put:i},d=ri();function f(S,w){i(new Ko(S.map(([b,R])=>new xe(b,R)),48).scale(1,.96,.81),w,0,0,0)}f([[.001,.012],[.12,.016],[.115,.045],[.084,.206],[.067,.271],[.089,.323],[.065,.35],[.033,.355]],a),f([[.042,.335],[.126,.313],[.113,.337],[.063,.369],[.045,.375],[.027,.386]],o);for(const[S,w]of[[.116,.036],[.119,.318],[.074,.349],[.052,.365]])i(new si(S,.0025,6,48).scale(1,.81,1),c,0,w*.96,0,Math.PI/2);for(const S of[-1,1]){let R=function(T,P,N=0){const B=.079+.046*(1-T)**2+.012*T**4+N,H=.13+P*1.29+.18*(1-T);return[S*B*Math.sin(H),.018+.299*T+.036*P*(1-T),B*.82*Math.cos(H)]};var v=R;const w=new pn(1,1,8,22),b=w.attributes.position;for(let T=0;T<b.count;T++)b.setXYZ(T,...R(b.getY(T)+.5,b.getX(T)+.5));for(const T of[0,.22,.42,.62]){const P=[0,.12,.34,.59,.84,1].map(N=>R(N,T*(1-N*.8),.001));u(h,T===.22?l:c,P,[3e-4,.0016,.0012,7e-4])}w.computeVertexNormals(),i(w,o,0,0,0);const M=[S*.128,.215,.033],E=[S*.069,.241,.142];u(h,a,[[S*.082,.307,0],[S*.117,.278,.012],M],[.022,.029,.023,.017]),r(c,.019,.019,.019,...M),u(d,o,[M,[S*.108,.219,.085],E],[.016,.023,.021,.014,.012]),u(d,l,[[S*.139,.227,.048],[S*.119,.237,.09],[S*.082,.25,.138]],[4e-4,.002,5e-4]),d.ball(c,.016,.014,.009,...E,0,-S*.55),d.ball(o,.026,.012,.033,S*.057,.244,.16,0,-S*.49);for(const T of[-1,0,1]){const P=T===-1,N=.05+.015*T,B=.177+.005*T,H=[[S*N,.244,B-.01],[S*(N-.004),.249,B+.004],[S*(N-.008+.005*T),P?.261:.252,B+.016],[S*(N-.015+.006*T),P?.267:.262-.004*T,B+(P?.02:.032-.005*T*T)],[S*(N-.022+.007*T),P?.266:.273-.006*T,B+(P?.021:.036-.005*T*T)]];u(d,a,H,[.006,.007,.0047,.005,.0037,.004,.002]),u(d,o,H.slice(0,3),[.006,.0078,.0051]),u(d,c,H.slice(2),[.004,.0052,.003]),d.ball(l,.0034,.0043,.0035,...H[4])}}const m=d.end(),_=new Vt;_.position.set(0,.215,.033),m.position.copy(_.position).negate(),_.add(m),t.add(_);const g=new Ut(new oc(.012),l);g.position.set(0,.296,.19),_.add(g),g.position.sub(_.position),r(c,.022,.029,.011,0,.292,.082),r(l,.013,.021,.007,0,.293,.091),t.add(s());const p=ri();p.ball(o,.074,.094,.071,0,0,0),p.ball(660774,.061,.064,.042,0,-.003,.044);for(const S of[-1,1]){for(let w=0;w<3;w++){const b=[.009,.022,.036,.048].map((R,M)=>{const E=.006+.004*M-.009*w;return[S*R,E,.044+.042*Math.sqrt(1-(R/.061)**2-((E+.003)/.064)**2)]});u(p,l,b,[4e-4,w===0?.003:.0012,.001,2e-4])}for(let w=0;w<3;w++){const b=[[.063,-.019,0],[.084,.016,-.005],[.09+.007*w,.062-.022*w,-.02],[.081+.01*w,.115-.024*w,-.054]];u(p,w===1?c:o,b.map(([R,M,E])=>[S*R,M,E]),[.009,.014,.008,4e-4])}p.ball(c,.008,.039,.023,S*.071,-.002,.002),p.ball(o,.016,.041,.034,S*.063,.006,-.008,0,0,-S*.21)}p.ball(c,.009,.031,.009,0,.063,.057),p.ball(l,.0035,.014,.005,0,.059,.066);const y=p.end();y.position.y=.417,t.add(y);const x=new Qe(n);return t.userData.animate=(S,w)=>{const b=S*.73+e*2.1;t.position.y=-.47+.003*Math.sin(b),_.rotation.x=-.09*Math.sin(b)-.37*w,g.rotation.set(b,2*b,0),g.position.y=.081+.006*Math.sin(b*2),y.rotation.set(.21-.41*w+.019*Math.sin(b),.08*Math.sin(b*.42),0),l.color.copy(x).multiplyScalar(.8+.12*Math.sin(b)+w*.65)},t}const w_=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let So;function Lp(){So||(So=new Image,So.src="./maps/pale-blue-dot.jpg")}function T_(n,e){const t=new Vt;n.add(t);const i=J();let r=0,s;if(e==="pale"){Lp();const a=ln(1584,1568,()=>{}),c=new Ut(new pn(10.1,10),new Nt({map:a}));t.add(c),c.position.set(0,.64,-11);const l=new Ut(new rr(.13,.142,64),new Nt({transparent:!0,color:16768926}));l.position.set(.95,.44,-10.97),t.add(l);const u=ln(1024,92,f=>{f.fillStyle="white",f.font="500 31px system-ui",f.textAlign="center",f.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new Ut(new pn(6.9,.62),new Nt({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let d=!1;s=f=>{!d&&So.naturalWidth&&(a.image.getContext("2d").drawImage(So,0,0,1584,1568),a.needsUpdate=!0,d=!0),l.visible=d&&f<9,l.material.opacity=Math.min(1,Math.max(0,(f-1)*.8),Math.max(0,9-f)),l.scale.setScalar(1+2.2*Math.exp(-f*.85)),t.scale.setScalar(.99)}}else{let u=function(M,E,T,P){const N=new At;N.setAttribute("position",new et(M,3)),N.setAttribute("color",new et(E,3));const B=new ic(N,new jo({map:l,size:T,vertexColors:!0,blending:Ds,transparent:!0,depthWrite:!1}));return B.frustumCulled=!1,B.material.onBeforeCompile=H=>{H.uniforms.travel={value:i},H.uniforms.period={value:P},H.uniforms.center={value:B.position},H.vertexShader=`uniform vec3 travel,period,center;
`+H.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(B),B};var o=u;let a=3432;const c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l=ln(64,64,M=>{const E=M.createRadialGradient(32,32,0,32,32,32);for(const[T,P]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])E.addColorStop(T,"rgba(255,255,255,"+P+")");M.fillStyle=E,M.fillRect(0,0,64,64)}),h=[],d=[],f=[],m=[],_=Array.from({length:382},()=>J(c()-.5,c()-.5,c()-.5).multiplyScalar(110)).filter(M=>M.length()<55);_.push(J(0,1,-31),J(-9,5,-38),J(7,-5,-40),J(12,9,-45),J(-6,-8,-25));for(const M of _){const E=_.slice().sort((T,P)=>T.distanceToSquared(M)-P.distanceToSquared(M));for(const T of E.slice(1,5)){const P=c();for(let N=0;N<54;N++){const B=c(),H=.12+c()**3*2.7,G=M.clone().lerp(T,B);G.y+=Math.sin(Math.PI*B)*.087*M.distanceTo(T),G.addScaledVector(J(c()-.5,c()-.5,c()-.5),H),h.push(...G),d.push(.25+.57*P,.35+.21*P,1-.46*P)}}f.push(...M),m.push(1,.55,.18)}const g=u(h,d,.43,J(110,110,110)),p=u(f,m,3.3,J(110,110,110)),y=[],x=[],v=[],S=[];for(let M=0;M<34e3;M++){const E=M%24,T=c()*Math.PI*2,P=J(Math.cos(T),Math.sin(T),0).multiplyScalar(8+c()**5*.42);P.applyAxisAngle(J(0,1,0),E*Math.PI/24).applyAxisAngle(J(0,0,1),.49),y.push(...P),x.push(.21+.72*Math.abs(Math.cos(T)),.78,.99)}const w=u(y,x,.126,J(78,78,78)),b=Array.from({length:850},(M,E)=>{const T=c()**1.55*2.2,P=T*3.2+E%2*Math.PI+c()*.53;return J(T*Math.cos(P),T*Math.sin(P),.14*(c()-.5)).applyAxisAngle(J(1,0,0),.93)});for(let M=-2;M<=2;M++)for(let E=-1;E<=1;E++)for(let T=-2;T<=1;T++)for(const P of b){v.push(P.x+M*8,P.y+E*6,P.z+T*9);const N=P.length()*.45;S.push(1-.65*N,.64,.34+.66*N)}const R=u(v,S,.16,J(40,18,36));s=M=>{const E=M%34,T=we.smoothstep(E,11,13)*(1-we.smoothstep(E,21,23)),P=we.smoothstep(E,21,23)*(1-we.smoothstep(E,32,34));for(const N of[g,p])N.position.z=6+Math.sin(M*.1)*9,N.rotation.y=M*.026,N.material.opacity=.19+.81*(1-T-P);w.visible=T>0,w.material.opacity=T,w.position.set(0,.9,-23),w.rotation.set(.14+M*.06,M*.19,M*.04),R.visible=P>0,R.material.opacity=P,R.position.set(0,0,-8+(E-21)*.83),R.rotation.z=.32}}return{mode:e,fly(a,c,l){const u=Math.min(1,a.length())*we.clamp(4*l,.24,31);return u&&i.addScaledVector(a,u*c/a.length()),u/1e3},update(a){r+=a,s(r);const c=r%34;return c<4?-1:c<12?0:c<22?1:2},dispose(){t.removeFromParent(),t.traverse(a=>{a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()})}}}function A_(){const n=new AudioContext,e=n.createGain(),t=n.createGain(),i=n.createDelay(2),r=n.createGain(),s=n.createBiquadFilter();t.gain.value=0,t.connect(n.destination),e.connect(t),i.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(i).connect(s).connect(r),r.connect(t),r.connect(i);function o(v,S,w,b,R,M="sine",E=v){const T=n.createOscillator(),P=n.createGain();T.type=M,T.frequency.setValueAtTime(v,S),T.frequency.exponentialRampToValueAtTime(E,S+b),P.gain.setValueAtTime(1e-5,S),P.gain.exponentialRampToValueAtTime(R,S+w),P.gain.exponentialRampToValueAtTime(1e-5,S+b),T.connect(P).connect(e),T.start(S),T.stop(S+b+.1)}const a=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],c=v=>110*2**(v/12);let l=0,u=0;function h(){if(!(n.state!=="running"||document.hidden))for(u<n.currentTime&&(u=n.currentTime+.03);u<n.currentTime+1.8;){const v=a[l%4];for(const[S,w]of v.entries())for(const b of[.997,1.003])o(c(w)*b,u,1.9+S*.23,19,.051/(1+S*.63));for(let S=0;S<4;S++){const w=v[2+(S*2+l)%3]+(S===1?12:0),b=u+[.13,2.52,4.2,6.72][S];o(c(w),b,.085,6,.036),o(c(w)*2.005,b,.033,2.2,.008)}u+=8.4,l++}}const d=n.createBuffer(1,n.sampleRate*3,n.sampleRate),f=d.getChannelData(0);for(let v=0;v<f.length;v++)f[v]=Math.random()*2-1;const m=n.createBufferSource(),_=n.createBiquadFilter(),g=n.createGain();m.buffer=d,m.loop=!0,g.gain.value=0,m.connect(_).connect(g).connect(t),m.start();const p=n.createOscillator(),y=n.createGain();p.frequency.value=54.9,y.gain.value=0,p.connect(y).connect(t),p.start(),n.onstatechange=h,setInterval(h,750);let x=-1;return{enable(v){v&&(n.resume().then(h),h()),t.gain.setTargetAtTime(v?.85:0,n.currentTime,.09)},update(v,S){const w=n.currentTime;w-x<.06||(x=w,g.gain.setTargetAtTime(.54*v,w,.18),_.frequency.setTargetAtTime(135+v*1210,w,.2),y.gain.setTargetAtTime(S*.12,w,.32))},cue(v){const S=n.currentTime+.01;if(v==="launch"&&o(72,S,.14,2.35,.15,"sine",303),v==="click"&&o(660,S,.009,.24,.043,"sine",875),v==="touchdown"&&o(125,S,.023,.88,.16,"sine",40),v==="ping")for(const[w,b]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])o(b,S+w,.013,.26,.094);if(v==="arrive")for(const[w,b]of[330,494,660].entries())o(b,S+w*.17,.058,2.3,.066)}}}const Qi=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([n,e,t,i,r,s,o,a],c)=>({id:n,name:e,kind:t,lat:r,lon:s,year:i,relief:o,info:a,seed:362+c*31,china:n.startsWith("ce"),rover:c>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),lt=Math.PI,bo=we.clamp,Br=we.smoothstep;function hc(n,e){n=bo(n,-90,90),e=bo(e,-180,180);const t=Math.imul(Math.round((n+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:n,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(n).toFixed(3)+"°"+(n<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function _h(n,e){const t=n.lat*lt/180,i=e.lat*lt/180,r=(e.lon-n.lon)*lt/180,s=Math.sin(r)*Math.cos(i),o=Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(r),a=1737*Math.atan2(Math.hypot(o,s),Math.sin(t)*Math.sin(i)+Math.cos(t)*Math.cos(i)*Math.cos(r)),c=(360+Math.atan2(s,o)*180/lt)%360,u=(Oi.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(c/45)%8];return{km:a,deg:c,text:a<.001?it("当前地点"):u+" "+Math.round(c)%360+"° · "+(a<1?Math.round(a*1e3)+" m":a.toFixed(1)+" km")}}const at=12040377,dt=1645602,kt=15591900,Yt=7502211;function R_(n,e){const{box:t,rod:i,ball:r,cyl:s,put:o,end:a}=ri(),c=ln(256,256,p=>{p.fillStyle="#cd872a",p.fillRect(0,0,256,256);for(let y=0;y<3100;y++){const x=e()*256,v=e()*256,S=2+e()*28;p.fillStyle=e()<.5?"#ffea8366":"#5e210756",p.beginPath(),p.moveTo(x,v),p.lineTo(x+e()*S,v+e()*S),p.lineTo(x-S,v+3),p.fill()}});c.wrapS=c.wrapT=nr,c.repeat.set(3,2);const l=new Qt({map:c,bumpMap:c,bumpScale:.055,metalness:.24,roughness:.49}),u=new Qt({map:ln(512,256,p=>{p.fillStyle="#bac1cb",p.fillRect(0,0,512,256);for(let y=0;y<512;y+=32)for(let x=0;x<256;x+=32)p.fillStyle=e()<.5?"#152855":"#243970",p.fillRect(y+1,x+1,31,31),p.fillStyle="#779ade",p.fillRect(y+16,x,1,32)}),roughness:.38,side:rn}),h=new Nt({side:rn,map:ln(384,240,p=>{p.fillStyle=n.china?"#eb2020":"#b42131",p.fillRect(0,0,384,240);function y(x,v,S,w=0){p.beginPath();for(let b=0;b<10;b++){const R=b*lt/5+w,M=b%2?S*.39:S;p.lineTo(x+Math.sin(R)*M,v-Math.cos(R)*M)}p.fill()}if(n.china){p.fillStyle="#ffe950",y(64,60,36);for(const[x,v]of[[128,24],[154,48],[154,84],[128,108]])y(x,v,12,Math.atan2(64-x,v-60))}else{p.fillStyle="white";for(let x=1;x<13;x+=2)p.fillRect(0,240*x/13,384,240/13);p.fillStyle="#18386c",p.fillRect(0,0,159,130),p.fillStyle="white";for(let x=0;x<9;x++)for(let v=0;v<6-x%2;v++)y(13+26*v+13*(x%2),7+14.4*x,5.6)}})});function d(p,y,x,v){i(at,.022,[p,y-.77,x],[p,y,x]),o(new zn(v,24,8,0,2*lt,0,1.25).scale(1,.43,1),kt,p,y,x,-2.36),r(Yt,v*.75,v*.08,v*.75,p,y+.09*v,x+.09*v,.79);for(let S=0;S<3;S++){const w=S*2*lt/3;i(dt,.009,[p+v*.79*Math.cos(w),y+v*.6*Math.sin(w),x-v*.6*Math.sin(w)],[p,y+v*.64,x+v*.64])}r(l,.055,.05,.055,p,y+v*.64,x+v*.64)}const f=n.china,m=f?1.05:2.08,_=f?1.32:2.35;o(new Jt(m,m,f?1.04:1.72,8),l,0,_,0,0,lt/8);for(const p of[-1,1])for(const y of[-1,1]){const x=p*m*1.5,v=y*m*1.5;s(l,f?.24:.46,.1,x,.068,v),s(Yt,f?.13:.31,.07,x,.15,v),o(new Jt(f?.105:.18,f?.24:.46,.09,22),l,x,.124,v);for(const S of[.165,.29,.63,.72]){const w=b=>[x*(1-.58*b),.18+b*(_+.1),v*(1-.58*b)];i(S>.5?dt:at,f?.089:.118,w(S),w(S+.039))}for(const S of[-1,1])i(at,.025,[x,.16,v],[x*.48+S*.16,_*.71,v*.48-S*.16]),i(dt,.019,[x*.75,.52*_,v*.75],[x*.39+S*.34,_*.86,v*.39-S*.34]);i(at,.068,[x,.18,v],[x*.42,_+.28,v*.42]),i(l,.105,[x*.8,_*.32,v*.8],[x*.5,_,v*.5]);for(const S of[0,1])i(dt,.045,[x,.19,v],[S?0:x*.55,_*.68,S?v*.55:0]);t(dt,.13,_*.67,.13,p*.65*m,_,y*.65*m)}if(o(new Jt(.21*m,.43*m,_*.41,24),Yt,0,_*.49,0),f){t(at,1.92,.12,1.92,0,1.89,0);for(const p of[-1,1]){t(dt,1.56,.055,1.39,1.83*p,1.89,0,.25),t(u,1.49,.059,1.34,1.83*p,1.9,0,.25);for(const y of[-.55,.55])i(at,.026,[.8*p,1.21,y],[2*p,1.83,y]);i(at,.022,[.79*p,1.89,-.68],[.79*p,2.83,-.68]),t(at,.28,.075,3.82,.44*p,.73,2.64,.395);for(let y=0;y<21;y++)t(Yt,.31,.05,.035,.44*p,1.48-y*.068,1.02+y*.164,.395)}for(const p of[-1,1]){for(let y=0;y<4;y++)t(at,.052,.055,1.41,p*(1.059+y*.513),1.912,0,.25),t(dt,.043,.09,.07,p*.44,1.43-y*.48,1.12+y*1.15,.395);t(kt,.39,.51,.14,p*.61,1.45,.818);for(let y=0;y<7;y++)t(Yt,.304,.023,.057,p*.61,1.265+y*.057,.894);t(l,.21,.146,.264,p*.81,2.01,.624),s(dt,.058,.102,p*.81,2.01,.778,lt/2);for(const y of[0,1,2])i(kt,.011,[p*.79,2.74-y*.08,-.68],[p*(1.09-y*.06),2.74-y*.08,-.68])}for(let p=0;p<19;p++)t(at,.029,.028,.25,-.86+p*.095,1.971,.816);t(kt,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),t(h,.53,.32,.01,0,1.64,.975)}else{o(new Jt(1.85,2.17,.26,8),dt,0,3.26,0,0,lt/8),t(Yt,2.3,2.1,2.6,0,4.48,-.36);const p=ln(512,512,b=>{b.fillStyle="#b8b9b2",b.fillRect(0,0,512,512);for(let R=0;R<512;R+=128)for(let M=0;M<512;M+=86){b.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",b.fillRect(M+1,R+1,84,126),b.strokeStyle="#676965",b.strokeRect(M+1,R+1,84,126);for(let E=0;E<8;E++)b.fillStyle="#565752",b.fillRect(M+4+E*11,R+4,2,2),b.fillRect(M+4+E*11,R+122,2,2)}}),y=new Qt({map:p,bumpMap:p,bumpScale:.014,metalness:.19,roughness:.51});o(new Jt(1.43,1.43,1.75,8),y,0,4.64,.74,lt/2,0,lt/8);for(const b of[-1,1]){t(dt,.99,1.53,1.75,1.37*b,4.46,-.69),r(b<0?l:at,.53,.74,.69,1.54*b,4.8,.35),t(Yt,.62,.9,.66,b*.93,5.48,-.48);for(const R of[-.95,.56])s(dt,.11,.37,b*1.91,4.27,R);i(at,.021,[b*.72,5.43,0],[b*.72,6.98,0]),i(kt,.025,[b*.52,6.83,0],[b*.92,6.83,0]),i(at,.037,[b*.27,3.38,2.11],[b*.27,.28,3.58])}for(let b=0;b<6;b++)t(dt,.033,1.57,.045,-1.36+b*.54,2.38,1.93),t(at,.28,.114,.12,-.74+b*.296,5.56,1.42);for(const b of[-1,1]){for(let R=0;R<4;R++)t(at,.024,.91,.04,b*(1.2+R*.11),4.41,.96);i(kt,.024,[b*.54,3.51,2.39],[b*.54,4.06,2.39]),i(kt,.024,[b*.54,4.06,2.39],[b*.54,4.28,1.61]),i(at,.039,[b*.6,3.51,2.39],[b*.6,3.02,1.91])}t(dt,1.01,1.14,.14,0,4.05,1.675),t(kt,.93,1.06,.14,0,4.05,1.68),t(h,.56,.32,.025,0,4.17,1.77),t(at,1.34,.12,1.06,0,3.46,2.01);for(let b=0;b<10;b++)t(at,.53,.044,.095,0,.43+b*.305,3.5-b*.145);d(-.75,6.35,-.48,.57),d(-1.43,6.76,.41,.53),i(at,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),i(dt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(dt,.71,.143,.17,.27,5.86,1.527);for(let b=0;b<6;b++)t(at,.043,.14,.038,.012+.099*b,5.86,1.621);for(const b of[-1,1]){t(dt,1.09,.072,.41,b*.7,5.412,1.778,0,0,-b*.149),t(at,1.113,.026,.408,b*.7,5.461,1.775,0,0,-b*.149),t(dt,.16,.78,.26,b*1.228,4.976,1.55,0,0,b*.21),t(l,.225,.62,.25,b*1.183,4.12,1.41);for(let R=0;R<7;R++)t(R%2===0?Yt:dt,.031,.55,.33,b*(.46+.132*R),5.691,.787);i(at,.021,[b*.18,5.56,1.652],[b*.14,4.68,1.659]),t(dt,.36,.22,.1,b*.69,4.303,1.68);for(let R=0;R<4;R++)t(at,.31,.017,.028,b*.69,4.227+R*.05,1.74)}const x=new Qt({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const b of[-1,1]){const M=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([E,T])=>new xe(b*E,T));o(new ac(new uh(M)),x,0,0,1.686);for(let E=0;E<4;E++){const T=M[E],P=M[(E+1)%4];i(dt,.055,[T.x,T.y,1.68],[P.x,P.y,1.68]),i(Yt,.016,[T.x,T.y,1.734],[P.x,P.y,1.734])}for(let E=0;E<4;E++)t(Yt,.035,.31,.043,b*(.71+.095*E),4.24,1.646);i(kt,.024,[b*.46,4.59,1.78],[b*1.21,4.53,1.68]),t(Yt,.13,.44,.06,b*.49,4.04,1.764);for(const E of[3.69,4.39])t(at,.21,.09,.065,b*.45,E,1.8);i(dt,.045,[b*.44,3.34,2.42],[b*.44,.32,3.76]);for(const E of[-1.12,.86]){t(l,.43,.4,.52,b*1.91,4.55,E);for(const T of[-1,1])o(new Jt(.079,.145,.24,12),Yt,b*2.15,4.55+T*.11,E,0,0,b*lt/2),s(dt,.14,.01,b*2.276,4.55+T*.11,E,0,0,lt/2),o(new Jt(.065,.133,.24,12),dt,b*1.89,4.55+.31*T,E,0,0,T>0?lt:0)}for(let E=0;E<3;E++)t(E===1?dt:l,.49,.51,.19,b*1.26,1.77+E*.55,1.62),t(Yt,.54,.03,.22,b*1.26,1.54+E*.55,1.62)}for(let b=0;b<11;b++)t(Yt,.7,.021,.018,0,3.535,1.65+.084*b);t(dt,.34,.107,.049,0,3.782,1.77),i(at,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),o(new Jt(.55,.71,.31,24),dt,0,6.01,.74),s(at,.56,.065,0,6.195,.74),s(dt,.41,.067,0,6.206,.74);for(let b=0;b<24;b++){const R=b*lt/12;s(kt,.021,.048,.497*Math.cos(R),6.24,.74+.497*Math.sin(R))}const v=[];for(let b=0;b<30;b++)v.push(J(-3.76-.097*b,.016,5+.36*Math.sin(b*.41)));o(new $r(new Os(v),54,.014,5),dt,0,0,0),o(new Jt(.28,.56,.17,12),kt,-6.64,.11,4.78),s(l,.24,.34,-6.64,.36,4.78),s(at,.26,.057,-6.64,.55,4.78);for(let b=0;b<3;b++){const R=b*lt*2/3;i(dt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(R),.015,4.78+.63*Math.cos(R)])}const S=new pn(1.52,.94,32,6),w=S.attributes.position;for(let b=0;b<w.count;b++)w.setZ(b,.067*Math.sin(14*w.getX(b)+w.getY(b)*3)+.04*Math.cos(w.getX(b)*8));o(S,h,5.49,1.91,3),s(at,.022,2.48,4.72,1.24,3),t(at,1.57,.025,.025,5.49,2.39,3),t(kt,.85,.08,.63,-3.8,.41,5,.7);for(let b=0;b<10;b++)for(let R=0;R<6;R++)t(11720427,.06,.04,.062,-4.16+.08*b,.61-.062*R,4.85+.074*R,.7);for(const b of[-1,1])i(at,.026,[-3.8+b*.34,0,5.29],[-3.8+b*.34,.46,4.93])}if(n.id==="a12"){for(let x=0;x<3;x++){const v=x*lt*2/3,S=Math.cos(v),w=Math.sin(v);s(kt,.28,.09,8+S*1.9,.05,-7+w*1.9),i(kt,.05,[8+1.9*S,.1,-7+1.9*w],[8,1.48,-7]),i(kt,.038,[8+1.9*S,.1,-7+1.9*w],[8,.71,-7])}t(kt,1.05,.58,.92,8,1.04,-7),s(kt,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(n.id==="a14"){for(const p of[-1,1])s(dt,.26,.134,6.4+.48*p,.263,5,0,0,lt/2),s(at,.17,.14,6.4+.48*p,.263,5,0,0,lt/2),i(at,.022,[6.4+.41*p,.34,5],[6.4+.28*p,.89,6.28]);t(at,.58,.04,.04,6.4,.89,6.28),t(kt,.94,.26,1.16,6.4,.52,5);for(let p=0;p<4;p++)s(Yt,.07,.72,6.08+p*.17,.91,4.57);t(l,.61,.34,.51,6.48,.79,5.11)}if(f||n.rover){const p=f?4:6.7,y=f?5.4:6.5,x=f?.58:.92,v=f?3:2;for(const S of[-1,1])for(let w=0;w<v;w++){const b=(w/(v-1)-.5)*(f?1.03:2.26),R=f?.165:.39;s(dt,R,.19,p+x*S,R,y+b,0,0,lt/2),s(f?l:Yt,R*.65,.2,p+x*S,R,y+b,0,0,lt/2);for(let M=0;M<18;M++){const E=M*lt/9;t(at,.205,.02,.024,p+x*S,R+R*Math.cos(E),y+b+R*Math.sin(E),E)}i(at,.032,[p+x*S,R,y+b],[p,.48,y+b*.61])}if(t(l,x*1.58,.36,f?1.38:2.65,p,.5,y),f){for(const w of[-1,1])t(u,.71,.038,1.28,p+.86*w,.72,y,0,0,.12*w),t(dt,.71,.025,1.29,p+.86*w,.687,y,0,0,.12*w);t(kt,.85,.055,1.29,p,.71,y),t(h,.39,.23,.01,p,.5,y+.695),s(at,.038,.72,p,1.03,y+.38),t(kt,.4,.16,.18,p,1.41,y+.38),t(dt,.47,.18,.123,p,1.416,y+.45);for(const w of[-1,1]){const b=p+.134*w;for(const[R,M,E]of[[.087,.53,at],[.073,.55,dt],[.047,.564,2707820],[.029,.57,dt]])s(E,R,.02,b,1.414,y+M,lt/2);t(Yt,.045,.39,1.42,p+.454*w,.51,y),t(kt,.146,.104,.092,p+.332*w,.606,y+.713),s(dt,.035,.056,p+.332*w,.606,y+.78,lt/2);for(const R of[-.64,0,.64])t(at,.697,.046,.019,p+.86*w,.723,y+R,0,0,.12*w);for(const R of[.51,1.21])t(at,.017,.052,1.303,p+R*w,.718+(R-.86)*.12,y);for(let R=0;R<3;R++){const M=p+x*w,E=(R-1)*.515;i(kt,.036,[M,.17,y+E],[p+.51*w,.42,y+E*.54]),i(Yt,.022,[M,.184,y+E],[p+.51*w,.39,y+E*.54-.18]),s(at,.062,.253,M,.165,y+E,0,0,lt/2);for(let T=0;T<8;T++){const P=T*lt/4;i(Yt,.009,[M+w*.106,.165,y+E],[M+w*.106,.165+.136*Math.sin(P),y+E+.136*Math.cos(P)])}}}for(let w=0;w<9;w++)s(w%3?at:dt,.048,.027,p,.784+w*.063,y+.38);const S=[J(p-.13,.75,y+.25),J(p-.059,.86,y+.42),J(p-.071,1.2,y+.42),J(p,1.376,y+.39)];o(new $r(new Os(S),14,.013,6),dt,0,0,0),s(kt,.155,.079,p,.77,y+.38),t(Yt,.42,.095,.31,p+.18,.781,y-.27);for(let w=0;w<8;w++)t(dt,.022,.021,.265,p+.028+w*.044,.836,y-.27);s(at,.011,.643,p+.326,1.053,y-.49),r(kt,.03,.03,.03,p+.326,1.37,y-.49),d(p-.2,1.12,y-.37,.24)}else{for(const S of[-1,1])t(kt,.55,.64,.1,p+S*.39,1,y-.34,-.21);d(p+.58,1.71,y+.9,.42),s(Yt,.023,2,p-.62,1.37,y+.94)}}const g=a();for(const p of g.children)p.castShadow=p.receiveShadow=!0;return g}function C_(n){const e=ri();if(!n.china)for(let t=0;t<39;t++){const i=t/38,r=i<.47?i*10:4.7+(i-.47)*5,s=3.84+Math.sin(i*lt)*1.65+(t%2?.11:-.11)+Math.max(i-.48,0)*11,o=i<.47?-.33:-1.12;for(let a=0;a<9;a++)e.box(4802372,.023,.006,.119,r+(a-4)*.032*Math.cos(o),.006,s-(a-4)*.032*Math.sin(o),0,o)}if(n.rover||n.china){const t=n.china?4:6.7,i=n.china?5.4:6.5;if(n.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,o=s*lt,a=t*.5;for(const c of[-1,1]){const l=a+c*(n.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,a-l*Math.cos(o),.0045,i-.4+l*Math.sin(o),0,o)}}}return e.end()}function P_(n,e,t){const i=Array.from({length:37},()=>{const g=t()*lt*2,p=2+t()**2*28,y=22+p+t()*114;return[y*Math.sin(g),y*Math.cos(g),p]});if(e.custom){i.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let g=0;g<22;g++){const p=t()*2*lt,y=1.9+5*t(),x=13+y+t()*47;i.push([Math.sin(p)*x,Math.cos(p)*x,y])}}function r(g,p){const y=Math.hypot(g,p);if(!e.custom&&y<14)return 0;let x=.28*Math.sin(g*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(g*1.18-p*1.31);x+=e.relief*.47*Math.sin(g*.082)*Math.cos(p*.046);for(const[b,R,M]of i){const E=((g-b)**2+(p-R)**2)/(M*M);E<2.25&&(x+=M*(.075*Math.exp(-12*(E-1)**2)-.24*(1-Br(E,0,1))))}const v=Math.atan2(g,p),S=e.seed,w=1.7+.58*Math.sin(7*v+S)+.32*Math.cos(v*21)+.13*Math.cos(v*49+S)+.06*Math.cos(133*v);return x*(e.custom?Br(y,2,6):Br(y,14,32))+e.relief*w*3.7*Br(y,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const s=new pn(520,520,244,244).rotateX(-lt/2),o=s.attributes.position,a=[];for(let g=0;g<o.count;g++){const p=o.getX(g),y=o.getZ(g),x=r(p,y);o.setY(g,x),s.attributes.uv.setXY(g,p/8,y/8);const v=e.custom?0:Math.exp(-.087*(p*p+y*y)),S=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*y));a.push(S,S*.968,S*.95)}s.setAttribute("color",new et(a,3)),s.computeVertexNormals();const c=ln(768,768,(g,p,y)=>{const x=g.createImageData(p,y);for(let v=0;v<x.data.length;v+=4){const S=132+68*t()+31*t();x.data.set([S,S,S,255],v)}g.putImageData(x,0,0);for(let v=0;v<480;v++){const S=t()*p,w=t()*y,b=t()*74+7,R=g.createRadialGradient(S,w,0,S,w,b);R.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),R.addColorStop(1,"#88888800"),g.fillStyle=R,g.fillRect(S-b,w-b,2*b,2*b)}for(let v=0;v<14e3;v++){const S=t()*p,w=t()*y,b=.4+t()**8*5;g.fillStyle="#25252859",g.beginPath(),g.ellipse(S+b*.61,w,b*1.24,b*.68,-.3,0,2*lt),g.fill(),g.fillStyle="#e3dfda6b",g.beginPath(),g.arc(S,w,b*.71,0,2*lt),g.fill()}});c.wrapT=c.wrapS=nr,c.anisotropy=4;const l=new Qt({vertexColors:!0,map:c,bumpMap:c,bumpScale:.026,roughness:1});if(e.id==="a17"){const g=new Ut(new Zo(1.2,29),new Qt({map:c,color:11626561}));g.rotation.x=-lt/2,g.position.set(-5.6,.003,2.7),g.scale.y=.57,g.receiveShadow=!0,n.add(g)}const u=new Ut(s,l);u.receiveShadow=!0,n.add(u);const h=new Kr(1,2),d=h.attributes.position;for(let g=0;g<d.count;g++){const p=d.getX(g),y=d.getY(g),x=d.getZ(g),v=.86+.15*Math.sin(5*p+3*x)*Math.cos(7*y)+.084*Math.cos(11*x-3*y);d.setXYZ(g,p*v+.21*y,Math.min(.61,y*v),x*v)}h.computeVertexNormals();const f=new ir(h,new Qt({map:c,bumpMap:c,bumpScale:.067,roughness:1}),2700),m=new Ft,_=new Qe;for(let g=0;g<f.count;g++){const p=t()*lt*2,y=1+t()**2*103,x=Math.cos(p)*y,v=Math.sin(p)*y,S=.018+t()**7*(y<11?.14:y<21?.42:1.56);m.position.set(x,r(x,v)-S*.18,v),m.scale.set(S*(1+t()*.88),S*.77,S),m.rotation.set(t(),t()*6,t()*.7),m.updateMatrix(),f.setMatrixAt(g,m.matrix),f.setColorAt(g,_.setScalar(.18+t()*.49))}return f.castShadow=f.receiveShadow=!0,n.add(f),r}function L_(n,e,t,i){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Vt;n.add(o);const a=P_(o,t,s);t.custom||o.add(R_(t,s),C_(t));const c=new zl(16774631,3.48);c.position.set(-33,17,13),c.castShadow=!0;const l=c.shadow;l.mapSize.setScalar(i?1024:2048),Object.assign(l.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),l.camera.updateProjectionMatrix(),l.bias=-15e-5,l.normalBias=.023,l.autoUpdate=!1,l.needsUpdate=!0,e.shadowMap.enabled=!0,o.add(c,c.target,new dh(10859222,12893618,.39));const u=new Vt;n.add(u);const h=[];for(let w=0;w<3e3;w++)h.push(...J().setFromSphericalCoords(2700,Math.acos(s()),s()*lt*2));const d=new At;d.setAttribute("position",new et(h,3)),u.add(new ic(d,new jo({color:8489121,size:1.1,sizeAttenuation:!1})));const f=Math.asin(Math.cos(t.lat*lt/180)*Math.cos(t.lon*lt/180));let m;if(f>0){const w=new hh().load("./maps/2k_earth_daymap.jpg");w.colorSpace=Mn,m=new Ut(new zn(28,48,32),new Qt({map:w,emissiveMap:w,emissive:7638718})),m.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580),m.rotation.set(.46,-.74,-.3),u.add(m)}const _=J(),g=J(),p=t.custom?0:t.china?10.9:t.rover?17:14,y={site:t,group:o,sky:u,location:t,altitude:0,speed:0,descent:0,eye:_,reset:x,update:v,dispose:S};y.earthrise=w=>{if(!m)return;const b=-.04+.32*Br(w,0,9);m.position.set(-.24,Math.sin(b),-Math.cos(b)).setLength(1580),m.scale.setScalar(1.52)};function x(){m&&(m.scale.setScalar(1),m.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580)),y.descent=4,_.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,p+14),v(0,J(),1)}function v(w,b,R){if(g.copy(_),b.lengthSq()&&(y.descent=0),y.descent){y.descent=Math.max(0,y.descent-w);const B=Br(y.descent,0,4);_.z=p+14*B,_.y=1.64+(t.custom?22:6.36)*B}else{if(y.guided&&b.lengthSq()===0){const G=Br(y.guided,4,10);_.z=p-(t.china?2.25:5.7)*G,_.x=t.china?1.8+1.06*G:1.74-1.96*G}_.addScaledVector(b,w*bo(R*1.9,.06,18)/Math.max(1,b.length()));const B=Math.hypot(_.x,_.z);B>108&&(_.x*=108/B,_.z*=108/B);const H=t.china?1.46:2.41;if(!t.custom&&_.y<(t.china?3.2:6.6)&&Math.hypot(_.x,_.z)<H){const G=Math.atan2(_.z,_.x);_.x=Math.cos(G)*H,_.z=Math.sin(G)*H}_.y=bo(_.y,a(_.x,_.z)+1.64,52)}const M=t.lat*lt/180,E=Math.hypot(_.x,_.z-p)/1737e3,T=Math.atan2(_.x,p-_.z),P=Math.asin(bo(Math.sin(M)*Math.cos(E)+Math.cos(M)*Math.sin(E)*Math.cos(T),-1,1)),N=t.lon+Math.atan2(Math.sin(T)*Math.sin(E)*Math.cos(M),Math.cos(E)-Math.sin(M)*Math.sin(P))*180/lt;y.location={lat:P*180/lt,lon:(N+540)%360-180},y.altitude=_.y-a(_.x,_.z),y.speed=w?g.distanceTo(_)/w/1e3:0,o.position.copy(_).negate(),o.updateMatrixWorld(),l.updateMatrices(c)}function S(){const w=new Set;for(const b of[o,u])b.removeFromParent(),b.traverse(R=>{R.geometry?.dispose(),R.material&&w.add(R.material)});for(const b of w)b.map?.dispose(),b.dispose();l.dispose(),e.shadowMap.enabled=!1}return x(),y}function D_(){const n=[new U(-.97,.243,0),new U(.97,-.243,0),new U],e=[new U(.48,.43,.05),new U(.455,.435,-.05),new U(-.935,-.865,0)],t=new U;function i(h){for(let d=1;d<3;d++)for(let f=0;f<d;f++){t.subVectors(n[f],n[d]);const m=h/(t.lengthSq()*t.length());e[d].addScaledVector(t,m),e[f].addScaledVector(t,-m)}}function r(h){for(let d=0;d<3;d++)n[d].addScaledVector(e[d],h)}const s=1/128,o=s/(2-Math.cbrt(2)),a=s-2*o;let c=0,l=0;function u(h,d){for(c+=h;c>=s;)i(o/2),r(o),i((o+a)/2),r(a),i((o+a)/2),r(o),i(o/2),c-=s,++l%4===0&&d?.(n)}return{p:n,v:e,advance:u}}const vn={rate:1,time:0};let $c=1;const Un={get value(){return vn.rate||$c},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(n){vn.rate=$c=10**(Math.max(0,Math.min(1,n))*4-2)},nudge(n){this.set(this.fraction+n/400)},pause(){vn.rate=vn.rate?0:$c}},Bo=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],Eu=J(0,1,0),Dp=[];function fc(n,e,t){for(const[i,r]of n.entries()){const s=ie[r],o=ie[e].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/t[i]},Dp.push(s)}}fc(Bo,"sun",[45,67,98,130,178,242,311,402]);fc(["station","moon"],"earth",[1/0,32]);fc(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);fc(["titan"],"saturn",[65]);const yh=["alpha","beta","proxima"].map(n=>ie[n]),Mh=ie.tris.p.clone().add(J(0,38e5,-125e5)),U_=ie.tris.p.clone().sub(Mh),I_=ie.tri.p.clone().sub(ie.tris.p),Gf=D_(),N_=new Dn().setFromEuler(new xn(.82,-.22,.13)),Up=()=>vn.time*.008;for(const n of yh)n.trail={points:Array.from({length:72},()=>J()),next:0,count:0};function Ip(n,e){n.copy(e).applyQuaternion(N_).multiplyScalar(445e4).add(Mh)}function F_(n){for(let e=0;e<3;e++){const t=yh[e].trail;Ip(t.points[t.next],n[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function Np(n){Gf.advance(n*2.6,F_);for(let e=0;e<3;e++)Ip(yh[e].p,Gf.p[e])}Np(0);function z_(n){const e=vn.time+=n*vn.rate;for(const t of Dp){const i=t.orbit;i.angle=e*i.omega,t.p.copy(i.offset).applyAxisAngle(Eu,i.angle).add(i.center)}ie.tris.p.copy(U_).applyAxisAngle(Eu,Up()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(Mh),ie.tri.p.copy(ie.tris.p).add(I_),Np(n*vn.rate)}const Vs=new Dn().setFromEuler(new xn(.4,-.51,.3,"ZYX")),kl=J(0,0,1).applyQuaternion(Vs),Vl={m31:new xn(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new xn(-Math.acos(.127),0,-.1,"ZYX")},ns={blueRing:["进入蓝色星环","m31",()=>J(.19,-.57,.114).applyEuler(Vl.m31).multiplyScalar(ie.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>J(-.25,-.71,.066).applyEuler(Vl.opo0328a).multiplyScalar(ie.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>J(0,0,ie.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>J(0,0,ie.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>J(0,0,ie.earth.r*1.36)],aurora:["极地极光","earth",()=>J(0,0,ie.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>kl.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>J(0,7.5,3.6).multiplyScalar(bn)],earthMoon:["地月公转","earth",()=>J(0,89500,24e3)],rings:["穿入土星环","saturn",()=>J(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*ie.saturn.r).applyAxisAngle(J(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>J(-.21,.046,.085).multiplyScalar(ie.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>J(0,0,ie.tris.r*9.5).applyAxisAngle(Eu,Up())],pale:["回望暗淡蓝点","voyager",()=>J(0,0,.008)],rise:["月面地出","moon",()=>J(0,0,ie.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>J(0,0,ie.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>J(0,4.3,6.3).multiplyScalar(ie.hole.r)],home:["返回舱外","station"]};for(const n of Qi)ns[n.id]=[n.name,"moon",()=>J(0,0,ie.moon.r*1.008)];for(const n of["sun","earth","moon","saturn","jupiter","tris"])ns[n]=["近看"+ie[n].name,n,()=>J(0,0,ie[n].r*1.055)];function Fa(n,e=t=>t.d){const t=(s,o,a)=>{const c=Math.max(0,Math.min(1,(s-o)/(a-o)));return 1-c*c*(3-2*c)};if(n===ie.earth||n===ie.moon){const s=n===ie.earth,o=s?ie.moon:ie.earth;return 1-(s?.922:.72)*t(e(o),o.r*3.2,o.r*3.2+12500)}if(n!==ie.sun)return 1;let i=0,r=1;for(const s of Bo){const o=ie[s],a=t(e(o),Math.max(76e3,o.r*6),Math.max(76e4,o.r*18));a>i&&(i=a,r=Math.min(1,.015*Math.sqrt(bn*e(n))/n.r))}return 1-(1-r)*i}const Fp=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings"],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。先停在远处，看看三颗恒星如何相互牵引。","它们交替靠近、分离。试着追踪其中一颗，猜猜它下一次转向。","suns",15],["tris","三体星","向下靠近三体星，寻找极地上空的实验场。","光网沿山脊延伸，观测者正在同步磁环。"],["tri","智子实验场","前方是质子展开实验。请留意中央的发光球。","抬头看，光网正在越过天顶，包裹整颗三体星。","lab",13],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。"],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm"],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Xt=Fp.map(([n,,,e,t=!1,i=7],r)=>[n,rd(r,e),t,i]),Qr=Fp.map(([,n,e])=>[it(n),Oi.startsWith("zh")?it(e):it("下一站 · ")+it(n)]);function zp(n){return n>zt?Number((n/zt).toPrecision(3))+" 光年/s":n>Oo?Number((n/Oo).toPrecision(3)).toLocaleString("en-US")+" c":n<1?(n*1e3).toFixed(1)+" m/s":ii(n)+"/s"}const ao=J(),O_=new Dn;function Op(n,e){return ao.copy(n).normalize().applyQuaternion(O_.copy(e).invert()),{angle:Math.atan2(ao.x,ao.y),behind:ao.z>0,aligned:ao.z<-.988}}function Bp(n){return n.route?n.route.p<.5?"加速":"减速":n.speed?"推进":"悬停"}function B_(n){const e=ln(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=Pn;const t=e.image.getContext("2d"),i=new Vt;n.add(i);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Ut(new pn(1.12,.254),new Nt({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=-.365,s.renderOrder=8090;const o=new Ut(new rc(.023,.07,4),new Nt({...r,color:16761451}));o.renderOrder=8091,i.add(s,o);let a="",c=0;return function(u,h,d,f,m,_,g,p,y){if(i.visible=h.active&&!h.menu&&(!!y||m>=0||!!p||h.source!=="controller"&&!!d.route),!i.visible)return;i.position.copy(h.head),i.quaternion.copy(h.orientation);const{angle:x,behind:v,aligned:S}=Op(d.route?.sight||f.delta,h.orientation),b=f.id==="voyager"&&m>=0&&Xt[m][2]===!0?we.clamp(-f.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(b/1.62),s.scale.setScalar((m>=0?1.22:1)*b/1.62),o.visible=!y&&!S&&m<0&&!p,o.rotation.z=-x,o.position.set(.53*Math.sin(x),.37*Math.cos(x),-1.35),u<c)return;c=u+(y?.progress!=null?.05:.16);const R=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,M=y?y.title:p?"星际漫游  ·  旅程已中断":m>=0?"星际漫游   "+String(m+1).padStart(2,"0")+" / "+Xt.length+"     "+Qr[m][0]+"   ·   "+(_?"已暂停":d.route?"前往途中":"到站观景"):f.name+(v?" · 身后":"")+"    "+R+"°   "+(_?"暂停":Bp(d))+"  "+zp(_?0:d.speed),E=y?.hint||p||(m>=0?_?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":g:d.route?"距目标 "+ii(f.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),T=it(M),P=g===E?E:it(E),N=Math.round(448*(y?.progress||0)),B=T+P+N;if(B===a)return;a=B,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const H=t.measureText(P).width>944,G=H?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,G,1024,232-2*G,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(T,512,G+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",H){let Y=Math.ceil(P.length/2);for(let W=Y-3;W<=Y+3;W++)if("。！？，、 ".includes(P[W])){Y=W+1;break}"。！？，、".includes(P[Y])&&Y++,t.fillText(P.slice(0,Y),512,127,952),t.fillText(P.slice(Y),512,188,952)}else t.fillText(P,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,y?.progress!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-G,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-G,N,5)),e.needsUpdate=!0}}function k_(n){const e=2*Math.min(n,1-n);return e<=0?0:.5*Math.exp(2-2/e)}const Cs=n=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(n.kind),V_=kl.clone().multiplyScalar(.00902),Qc=Vs.clone().invert();function Wf(n,e,t,i,r){const s=e.x*e.x+e.y*e.y,o=n.x*e.x+n.y*e.y,a=n.x*n.x+n.y*n.y-t*t,c=o*o-s*a;if(c<0||s<1e-12&&a>0)return 1/0;let l=s<1e-12?-1/0:(-o-Math.sqrt(c))/s,u=s<1e-12?1/0:(-o+Math.sqrt(c))/s;if(Math.abs(e.z)<1e-9){if(n.z<i||n.z>r)return 1/0}else{const h=(i-n.z)/e.z,d=(r-n.z)/e.z;l=Math.max(l,Math.min(h,d)),u=Math.min(u,Math.max(h,d))}return l>=0&&l<=u?Math.max(0,l-5e-5):1/0}const H_=ie.voyager.p.clone().sub(ie.sun.p).setLength(17);class G_{stationLocal=J();anchor=ie.station;offset=J(0,0,this.anchor.r*this.anchor.view);heading=J(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(e){ie.voyager.p.addScaledVector(H_,e),this.route||z_(e),this.locate()}locate(){let e=1/0;for(const i of $t){i.delta.subVectors(i.p,this.anchor.p).sub(this.offset),i.d=i.delta.length();let r=Cs(i)?i.d-i.r:i.d;i.id==="milky"&&i.d<i.r*.75||r<e&&(e=r,this.nearest=i)}const t=this.stationLocal.copy(ie.station.delta).negate().applyQuaternion(Qc);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==ie.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===ie.saturn){const i=ie.saturn,r=Math.abs(i.delta.x*-.188+i.delta.y*.927+i.delta.z*.325)/i.r,s=Math.hypot(i.delta.x,i.delta.y,i.delta.z)/i.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*we.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const i=t?.custom?J(0,0,e.r*1.008):ns[t]?.[2]?.()??(t===!0?J(0,5e-5,.00169):J(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&i.applyAxisAngle(J(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const M=t==="undock";M&&i.copy(kl).multiplyScalar(.022);const E=this.stationLocal.clone(),T=E.distanceTo(J(0,0,M?.022:.003));this.route={target:e,detail:t,end:i,from:E,dock:!0,yaw:Math.atan2(i.x,i.z),p:0,duration:we.clamp(T*92+2.5,3,7),length:T};return}const s=e.d,o=M=>Cs(M)||M===ie.station&&e===M&&s>.026&&t!=="cabin",a=Math.max(s,i.length()),c=Math.min(a,Math.max(5e-4,this.nearest.d*.19)),l=e.delta.clone().add(i),u=l.clone().multiplyScalar(.5),h=J(),d=(M,E)=>{const T=M.clone().normalize(),P=M.length();for(const N of $t){if(!o(N))continue;const B=E?J().subVectors(N.p,e.p).sub(i):N.delta.clone(),H=N.r*(N.id==="haumea"?1.4:1.002);if(B.addScaledVector(T,-we.clamp(B.dot(T),0,P)).length()<H*.999999)return!1}return!0},f=l.clone().normalize(),m=J().crossVectors(f,Math.abs(f.y)<.9?J(0,1,0):J(1,0,0)).normalize();for(let M=0;M<256&&(h.subVectors(u,l),!(d(u,!1)&&d(h,!0)));M++){const E=a*.035*1.77**Math.floor(M/32);u.copy(l).multiplyScalar(.5).addScaledVector(m.clone().applyAxisAngle(f,M*2.4),E)}h.subVectors(u,l);const _=u.length(),g=h.length(),p=u.normalize(),y=h.normalize().negate();let x=Math.min(_,g)*.91;for(const M of $t)if(o(M)){const E=M.delta.clone().addScaledVector(p,-_).length()-M.r*(M.id==="haumea"?1.4:1.002);x=Math.min(x,Math.max(0,E*.97))}const v=[0];for(let M=0;M<80;M++){const E=(M+.5)/80;v.push(v[M]+2*x/80*J().lerpVectors(p,y,E).length())}const S=_-x,w=g-x,b=S+v[80]+w,R=Math.log10(1+b/Math.min(c,i.length()));this.route={detail:t,yaw:r,target:e,end:i,origin:this.anchor,from:this.offset.clone(),u:p,v:y,arc:v,cut:x,first:S,last:w,length:b,duration:we.clamp(3.1+R*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const i=k_(t.p),r=(t.p<.5?i:1-i)*t.length,s=(t.p>=.5?i:1-i)*t.length;if(t.dock){this.anchor=t.target;const a=we.smoothstep(t.p,0,1),c=t.detail==="undock",l=we.smoothstep(t.p,0,c?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!c,h=we.lerp(t.from.z,c?.022:.003,a),d=u?we.lerp(we.lerp(t.from.z,Math.min(.013,t.from.z),l),.003,we.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-l),t.from.y*(1-l),d).applyQuaternion(Vs),this.heading.copy(kl).multiplyScalar(c?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const a=r-t.first;let c=0;for(;c<79&&t.arc[c+1]<a;)c++;const l=(c+(a-t.arc[c])/(t.arc[c+1]-t.arc[c]||1))/80;this.offset.addScaledVector(t.u,t.cut*l*(2-l)).addScaledVector(t.v,t.cut*l*l),this.heading.lerp(t.v,l).normalize()}const o=2*Math.min(t.p,1-t.p);if(this.speed=o>0?4*i*t.length/(t.duration*o*o):0,this.locate(),t.p===1)return this.route=null,this.speed=0,t.target}move(e,t,i){if(e.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(i?12:1)*Math.min(1,e.length()),s=e.normalize();this.heading.copy(s);let o=Math.min(r*t,zt*2e7);for(const a of $t){if(!Cs(a))continue;const c=a.delta.dot(s);if(c<=0)continue;const l=a.r*(a.id==="hole"?1.18:a.id==="haumea"?1.4:1.002),u=a.delta.lengthSq()-c*c;u<l*l&&(o=Math.min(o,Math.max(0,c-Math.sqrt(l*l-u))))}if(!this.cabin&&this.anchor===ie.station){const a=V_.clone().sub(this.offset),c=a.dot(s);if(c>0&&this.stationLocal.z>.00902&&a.addScaledVector(s,-Math.min(o,c)).length()<75e-5)return this.offset.addScaledVector(s,Math.min(o,Math.max(0,c-75e-5))),this.speed=0,this.locate(),"board";const l=s.clone().applyQuaternion(Qc);o=Math.min(o,Wf(this.stationLocal,l,.0022,-.0137,.0058),Wf(this.stationLocal,l,.00118,.0057,.00902))}if(this.offset.addScaledVector(s,o),this.cabin&&this.anchor===ie.station){this.offset.applyQuaternion(Qc),this.offset.x=we.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=we.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const a=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),l=(this.offset.z>.0054?62e-5:75e-5+6e-4*we.smoothstep(a,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);l<1&&(this.offset.x*=l,this.offset.y*=l),this.offset.applyQuaternion(Vs)}this.speed=o/(t||1),this.locate()}}const W_=Math.sqrt(27)/2;function X_(n=768,e=512){const t=new Uint16Array(n*e*4),i=Jd.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let a=0;a<n;a++){const c=2*a/(n-1)-1,l=W_*Math.exp(4*c*Math.abs(c));let u=0,h=1,d=4*Math.PI,f=0,m=0;for(let _=0;_<e;_++){const g=_*r;if(t[(_*n+a)*4]=i(u),!(g>=d))for(let p=0;p<4;p++){const y=1.5*u*u/l-u,x=u+s*h/2,v=h+s*y/2,S=1.5*x*x/l-x,w=u+s*v/2,b=h+s*S/2,R=1.5*w*w/l-w,M=u+s*b,E=h+s*R,T=1.5*M*M/l-M,P=u;u+=s*(h+2*v+2*b+E)/6,h+=s*(y+2*S+2*R+T)/6;const N=Math.atan2(u*Math.sqrt(Math.max(0,1-u/l)),h);for(;m<e&&m*Math.PI/2/(e-1)<=N;){const B=(m*Math.PI/2/(e-1)-f)/Math.max(1e-10,N-f);t[(m*n+a)*4+1]=i(g+s*(p+B)),m++}if(f=N,u<0||u>l){u=u<0?0:l,d=g+s*(p+(u-P)/Math.max(1e-10,Math.abs(h*s))*Math.sign(h));break}}}for(let _=0;_<e;_++)t[(_*n+a)*4+2]=i(d)}const o=new Yo(t,n,e,Yn,es);return o.minFilter=o.magFilter=Pn,o.needsUpdate=!0,o}const q_=`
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
  }`,Y_=`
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
`,kp={transparent:!0,depthWrite:!1,blending:Ds},j_=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Z_(n,e){return new Ln({...kp,side:rn,forceSinglePass:!0,uniforms:{time:n},vertexShader:j_+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function J_(n,e){const t=Z_(e,`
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
    `),i=new At,r=[],s=[];for(const a of[-2,-1,1,2])for(let c=0;c<=800;c++){const l=r.length/3;for(let u=0;u<=3;u++){const h=l+u;c&&u&&s.push(h-5,h-4,h-1,h-1,h-4,h),r.push(c*Math.PI/400,u/3,a)}}i.setAttribute("position",new et(r,3)),i.setAttribute("polar",i.attributes.position),i.setIndex(s);const o=new Ut(i,t);return o.frustumCulled=!1,n.add(o),o}function K_(n,e){const t=new Uint8Array(262144);let i=295;for(let a=0;a<t.length;a++)t[a]=(i=Math.imul(i,1664525)+1013904223)>>>24;const r=new Yo(t,256,256);r.wrapS=r.wrapT=nr,r.magFilter=r.minFilter=Pn,r.needsUpdate=!0;const s=new Ln({...kp,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
    }`}),o=new ir(new ar(1,1,1),s,16);return o.frustumCulled=!1,n.add(o),o}function wu(n){const e={value:1};return n.traverse(t=>{const i=t.material;!i||!i.depthTest||(i.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const pi=we.smoothstep,eu=J(),Di=J(),lo=new Ft,Xf=new Qe;function Sh(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const tu=new Map;function $_(n,e){const t=n*13+e;if(tu.has(t))return tu.get(t);const i=new Kr(1,n),r=i.attributes.position,s=J(),o=Sh(71+e),a=[];for(let u=0;u<12;u++)a.push([J().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const c=[];for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);const{x:h,y:d,z:f}=s;let m=1+.097*Math.sin(4*h+3*f+e)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*f);m+=.028*Math.sin(12*h+4*f)*Math.cos(7*d+e)+.014*Math.cos(24*f+13*h);for(const[g,p]of a){const y=s.distanceTo(g)/p;y<1.28&&(m+=p*(.07*(1-pi(Math.abs(y-1),0,.29))-.24*(1-pi(y,.26,1))))}const _=Math.max(.26,.76+(m-1)*1.82+.08*Math.sin(22*d+10*f));c.push(_,_,_),r.setXYZ(u,...s.multiplyScalar(m))}i.setAttribute("color",new et(c,3)),i.deleteAttribute("normal");const l=m_(i,1e-4);return l.computeVertexNormals(),tu.set(t,l),l}function Vp(n,e,t,i){const r=[],s=new Qt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:i,bumpScale:t?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const c=new ir($_(o,a),s,o===3?e:56);c.frustumCulled=!1,c.instanceMatrix.setUsage(Zr),n.add(c),r.push(c)}return{clear(){for(const o of r)o.count=0},draw(o,a,c,l,u,h,d){const f=r[o%3+(u>h*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const m=o*.75487766%1;lo.position.set(a,c,l),lo.quaternion.copy(d),lo.scale.set(u*(.76+.36*m),u*(.55+.45*(o*.317%1)),u*.92),lo.updateMatrix(),f.setMatrixAt(f.count,lo.matrix),Xf.setHex(t?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),f.setColorAt(f.count++,Xf.multiplyScalar(.66+.38*m))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function Hp(n){return new Dn().setFromEuler(new xn(n()*6,n()*6,n()*6))}function Q_(n,e,t,i){const r=Sh(129),s=new Vt,o=[],a=[],c=[],l=Vp(s,590,!0,i);for(let h=0;h<41e3;h++){const d=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const m=J(f*Math.cos(d),f*Math.sin(d),(r()+r()-1)*.055);o.push(...m),a.push(.94,.87,.75),h<19200&&c.push({p:m,size:.0014+.013*r()**6,q:Hp(r)})}const u=t(s,o,a,2.7);return n.add(s),()=>{Di.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(eu.set(0,0,1),-.2).applyAxisAngle(eu.set(1,0,0),1.24);const h=Math.hypot(Di.x,Di.y),d=Math.hypot(Di.z,Math.max(0,1.18-h,h-2.3)),f=1-pi(d,.035,.45);if(s.visible=f>0,n.material.uniforms.strength.value=1-f*.98,!!s.visible){u.material.opacity=.84*f,s.rotation.z=vn.time*.006,Di.applyAxisAngle(eu.set(0,0,1),-s.rotation.z),l.clear();for(let m=0;m<c.length;m++){const{p:_,size:g,q:p}=c[m],y=_.distanceToSquared(Di);if(y>.48||y>g*g*42e3)continue;const x=Math.sqrt(y),v=f*(1-pi(x,.36,.69))*pi(x/g,1.05,2.6);v>.01&&l.draw(m,_.x,_.y,_.z,g*v,x,p)}l.flush()}}}const Tu=vh(2.1),Gp=vh(3.28);function ey(n){const e=Math.hypot(n.x,n.z);return Math.hypot(n.y,Math.max(0,Tu-e,e-Gp))}function ty(n,e,t){const i=Sh(837),r=[],s=[],o=new Vt;n.add(o);for(let f=0;f<16200;f++){const m=6.283*i(),_=(Tu+i()*(Gp-Tu))/bn;r.push(Math.cos(m)*_,(i()+i()-1)*.103,Math.sin(m)*_),s.push(.83,.68,.53)}const a=e(o,r,s,2.85),c=wu(o),l=[];function u(f,m){const _=new Vt,g=[],p=Vp(_,240,!1,t);for(let x=0;x<520;x++){const v=J(i()*2-1,i()*2-1,i()*2-1);g.push({p:v,q:Hp(i),r:.002+.039*i()**5})}n.add(_);const y=Math.min(1e3,1060/f);_.scale.setScalar(f*y),wu(_).value=1/y,l[m]={group:_,field:p,seeds:g,radius:f}}const h=[18e5,9e4,4200,210,11],d=f=>f-2*Math.floor((f+1)*.5);return(f,m)=>{const _=ie.sun,g=_.d/bn;if(o.visible=g<32,!o.visible){for(const x of l)x&&(x.group.visible=!1);return}const p=1260/Math.max(3,g);o.scale.setScalar(p),o.position.copy(_.delta).multiplyScalar(p/bn),c.value=bn/p;const y=ey(_.delta);a.material.opacity=(.14+.57*f+.66*(1-pi(y,13e4,19e5)))*(1-pi(g,17,32));for(let x=0;x<h.length;x++){const v=h[x],S=(1-pi(y,1e5+v*.09,32e4+v*.47))*(1-pi(m/v,.35,2.5))*(1-f);if(S<=0){l[x]&&(l[x].group.visible=!1);continue}l[x]||u(v,x);const{field:w,group:b,seeds:R}=l[x];b.visible=!0,Di.copy(_.delta).divideScalar(v),w.clear();for(let M=0;M<R.length;M++){const{p:E,r:T,q:P}=R[M],N=d(Di.x+E.x),B=d(Di.y+E.y),H=d(Di.z+E.z),G=N*N+B*B+H*H;if(G>1)continue;const Y=Math.sqrt(G),W=(1-pi(Y,.63,1))*pi(Y/T,1.2,3.6),ce=x===h.length-1?1:.48;W>.02&&w.draw(M,N,B,H,T*W*S*ce,Y,P)}w.flush()}}}const ny=new hh,nu=new Map,iy={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},Au=new Map;function qf(n){for(const e of n||[])Au.get(e)?.()}function gi(n){if(!nu.has(n)){const e=iy[n],t="./maps/"+n,i=e?new cn:ny.load(t);if(e){let r=!1,s=!1;const o=l=>{i.image&&i.dispose(),i.image=l,i.needsUpdate=!0},a=()=>{if(r=!0,!s)return;Au.delete(i);const l=new Image;l.fetchPriority="low",l.onload=()=>o(l),l.src=t};Au.set(i,a);const c=new Image;c.fetchPriority="high",c.onload=()=>{o(c),s=!0,r&&a()},c.onerror=()=>{s=!0,a()},c.src="./maps/preview/"+e+".webp"}i.colorSpace=Mn,i.wrapS=nr,i.anisotropy=4,nu.set(n,i)}return nu.get(n)}const ei=n=>gi("2k_"+n+".jpg"),Hs=new zn(1,112,72),ea=new pn(2,2),Fn={transparent:!0,depthWrite:!1,blending:Ds},ko={value:0};function Kt(n,e,t){const i=new Ut(e,t);return n.add(i),i}const ry=`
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
}`;function er(n,e,t={}){return new Ln({uniforms:{time:ko,...n},vertexShader:ry,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const Wp=ln(256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,i])=>e.addColorStop(t,"rgba(255,255,255,"+i+")")),n.fillStyle=e,n.fillRect(0,0,256,256)});function _r(n,e,t,i=1){const r=new eh(new ec({...Fn,map:Wp,color:e,opacity:i}));return r.scale.setScalar(t),n.add(r),r}function ta(n=837){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function ni(n,e,t,i){const r=new At;r.setAttribute("position",new et(e,3)),r.setAttribute("color",new et(t,3));const s=new ic(r,new jo({...Fn,vertexColors:!0,map:Wp,size:i,sizeAttenuation:!1}));return n.add(s),s}function sy(n){n.background=new Qe(132368);const e=new Vt;n.add(e);const t=Kt(e,Hs,new Nt({map:ei("stars_milky_way"),side:qt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const i=ta(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...J().setFromSphericalCoords(4250,Math.acos(2*i()-1),i()*6.283));let a=.15+Math.pow(i(),6)*1.8;s.push(a*(.55+i()*.55),a*.85,a*(.65+i()*.8))}ni(e,r,s,3.25),ni(e,r.slice(0,651),s.slice(0,651),7);for(const[o,a,c,l,u,h,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=Kt(e,ea,er({pic:{value:gi(o+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Fn));f.position.set(a,c,l).setLength(3e3),f.lookAt(0,0,0),f.scale.set(u*3e3,h*3e3,1),f.renderOrder=-4}return e.renderOrder=-100,e.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),e}const Xp=`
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
`,Yf=.132;function oy(n){const e=[];for(const o of Bo){const a=ie[o].orbit,c=Math.hypot(a.offset.x,a.offset.z)/bn;for(let l=0;l<192;l++)for(const u of[l,l+1]){const h=u*Math.PI/96;e.push(c*Math.cos(h),a.offset.y/bn,c*Math.sin(h))}}const t=new At;t.setAttribute("position",new et(e,3));const i=new nc(t,new qs({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));n.add(i);const r=new rr(.991,1.01,128),s=new Ut(r,new Nt({side:rn,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,n.add(s),s}function ay(n,e,t){const{id:i}=e,r=i==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;i==="tris"?o=ei("mercury"):i==="jupiter"?o=gi("jupiter-opal.jpg"):r?o=t?ei("earth_daymap"):gi("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(i)?o=gi(i+".webp"):o=ei({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[i]||i);const a=er({polarNight:{value:!1},nearby:{value:0},moon:{value:i==="moon"},tris:{value:i==="tris"},day:{value:o},night:{value:r?ei("earth_nightmap"):null},clouds:{value:r?t?ei("earth_clouds"):gi("clouds.webp"):null},tint:{value:new Qe(s[i]||16777215)},earth:{value:r},saturn:{value:i==="saturn"},jupiter:{value:i==="jupiter"}},`
    ${Xp}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${Y_}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=Ni,n.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const c=Kt(n,Hs,a);c.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[i]??.75,i==="jupiter"&&(c.rotation.x=-.205,c.scale.y=.935),i==="haumea"&&c.scale.set(1.38,.65,.84),r&&(c.rotation.x=1.03,Kt(n,Hs,er({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Fn,side:qt})).scale.setScalar(1.021));let l;if(["saturn","uranus","haumea"].includes(i)){const _=i==="saturn",g=_?1.18:1.72,p=_?2.3:1.86,y=new rr(g,p,240,1),x=y.attributes.position;for(let S=0;S<x.count;S++)y.attributes.uv.setXY(S,(Math.hypot(x.getX(S),x.getY(S))-g)/(p-g),.5);const v=Kt(n,y,er({rings:{value:gi("2k_saturn_ring_alpha.png")},strength:{value:_?1:.42}},`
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
      }`,{transparent:!0,side:rn,depthWrite:!1}));v.rotation.x=-1.24,_&&(l=Q_(v,e,ni,ei("moon"))),n.rotation.z=i==="uranus"?1.33:.2}const u=i==="tris"?py(n):null,h=r?J_(c,ko):null,d=i==="jupiter"?.022:r?.014:i==="moon"?.003:.011;let f=c.rotation.x,m=c.rotation.y;n.userData.tick=()=>{if(a.uniforms.nearby.value=1-we.smoothstep(e.d/e.r,1.035,1.68),c.rotation.y=m+vn.time*d,c.rotation.x=f,h&&(h.visible=e.d/e.r<7,a.uniforms.polarNight.value=n.userData.focus?.[1]>.8),n.userData.focus){const[_,g]=n.userData.focus;if(c.rotation.set(Math.atan(Math.tan((g-.5)*Math.PI)*c.scale.y),(.25-_)*Math.PI*2,0),n.userData.approachFrom){const{rotation:p,path:y}=n.userData.approachFrom;y.p>=.43?n.userData.approachFrom=null:c.quaternion.slerp(p,1-we.smootherstep(y.p,0,.43))}(i==="mars"||i==="jupiter")&&(f=c.rotation.x,m=c.rotation.y-vn.time*d,n.userData.holdFocus||(n.userData.focus=null))}l?.(),u?.(ko.value)}}let wi;function ly(){if(wi)return wi;const n=ta(412),e=Float32Array.from({length:2048},()=>.09+.82*n()),t=new Uint8Array(256*256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let s=5,o=5;for(let a=(i>>3)-1;a<=(i>>3)+1;a++)for(let c=(r>>3)-1;c<=(r>>3)+1;c++){const l=((a&31)*32+(c&31))*2,u=(c+e[l]-r/8)**2+(a+e[l+1]-i/8)**2;o=Math.min(o,Math.max(s,u)),s=Math.min(s,u)}t[i*256+r]=255*Math.min(1,(Math.sqrt(o)-Math.sqrt(s))*2.8)}return wi=new Yo(t,256,256,qo),wi.generateMipmaps=!0,wi.wrapS=wi.wrapT=nr,wi.minFilter=Ji,wi.magFilter=Pn,wi.needsUpdate=!0,wi}function cy(n,e){const t=e.id==="sun",i={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;_r(n,i,6.8,1);const r=_r(n,16768940,19,.59),s=t?gi("sun-detail.jpg"):ei("sun");t&&(s.anisotropy=1,s.wrapT=Ro,n.userData.maps=[s]);const o=Array.from({length:11},()=>new Ht),a=Kt(n,Hs,er({spots:{value:o},cells:{value:t?ly():null},closeUp:{value:0},pic:{value:s},tint:{value:new Qe(i)},solar:{value:t}},`
    uniform sampler2D pic;
    ${Xp}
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
    }`));if(!t){n.userData.tick=u=>{a.rotation.y=u*.005,r.visible=e.d>38*e.r};return}const c=Kt(n,ea,er({pic:{value:ei("sun")}},`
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
    }`,Fn)),l=K_(n,ko);n.userData.tick=u=>{for(let f=0;f<o.length;f++){const m=u*(.041+.025*(.37*f%1))+f*.287,_=Math.floor(m),g=f*5+_;o[f].set(f?(.15+f*.141+_*.381)%1:.25+.003*Math.sin(g),f?.49+.131*Math.sin(g):.503+.001*Math.cos(g),g,m-_)}const h=n.position.length()/n.scale.x,d=h<19;r.visible=!d,a.material.uniforms.closeUp.value=1-we.smoothstep(h,1.05,1.7),a.rotation.y=.14*Math.sin(vn.time*.026)+vn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(h*h)))),l.material.uniforms.samples.value=h<1.65?5:9,l.visible=d,l.rotation.y=a.rotation.y}}function uy(n){const e={value:1},t=Kt(n,Hs,er({paths:{value:X_()},noise:{value:ei("sun")},sky:{value:ei("stars_milky_way")},origin:{value:n.position},unit:e},q_,{transparent:!0,side:qt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,n.userData.tick=()=>{e.value=n.scale.x;const i=Math.min(12.1*e.value,3200);t.scale.setScalar(i/e.value),t.position.copy(n.position).multiplyScalar((i/(12.1*e.value)-1)/e.value)}}function hy(n){const e=new Vt,t=J(),i={value:0},r=ta(97241),s=new Ft;n.add(e);function o(){for(const[a,c]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const l={pic:{value:gi(a+".jpg")},eye:{value:t},fade:i,tilt:{value:a==="m31"}},u=new Ln({...Fn,side:qt,uniforms:l,vertexShader:`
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
        }`}),h=new ir(ea,u,128);h.frustumCulled=!1;for(let d=0;d<h.count;d++){const f=d<25?320:d<65?880:2400,m=(d<25?.055:d<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(m,m*c*(.38+.62*r()),f),s.updateMatrix(),h.setMatrixAt(d,s.matrix),h.setColorAt(d,new Qe().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(h)}}return a=>{const c=ie.sun,l=Math.log1p(c.d/2e9),u=we.smoothstep(l,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||o(),t.copy(c.delta).multiplyScalar(-l*1.14/c.d),i.value=u*(.59+.14*a))}}function qp(n,e,t,i){const r=Math.min(1350,e.length/3),s=new xp().copy(ea);s.instanceCount=r;const o=(c,l,u)=>s.setAttribute(c,new Il(new Float32Array(l),u));o("center",e.slice(0,r*3),3),o("tint",t.slice(0,r*3),3),o("radius",Array.from({length:r},()=>24e-5+.001*i()**6),1);const a=Kt(n,s,new Ln({...Fn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return a.frustumCulled=!1,a}function fy(n,e,t,i){const r=e.id==="m31",s=new Vt;s.rotation.copy(Vl[e.id]),n.add(s);const o=Kt(s,new zn(1.38,36,22),new Ln({transparent:!0,depthWrite:!1,side:qt,uniforms:{survey:{value:t},blue:{value:r}},vertexShader:`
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
      }`,blending:Iu,blendSrc:Nu,blendDst:To}));o.renderOrder=-2;const a=[],c=[],l=new Qe;for(let f=0;f<56e3;f++){const m=i()<(r?.13:.39),_=i()*Math.PI*2,g=i()+i()+i()-1.5,p=m?i()**1.6*(r?.29:.54):r?(i()<.63?.59:.85)+g*.118-.035*Math.sin(2*_+g+7.7):.24+i()*.73,y=(i()+i()+i()-1.5)*(m?.045+.69*p:r?.048:.027);a.push(Math.cos(_)*p,Math.sin(_)*p,y),l.setHex(m||!r?i()<.35?16764050:16774122:i()<.13?16169983:i()<.46?11919103:4750846),c.push(...l.multiplyScalar(.14+.85*i()**4))}const u=ni(s,a,c,3.1),h=ni(s,a.slice(0,11250),c.slice(0,11250),16),d=qp(s,a,c,i);n.userData.tick=()=>{const f=n.position.length()/n.scale.x,m=1-we.smoothstep(f,.56,2.9),_=we.smoothstep(1/f,.035,.36);u.material.opacity=(r?.43:.17)*_+.98*m,h.material.opacity=(r?.11:.028)*_+.125*m,h.material.size=15+36*m,d.visible=m>.01,d.material.uniforms.gain.value=m}}function dy(n,e){const t=ta(369),i=[],r=[];if(e.id==="milky"){for(let f=0;f<54e3;f++){const m=t()**.84,_=f%4*Math.PI/2+(m-.52)*5.6+(t()+t()-1)*(.57+.22/m)+.085*Math.sin(48*m+f%4),g=(t()+t()-1)*(.046+.2*Math.exp(-12*m));i.push(m*Math.cos(_),m*Math.sin(_),g);const p=new Qe(m<.21?16768933:t()<.09?16742297:t()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+t()*.8))}ni(n,i,r,3.3),ni(n,i.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,_r(n,16766626,.79,1.45),_r(n,16772520,.24,1.3);const l=_r(n,16757061,.092,2);l.position.x=.52;const u=Kt(n,new si(.026,.0024,6,36),new Nt({color:16760131}));u.position.x=.52;const h=ln(512,88,f=>{f.fillStyle="#ffdc88",f.font="bold 54px system-ui",f.textAlign="center",f.fillText(it("太阳 · 猎户臂"),256,64,478)}),d=new eh(new ec({map:h,transparent:!0,depthWrite:!1}));n.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),n.rotation.x=-.79,n.userData.tick=()=>{const f=ie.sun.d/zt,m=Math.max(n.userData.approach||0,we.smoothstep(Math.log10(1+f),1.1,4.63));l.visible=u.visible=m>.34,d.visible=m>.52&&!n.userData.quiet;for(const _ of n.children)_.isPoints&&(_.material.opacity=(_.material.size>5?.19:1.7)*m);for(const _ of n.children)_.isSprite&&_!==d&&_!==l&&(_.visible=m>.12)};return}const s=gi(e.id+".jpg");if(Vl[e.id])return fy(n,e,s,t);const o=Kt(n,ea,er({mixPhoto:{value:1},pic:{value:s}},`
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
    }`,{...Fn,side:rn})),a={heic0506a:.694,heic0602a:.782}[e.id];o.scale.set(1.32,1.32*a,1);const c=()=>{const l=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});l.canvas.width=l.canvas.height=256,l.drawImage(s.image,0,0,256,256);const u=l.getImageData(0,0,256,256).data;for(let _=0;_<196e3;_++){const g=t(),p=t(),y=4*((g*256|0)+(p*256|0)*256),x=Math.hypot(g-.5,p-.5);x>.47||t()<Math.max(0,(x-.3)*5.9)||u[y+1]<t()*265+15||(i.push((g-.5)*2.64,(.5-p)*2.64*a,(t()+t()-1)*.14),r.push(u[y]/255,u[y+1]/255,u[y+2]/220))}const h=ni(n,i,r,3.2),d=ni(n,i.slice(0,18e3),r.slice(0,18e3),20),f=ni(n,i.slice(0,4200),r.slice(0,4200),7),m=qp(n,i,r,t);n.userData.tick=()=>{const _=1-we.smoothstep(n.position.length()/n.scale.x,.82,2.21);o.material.uniforms.mixPhoto.value=1-_,o.visible=_<1,h.material.opacity=.68+_*1.7,d.material.opacity=.045+.23*_,d.material.size=18+65*_,f.material.opacity=_*1.65,m.visible=_>.01,m.material.uniforms.gain.value=_}};s.image?c():s.onUpdate=()=>{s.onUpdate=null,c()}}function py(n){const e={value:0},t={value:0},i=Kt(n,Hs,er({amount:e,exterior:t},`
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
    }`,{...Fn,side:rn}));return i.material.forceSinglePass=!0,i.scale.setScalar(1.083),r=>{const s=ie.tri.obj?.userData.start;i.visible=s!=null&&r>s+1.1,t.value=we.smoothstep(ie.tris.d/ie.tris.r,1.1,1.7),i.visible&&(e.value=Math.min(1,(r-s-1.1)/5.6))}}function my(n){const e=ta(417),t=_r(n,2581724,3,.46);t.position.z=-.9;const i=new ir(new Jt(.04,.115,1,5),new Qt({color:2373208,metalness:.5}),320),r=new Ft,s=[],o=[];for(let S=0;S<320;S++){const w=(e()-.5)*9,b=-.85-e()*4,R=.24+e()**2*1.1;r.position.set(w,R*.5-.69,b),r.scale.set(.47,R,.47),r.updateMatrix(),i.setMatrixAt(S,r.matrix);for(let M=0;M<6;M++)s.push(w,R-.67-M*.031,b+.024),o.push(.05,.72,.98)}n.add(i),ni(n,s,o,4);const a=new Qt({color:1848393,metalness:.56,roughness:.31}),c=new Nt({color:4517604}),l=new Nt({color:16759654}),u=Kt(n,new Jt(1.51,1.68,.14,48),a);u.position.y=-.53;const h=[];for(let S=0;S<3;S++){const w=E_([6291444,16757856,12295679][S],S);w.position.set((S-1)*.79,-.46,S===1?-.68:.36),w.scale.setScalar(S===1?1.83:1.64),n.add(w),h.push(w)}for(let S=0;S<9;S++){const w=Kt(n,new si(.22+.144*S,.003,5,88),S%4?c:l);w.rotation.x=1.571,w.position.y=-.454}const d=Kt(n,new Jt(.213,.34,.21,12),a);d.position.y=-.36;const f=Kt(n,new Jt(.018,.107,.51,32,1,!0),new Nt({...Fn,color:3604479,opacity:.19}));f.position.y=.003;const m=new Vt;n.add(m),m.position.set(0,.19,.26);for(let S=0;S<4;S++){const w=Kt(m,new si(.19+S*.035,.004,6,72),S%2?c:l);w.rotation.set(S*1.18,.8+S*.66,0),Kt(w,new zn(.018,10,8),l).position.x=.19+S*.035}const _=Kt(n,new Kr(.081,2),l);_.position.copy(m.position),_r(_,16748604,.85,1.5);const g=Kt(_,new Kr(.133,1),new Nt({...Fn,color:5700844,wireframe:!0})),p=[],y=[];for(let S=0;S<64;S++){const w=S*2.4;for(let b=0;b<32;b++)for(const R of[b,b+1]){const M=R/32,E=.018+M*M*(1.4+Math.sin(w)*.84);p.push(E*Math.cos(w+M*2),M*4.6,E*Math.sin(w+M*2)),y.push(.31+M*.29,.81,1)}}const x=new At;x.setAttribute("position",new et(p,3)),x.setAttribute("color",new et(y,3));const v=new nc(x,new qs({...Fn,vertexColors:!0}));n.add(v),v.position.set(0,.19,.26),n.userData.tick=S=>{const w=S-(n.userData.start??1/0),b=we.smoothstep(w,0,2.2);h.forEach((R,M)=>{R.rotation.y=(1-M)*.74+.018*Math.sin(S*.38+M),R.userData.animate(S,b)}),m.rotation.set(S*.51,S*.62,S*.19),m.scale.setScalar(1+Math.sin(b*Math.PI)*.69-b*.77),_.rotation.y=S*.5,g.rotation.x=S,_.position.y=.19+2*b*b,_.scale.setScalar(1-b*.975),v.visible=b>0,v.scale.setScalar(.02+.98*b),v.rotation.y=S*.42,v.material.opacity=(.16+.7*Math.sin(b*Math.PI))*b}}function gy(n){const e=["alpha","beta","proxima"].map((i,r)=>{const s=ie[i].trail.points.length+1,o=new At,a=new Qe([16768141,16750675,16731447][r]),c=new En(new Float32Array(3*s),3).setUsage(Zr),l=[];for(let h=0;h<s;h++)l.push(...a.clone().multiplyScalar((1-h/s)**1.5));o.setAttribute("color",new et(l,3)),o.setAttribute("position",c);const u=new th(o,new qs({...Fn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,n.add(u),{star:ie[i],line:u,vertices:c}}),t=J();return()=>{const i=ie.tris.d<2e6;for(const{star:r,line:s,vertices:o}of e){if(s.visible=i,!i)continue;const{points:a,next:c,count:l}=r.trail;for(let u=0;u<=l;u++)t.copy(r.delta),u&&t.sub(r.p).add(a[(c-u+a.length)%a.length]),t.setLength(1250+14*Math.log1p(t.length())),o.setXYZ(u,t.x,t.y,t.z);o.needsUpdate=!0,s.geometry.setDrawRange(0,l+1)}}}function vy(n,e,t,i=n){const r=sy(n),s=hy(n),o=gy(n),a=new zl(16773852,3.45);a.position.set(-4,6,4);const c=new zl(8960767,2);c.position.set(3,-4,-1),n.add(new dh(13492223,6257579,1.17),a,c,e);const l=M_(),u=J();i.add(l);const h=__(),d=J(),f=new Dn;let m=0;e.add(h),h.scale.setScalar(.39);const _=[-1,1].map(X=>{const te=_r(h,4574975,.5,1);return te.position.set(X*.3,-.34,.26),te}),g=new At,p=new Float32Array(1080);g.setAttribute("position",new En(p,3).setUsage(Zr));const y=new nc(g,new qs({...Fn,color:10079999,opacity:.4}));y.frustumCulled=!1,n.add(y);const x=J(0,0,-1),v=new Vt;n.add(v);const S=oy(v),w=S.clone();S.geometry=new rr(.954,1.046,128),n.add(w);let b=0,R=0,M=null;const E=J(),T=J(),P=ty(n,ni,ei("moon"));function N(X){const te=new Vt;if(X.id==="station"){const _e=x_(),Pe=b_();_e.quaternion.copy(Vs),Pe.quaternion.setFromRotationMatrix(new Tt().lookAt(J(0,0,1).applyQuaternion(Vs),J(),J(0,1,0))),te.add(_e,Pe),te.userData.tick=de=>{Pe.visible=X.d<.11,Pe.visible&&Pe.userData.tick(de)}}else X.id==="voyager"?te.add(y_(gi("record.jpg"))):X.id==="tri"?my(te):X.id==="hole"?uy(te):X.id==="horizon"?te.name="Observable horizon":X.id==="belt"?te.name="Main belt waypoint":X.section===4?dy(te,X):X.kind==="恒星"?cy(te,X):ay(te,X,t);X.section<3&&(te.userData.kmPerUnit=wu(te)),X.obj=te,n.add(te)}const B=new Map;let H=!1;function G(X,te){let{d:_e,r:Pe,id:de}=X;const q=b>0&&(Bo.includes(de)||de==="moon"||de==="sun"),$=M?.presentation&&M.target===ie.tris&&(de==="alpha"||de==="beta"||de==="proxima"),ae=$||M?.target===X||!(b>.02&&!q&&X.section<3)&&!(de==="milky"&&ie.sun.d<zt*12)&&(q||(Pe/_e>.0012||X.kind==="恒星"&&Pe/_e>14e-5)&&!(de==="milky"&&_e<Pe*.06));if(X.section===4&&de!=="hole"&&Pe/_e<.074&&M?.target!==X||!ae){X.obj&&(X.obj.visible=!1);return}X.obj||N(X);const me=X.obj;if(me.visible=!0,Pe/_e>.06&&qf(me.userData.maps),me.userData.maps)for(const je of me.userData.maps)B.set(je,te);const Le=Math.min(1e3,(1250+14*Math.log1p(_e))/Math.max(_e,Pe));me.position.copy(X.delta).multiplyScalar(Le);const tt=X.section<3?Fa(X):1;if(me.scale.setScalar(Le*(de==="station"||de==="voyager"?.001:Pe*tt)),de==="moon"&&me.scale.multiplyScalar(1+.7*R),q){const je={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[de];me.scale.lerp(E.setScalar(je*v.scale.x),b),de==="moon"?(T.subVectors(X.p,ie.earth.p),T.y=0,T.setLength(Yf*v.scale.x).addScaledVector(S.position,v.scale.x).add(v.position)):T.copy(X.delta).multiplyScalar(v.scale.x/bn),me.position.lerp(T,b)}if($){const je=we.smoothstep(M.p,.14,1),D=T.subVectors(X.p,ie.tris.p);D.sub(M.end);const st=1250+14*Math.log1p(D.length());me.position.copy(D).setLength(st),me.scale.setScalar(st*Pe*je/D.length()),me.visible=je>0}else if(M?.target===X&&M.presentation){const{direction:je,start:D,end:st}=M.presentation,Ue=we.smoothstep(M.p,0,1),fe=we.lerp(D,st,Ue*(.26+.74*Ue)),ge=Math.min(_e,Math.max(Pe,Pe/fe)),nt=Math.min(1e3*ge,1250+14*Math.log1p(ge));me.position.copy(je).multiplyScalar(nt),me.scale.setScalar(nt*fe*(de==="station"||de==="voyager"?.001/Pe:1))}else if(M?.target===X&&M.disc){const je=M.disc,D=we.smoothstep(M.p,0,1),st=Math.log(je.initial/_e)/je.logDistance,Ue=Number.isFinite(st)&&Math.abs(je.logDistance)>.2?we.clamp(st,0,1):D;je.last=Math.max(je.last,.72*Ue+.28*D),me.scale.setScalar(me.position.length()*je.start*Math.exp(je.logAngle*je.last))}if(M?.target===X&&M.sight&&!M.presentation&&!b){const je=me.position.length();me.position.copy(M.sight).multiplyScalar(je)}$&&!me.visible||(me.userData.kmPerUnit&&(me.userData.kmPerUnit.value=_e/Math.max(1e-9,me.position.length()),X.angularRadius=me.scale.x*(de==="station"?Pe*1e3:1)/me.position.length()),me.userData.approach=M?.target===X&&M.presentation?we.smoothstep(M.p,.08,.46):0,me.userData.quiet=H,me.userData.tick?.(te))}let Y=0,W;function ce(X,te,_e){if(_e){if(_e.diagram=b,_e.moonBoost=R,!_e.dock&&te!=="system"&&X.id!=="belt"&&X.id!=="horizon"&&X.d>_e.end.length()*5){const Pe=q=>J().subVectors(q.p,X.p).sub(_e.end).length(),de=X.r*Fa(X,Pe)/_e.end.length();_e.presentation={direction:_e.sight||_e.end.clone().normalize().negate(),start:Math.min(de,X.r/X.d),end:de}}if(X.section<3&&(Bo.includes(X.id)||X.id==="moon"||X.id==="sun")&&te!=="system"){const Pe=$=>J().subVectors($.p,X.p).sub(_e.end).length(),de=X.obj?.visible&&X.angularRadius||Fa(X)*X.r/X.d,q=Fa(X,Pe)*X.r/_e.end.length();_e.disc={initial:X.d,start:de,logAngle:Math.log(q/de),logDistance:Math.log(X.d/_e.end.length()),last:0}}}W&&(W.userData.focus=null),X.obj||N(X),W=X.obj,X.id==="moon"&&(W.userData.approachFrom=_e?.landing?{rotation:X.obj.children[0].quaternion.clone(),path:_e}:null),W.userData.holdFocus=_e?.guided||!!te,W.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[te]??{jupiter:[.647,.373],mars:[.284,.45]}[X.id],qf(X.obj.userData.maps)}function Me(X,te,_e,Pe,de){l.visible=!e.userData.hideBody&&!X.menu&&(X.active||!e.userData.suit),l.visible&&l.userData.pose(X.active?X.head:e.position,X.active?X.look:e.getWorldDirection(u),X.active?te:null,_e,X.active?X.suitRotation:null,Pe,de)}return{draw:G,prepare:ce,pose:Me,update(X,te,_e,Pe,de,q,$,ae=0,me=null){M=me,H=te.active&&te.source==="controller";const Le=me?d.set(0,0,-1).applyQuaternion(te.active?te.suitRotation:e.quaternion):$;if(Me(te,_e,de,Pe,Le),y.visible=q>.012,y.visible){Y=(Y+Pe*(.14+q*1.46))%1,y.quaternion.setFromUnitVectors(x,me?.sight||$),y.material.opacity=q*(te.active?.37:.68);for(let fe=0;fe<180;fe++){const ge=fe*2.4,nt=(fe*.61803+Y)%1,Se=1.4+fe*.3781%1*4.5;for(let qe=0;qe<2;qe++){const Rt=fe*6+qe*3;p[Rt]=Math.cos(ge)*Se,p[Rt+1]=Math.sin(ge)*Se,p[Rt+2]=nt*19-15+qe*(.04+q*1.85)}}g.attributes.position.needsUpdate=!0}for(const[fe,ge]of B)X-ge>(t?4:12)&&(fe.dispose(),B.delete(fe));ko.value=X;const tt=ie.sun.d/bn;o(),s(q),r.visible=!0;const je=ie.sun.d>zt*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*we.smoothstep(ie.sun.d/zt,1e3,38e3)),r.userData.far!==je){r.userData.far=je,r.children[0].visible=!je;for(const fe of r.children.slice(1))fe.isPoints?fe.material.opacity=je?.32:1:fe.visible=!je}if(b=we.smoothstep(Math.abs(ie.sun.delta.y)/bn,.32,2.9)*(1-we.smoothstep(tt,16,38)),b>0)for(const fe of $t)fe.section===2&&(b*=we.smoothstep(fe.d/fe.r,10,90));const D=ie.earth,st=ie.moon.orbit.offset;if(R=we.smoothstep(D.d,48e3,79e3)*(1-we.smoothstep(D.d,25e4,42e4))*we.smoothstep(Math.abs(D.delta.y),29e3,7e4),M){const fe=we.smoothstep(M.p,0,1);b=M.diagram*(1-fe)+(M.detail==="system"?fe:0),R=M.moonBoost*(1-fe)+(M.detail==="earthMoon"?fe:0)}if(w.visible=R>.01,w.visible){const fe=(1250+14*Math.log1p(D.d))/D.d;w.position.copy(D.delta),w.position.y+=st.y,w.position.multiplyScalar(fe),w.scale.setScalar(Math.hypot(st.x,st.z)*fe)}P(b,ae),v.visible=b>.01,v.visible&&(v.scale.setScalar(1260/Math.max(tt,3)),S.position.subVectors(ie.earth.p,ie.sun.p).divideScalar(bn),S.position.y+=ie.moon.orbit.offset.y/bn,S.scale.setScalar(Yf),v.position.copy(ie.sun.delta).multiplyScalar(v.scale.x/bn));const Ue=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(X*1.4),-3.6),h.scale.setScalar(.39*Ue*(M?.landing?1-we.smoothstep(M.p,.28,.56):1)),h.visible=!te.active&&e.userData.suit&&!e.userData.cabin&&!M?.landing?.transfer,h.visible){m=we.damp(m,de,6,Pe),d.copy(Le).applyQuaternion(f.copy(e.quaternion).invert());const fe=de*d.x;h.rotation.x=we.damp(h.rotation.x,-.35-m*.46+de*d.y*.49,6,Pe),h.rotation.y=we.damp(h.rotation.y,.6-.9*fe,6,Pe),h.rotation.z=we.damp(h.rotation.z,-.32-.38*fe+.045*Math.sin(X*.97),6,Pe),_.forEach(ge=>{ge.scale.set(.38,.52+m*.82,1),ge.material.opacity=.72+m*.95})}}}}const xy=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((n,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>n+"-"+t));function _y(){const n=new Vt,e=new zn(1,10,8),t=new Qt({roughness:.68}),i=[0,1].map(()=>{const f=new ir(e,t,32);return f.frustumCulled=!1,f.userData.wrist=new U,f.userData.toward=new U,f.instanceMatrix.setUsage(Zr),n.add(f),f}),r=new Qe,s=new Ft,o=new U(0,1,0),a=new U,c=a.clone(),l=a.clone(),u=a.clone(),h=a.clone();function d(f,m,_,g,p){for(const x of i)x.visible=!1;for(const x of g||_){let b=function(R,M,E,T){s.scale.set(M,E,T),s.updateMatrix(),S.setMatrixAt(w,s.matrix),S.setColorAt(w++,r.setHex(R))};var y=b;const v=g?x.s:x;if(!g&&!v.hand)continue;const S=i[v.handedness==="left"?0:1];let w=0;if(v.hand){const R=T=>{const P=v.hand.get(T);return P&&f.getJointPose(P,m)?.transform.position},M=R("wrist"),E=R("middle-finger-phalanx-proximal");if(!M||!E)continue;u.copy(M),h.subVectors(E,u).normalize();for(const T of xy){a.copy(u);for(let P=0;P<T.length;P++){const N=R(T[P]);if(!N)break;c.copy(N);const B=P<2?.019:.0115;s.position.lerpVectors(a,c,.5),s.quaternion.setFromUnitVectors(o,l.subVectors(c,a).normalize()),b(P===T.length-1?6385798:14936559,B,a.distanceTo(c)*.5+.009,B),a.copy(c)}}}else{const R=v.gripSpace&&f.getPose(v.gripSpace,m)?.transform;if(!R)continue;s.position.copy(R.position),s.quaternion.copy(R.orientation),b(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(s.quaternion),u.copy(s.position).addScaledVector(h,-.066);const M=v.handedness==="left"?-1:1;for(let E=0;E<4;E++)s.position.set(.009*M,.045-E*.027,-.039+.004*E).applyQuaternion(s.quaternion).add(R.position),b(15134453,.041,.014,.025);s.position.set(-.036*M,.034,-.011).applyQuaternion(s.quaternion).add(R.position),b(13029853,.023,.032,.044)}p&&u.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(o,h),s.position.copy(u).addScaledVector(h,.019),b(15265268,.047,.048,.047),s.position.copy(u),b(6583948,.052,.021,.052),S.userData.wrist.copy(u),S.userData.toward.copy(h),S.count=w,S.visible=!0,S.instanceMatrix.needsUpdate=S.instanceColor.needsUpdate=!0)}}return{group:n,draw:d}}const za=new U,ws=new U,iu=new Dn;function yy(n,e,t,i=0){if(iu.copy(n.quaternion).invert(),ws.subVectors(e,n.position).applyQuaternion(iu),za.copy(t).applyQuaternion(iu),za.z>=-.001||ws.z<=0)return 1/0;const r=-ws.z/za.z;return ws.addScaledVector(za,r),Math.abs(ws.x)<=n.scale.x/2+i&&Math.abs(ws.y)<=n.scale.y/2+i?r:1/0}function My(n){const e=new n.Vector3,t=new n.Vector3,i=new n.Vector3;let r=null,s=null,o=-1/0,a=-1/0;function c(){r=s=null,o=a=-1/0}function l(u,h,d,f,m){let _=!1,g=!1,p=!1,y=!1;for(const x of f){if(!x.hand)continue;const v=B=>{const H=x.hand.get(B);return H&&h.getJointPose(H,d)?.transform.position},S=v("wrist"),w=v("index-finger-phalanx-proximal"),b=w||v("middle-finger-phalanx-proximal")||S,R=x.handedness==="left",M=(R?s:r)!=null;if(!b){R?y=!0:x.handedness==="right"&&(p=!0);continue}const E=Math.hypot(b.x-m.x,b.z-m.z);if(E<.16||m.y-b.y>(E>.3?.55:.36)+(M?.05:0))continue;if(R){g=!0;continue}if(x.handedness!=="right")continue;const T=w||v("index-finger-phalanx-intermediate"),P=v("index-finger-tip")||v("index-finger-phalanx-distal");if(!P||!T){p=!0;continue}e.subVectors(P,T);const N=e.length();N>(w?.034:.017)&&N<.15&&(e.normalize(),!(S&&i.subVectors(T,S).normalize().dot(e)<-.12)&&(r==null||u-o>110?t.copy(e):t.lerp(e,.48).normalize(),_=!0))}return _?(o=u,r??=u,g?(s??=u,a=u):(!y||u-a>110)&&(s=null),u-r<180?null:{direction:t,boost:g&&s!=null&&u-s>=180}):((!p||u-o>110)&&c(),null)}return{sample:l,reset:c}}function Yp(n){return n.targetRayMode==="tracked-pointer"&&!n.hand&&(n.gamepad||n.gripSpace)&&!n.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function Sy(){const n=new Map;let e=null;function t(){n.clear(),e=null}function i(r,s,o,a,c=null,l=null){const u=[];for(const f of n.keys())a.includes(f)||n.delete(f);for(const f of a){if(!Yp(f))continue;const m=s.getPose(f.targetRaySpace,o)?.transform;if(!m){n.delete(f);continue}const _=f.gripSpace&&s.getPose(f.gripSpace,o)?.transform||m,{position:g,orientation:p}=_;let y=n.get(f);y||(y={p:g,q:p,last:-1/0},n.set(f,y));const x=Math.hypot(g.x-y.p.x,g.y-y.p.y,g.z-y.p.z),v=Math.abs(p.x*y.q.x+p.y*y.q.y+p.z*y.q.z+p.w*y.q.w),S=l&&g.y>l.y-.49&&Math.hypot(g.x-l.x,g.z-l.z)>.12,w=r-y.last<2800||f===e&&S,b=w?x>.008||v<.9998:x>.035||v<.996,R=f.gamepad?.buttons||[],M=f.gamepad?.axes||[],E=f===c||R.some(P=>P.pressed||P.value>.15),T=E||R.some(P=>P.touched)||M.some(P=>Math.abs(P)>.18);if((b||T)&&(y.last=r,y.p=g,y.q=p),w||b||T){const P=R[0]?.pressed||f===c?5:R[5]?.pressed?4:f===e?3:E?2:1;u.push({s:f,ray:m,buttons:R,axes:M,priority:P})}}let h=null;for(const f of u)(!h||f.priority>h.priority||f.priority===h.priority&&f.s===e)&&(h=f);const d=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:d}}return{sample:i,reset:t}}const by=1e3,Ey=.73,wy=.075,Ty=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],Ay=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function Ry(n,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let i;try{i=Ty.map(R=>{const M=e.hand.get(R);return M?n.getJointPose?.(M,t)?.transform.position:null})}catch{return null}if(!i.every(Ay))return null;const[r,s,o,a,c,l]=i,u=o.x-a.x,h=o.y-a.y,d=o.z-a.z,f=s.x-r.x,m=s.y-r.y,_=s.z-r.z,g=Math.hypot(u,h,d),p=Math.hypot(f,m,_);if(g<.025||g>.16||p<.025||p>.19)return null;const y=h*_-d*m,x=d*f-u*_,v=u*m-h*f,S=Math.hypot(y,x,v);if(S<g*p*.45)return null;const w=x/S*(e.handedness==="left"?-1:1),b=(R,M)=>{const E=R.x-M.x,T=R.y-M.y,P=R.z-M.z;return(E*f+T*m+P*_)/p>=p*.37};return{normalY:w,openFingers:b(c,s)&&b(l,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function Cy(){let n=null,e=null,t=0,i=null;const r=()=>{n=null,e=null,i=null,t=0};function s(o,a,c,l,u){let h=null,d=null,f=!1;const m=u.position,_=u.matrix,g=-(_?.[8]??0),p=-(_?.[10]??1),y=Math.hypot(g,p);for(const v of l){const S=Ry(a,v,c);if(!S)continue;f=!0;const{point:w,normalY:b,openFingers:R}=S,M=w.x-m.x,E=w.z-m.z,T=w.y-m.y,P=y<.2||(M*g+E*p)/y>.1,N=R&&b>=Ey&&T>=-.67&&T<=.24&&P&&Math.hypot(M,E)<1.05;v.handedness===i&&!N&&(i=null),!(v.handedness===i||!N)&&(!h||v===n)&&(h=v,d=w)}if(!h)return n=null,e=null,{tracked:f,progress:0,anchor:null,open:!1};(n!==h||!e||o<t||Math.hypot(d.x-e.x,d.y-e.y,d.z-e.z)>wy)&&(n=h,e=d,t=o);const x=Math.max(0,Math.min(1,(o-t)/by));return x===1?(i=h.handedness,n=null,e=null,{tracked:f,progress:x,anchor:d,open:!0}):{tracked:f,progress:x,anchor:d,open:!1}}return{reset:r,sample:s}}function jf(){let n=null,e=0,t=!1;return(i,r,s=!1)=>{(n!==i||r<e)&&(n=i,e=r,t=!1);const o=n==null?0:Math.min(1,(r-e)/1e3),a=n!=null&&!t&&(s||o===1);return a&&(t=!0),{progress:o,fire:a}}}function ru(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function Py(n,e,t,i){const r=d=>{const f=e.hand.get(d);return f&&n.getJointPose(f,t)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),c=r("pinky-finger-metacarpal"),l=r("wrist"),u=r("middle-finger-phalanx-proximal"),h=l&&u?ru(l,u):a&&c?ru(a,c):0;return!!(s&&o&&h>.025&&ru(s,o)/h<(i?.46:.28))}const Ti=n=>it(n.split("|")[0]),Ai=Math.PI*2,Zf=n=>Math.abs(n)>.18?n:0;function Ly(n,e,t,i,r){const[s,o,a]=r.colors,c=new n.Group,l=new n.PerspectiveCamera(60,1,.045,i.far);l.layers.mask=i.layers.mask,c.add(l),r.gloves&&c.add(r.gloves.group),c.renderOrder=1e4;const u=()=>new n.Vector3,h=u(),d=u(),f=u(),m=u(),_=u();let g;const p=new n.Quaternion,y=new n.Vector3(0,1,0),x=new n.Quaternion,v=u().set(1,0,0),S=Cy(),w=jf(),b=jf(),R=new Map,M=Sy();let E=null;const T={head:u(),look:u(),suitRotation:new n.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new n.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:ss,draw:ra};T.openMenu=()=>{g&&ki(g)};let P,N=!1,B=0,H=!0,G=!1,Y=!1,W=!1,ce=!1,Me=!1,X=-1,te=-1/0,_e,Pe,de,q=null,$;const ae=document.createElement("button");ae.type="button",ae.className="pico-enter";const me=Ti("进入全空间|Enter VR");ae.textContent=me,r.entryParent||(ae.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),ae.title=Ti("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),ae.setAttribute("aria-label",me+" · "+ae.title),ae.onpointerdown=Re=>Re.stopPropagation(),ae.onclick=async Re=>{if(Re.stopPropagation(),N||P)return;N=!0,ae.textContent=Ti("连接中…|Connecting…");let De;try{if(De=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),P=De,P.supportedFrameRates?.includes(90)&&P.updateTargetFrameRate?.(90).catch(()=>{}),_e=e.xr.enabled,Pe=e.autoClear,P.addEventListener("end",D,{once:!0}),P.addEventListener("visibilitychange",je),P.addEventListener("selectstart",st),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.resolution??.72),await e.xr.setSession(P),e.xr.setFoveation?.(.65),P!==De)return;de=e.xr.getReferenceSpace(),de.addEventListener?.("reset",je),H=!0,T.roomYaw=T.turn=T.pitch=0,B=0,t.add(c),T.active=!0,ae.style.display="none",r.enter?.()}catch(ze){console.warn("PICO XR",ze),De&&await De.end().catch(()=>{}),ae.style.display="block",ae.textContent=Ti("重试全空间|Retry VR")}finally{N=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(Re=>{Re&&(r.entryParent||document.body).append(ae)}).catch(()=>{});const Le=My(n);function tt(){Le.reset(),R.clear(),T.x=T.y=T.drive=T.steer=T.thrust=0,T.action=T.pressed=T.grip=!1,Y=!0,T.primaryHeld=G=Me=ce=!1,q=null,w(null,0),b(null,0),S.reset()}function je(){M.reset(),E=null,tt(),H=!0,T.menu=!1,T.source="head",r.release?.()}function D(){P.removeEventListener("visibilitychange",je),P.removeEventListener("selectstart",st),de?.removeEventListener?.("reset",je),de=P=null,T.active=!1,je(),c.removeFromParent(),e.xr.enabled=_e,e.autoClear=Pe,ae.textContent=me,ae.style.display="block",r.leave?.()}function st(Re){const De=Re.inputSource;if(!(!T.active||!de||P.visibilityState!=="visible")){if(Yp(De)){E=De;return}De.hand||T.source==="controller"||(q=Re.frame.getPose(De.targetRaySpace,de)?.transform,ce=!0)}}function Ue(Re,De,ze){const K=new n.Mesh(Re,new n.MeshBasicMaterial({color:De,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:n.DoubleSide}));return K.frustumCulled=!1,K.renderOrder=1e4+ze,c.add(K),K}function fe(Re,De,ze,K,Ye){const vt=document.createElement("canvas");vt.width=Re,vt.height=De;const Vi=Ue(new n.PlaneGeometry(ze,K),16777215,Ye),C=new n.CanvasTexture(vt);return C.colorSpace=n.SRGBColorSpace,C.generateMipmaps=!1,C.minFilter=n.LinearFilter,Vi.material.map=C,{m:Vi,c:vt.getContext("2d"),map:C}}function ge(Re,De,ze,K,Ye){Re.add(De),De.position.set(ze,K,Ye)}const nt=new n.Group,Se=new n.Group;c.add(nt,Se),nt.renderOrder=Se.renderOrder=1e4;const qe=Ue(new n.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);qe.rotation.x=Math.PI/2,ge(nt,qe,0,0,0);const Rt=Ue(new n.TorusGeometry(.083,.004,6,48),o,2);ge(nt,Rt,0,0,.024);const Dt=fe(256,256,.145,.145,3);ge(nt,Dt.m,0,0,.027);const L=!!r.atlas,A=L?912:640,V=L?560:0,j=1152+V,re=j*1.08/1152,Z=A*1.08/1152,Be=fe(j,A,re,Z,1);ge(Se,Be.m,0,0,0);const he=fe(192,192,.058,.058,9),Fe=new n.Line(new n.BufferGeometry().setFromPoints([u(),u()]),new n.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Fe.frustumCulled=!1,Fe.renderOrder=10008,c.add(Fe);const Oe=u(),ue=u();T.placeCursor=Re=>{if(he.m.position.copy(Oe).addScaledVector(ue,Re),he.m.scale.setScalar(Math.max(.55,Re*.53)),Fe.visible){const De=Fe.geometry.attributes.position;De.setXYZ(0,...Oe),De.setXYZ(1,...he.m.position),De.needsUpdate=!0}};const ye=fe(192,192,.14,.14,10),We=fe(192,192,.068,.068,8);nt.visible=Se.visible=he.m.visible=ye.m.visible=We.m.visible=!1;function ke(Re,De){const ze=Re.c;ze.translate(De/2,De/2),ze.scale(De/100,De/100),ze.lineJoin=ze.lineCap="round",ze.lineWidth=4,ze.strokeStyle=a,ze.shadowColor=o,ze.shadowBlur=14,ze.stroke(new Path2D(r.icon)),Re.map.needsUpdate=!0}ke(Dt,256),ke(We,192);function be(Re,De){const ze=Math.round(De*60);if(Re.last===ze)return;Re.last=ze;const K=Re.c;K.clearRect(0,0,192,192),K.beginPath(),K.arc(96,96,76,0,Ai),K.strokeStyle=s,K.lineWidth=18,K.stroke(),K.strokeStyle=a,K.lineWidth=5,K.stroke(),K.beginPath(),K.arc(96,96,76,-Math.PI/2,Ai*De-Math.PI/2),K.strokeStyle=o,K.lineWidth=14,K.stroke(),Re===he&&(K.beginPath(),K.arc(96,96,14,0,Ai),K.fillStyle=a,K.fill(),K.strokeStyle=s,K.lineWidth=5,K.stroke()),Re.map.needsUpdate=!0}const rt=L?9:3,se=[...r.actions,...Array(rt-3).fill(["",()=>{}]),["回正|Recenter",()=>{T.roomYaw=T.turn=T.pitch=0,H=!0,ai()}],["收起|Close",ai],["退出全空间|Exit VR",()=>P?.end()]].map(([Re,De],ze)=>({text:Ti(Re),run:De,x:V+36+ze%3*364,y:L?[106,246,520,660][Math.floor(ze/3)]:ze<3?116:372,w:352,h:L?122:136})),ve=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:rt+2,x:626,y:741,w:460,h:106}];let Ne="",oe=!1,ee=!1,Ie=!1;const Ke=V+212,Mt=728,gt=V+176,On=91;function Bn(Re){const De=r.page?.();if(De)for(const[I,[O,k]]of De.actions.entries())se[I].text=O,se[I].run=k;oe=!!De?.chart,ee=De?.slider!=null,We.m.visible=!oe;const ze=String(De?.chart?.image.naturalWidth)+Re+T.source+(De?.object?.id??"")+(De?.range??"")+(De?.title??"")+(De?.hint??"")+se.map(I=>I.text).join();if(Ne===ze)return;Ne=ze;const K=Be.c;K.clearRect(0,0,j,A);function Ye(I,O,k,F,ne,le,Te){K.beginPath(),K.roundRect(I,O,k,F,ne),K.fillStyle=le,K.fill(),K.lineWidth=4,K.strokeStyle=Te,K.stroke()}function vt(I,O,k,F,ne,le){K.fillStyle=ne,K.font="600 "+F+"px system-ui,sans-serif",K.textAlign="center",K.textBaseline="middle",K.fillText(it(I),O,k,le)}if(Ye(6,6,j-12,A-12,r.sides===4?12:58,s,o),De?.choice){vt(De.title,j/2,102,62,a,1310);const I=T.source==="controller";vt(I?"指向选项，按扳机确认":"注视选项一秒，或捏合确认",j/2,171,34,o,1320);for(const[O,k]of ve.entries()){const F=k.x+k.w/2,ne=Re===k.id;if(Ye(k.x,k.y,k.w,k.h,38,ne?"#123f50":"#0b2438",ne?a:"#2e7885"),O===2){vt("退出全空间",F,794,37,ne?a:o,400);continue}const le=361,Te=K.createRadialGradient(F-29,le-34,0,F,le,69);if(Te.addColorStop(0,"#e4fffa"),Te.addColorStop(.34,O?"#7aa5ff":o),Te.addColorStop(1,"#08152e"),K.fillStyle=Te,K.beginPath(),K.arc(F,le,65,0,Ai),K.fill(),K.strokeStyle=O?"#93bdff":o,K.lineWidth=4,K.beginPath(),K.ellipse(F,le,135,38,-.31,0,Ai),K.stroke(),O)K.beginPath(),K.moveTo(F-5,le+13),K.lineTo(F+37,le-33),K.lineTo(F+19,le+28),K.lineTo(F+10,le+8),K.fillStyle=a,K.fill();else for(const Ae of[.2,2.4,4.2])K.beginPath(),K.arc(F+128*Math.cos(Ae)+12*Math.sin(Ae),le-41*Math.cos(Ae)+36*Math.sin(Ae),10,0,Ai),K.fillStyle=a,K.fill();vt(se[O].text,F,504,59,a,606),vt(De.choice[O],F,595,36,o,608)}Be.map.needsUpdate=!0;return}if(vt(De?.title||Ti(r.title),V+576,61,46,a,1e3),L){Ye(28,28,525,A-56,34,"#102d40","#245062");const I=De.object;vt(De.article?"目标档案":"当前位置",290,87,32,o,438);const O=De.color,k=K.createRadialGradient(256,173,7,293,224,109);k.addColorStop(0,"#ffffff"),k.addColorStop(.33,O),k.addColorStop(1,"#061522"),K.fillStyle=k,K.beginPath(),K.arc(290,219,90,0,Ai),K.fill(),K.strokeStyle=o,K.lineWidth=3,K.beginPath(),K.ellipse(290,219,163,47,-.34,0,Ai),K.stroke(),vt(I.name,290,366,55,a,468),vt(I.kind+"   ·   "+De.range,290,429,32,o,466),K.textAlign="left",K.textBaseline="middle",K.fillStyle=a,K.font="34px system-ui,sans-serif";let F="",ne=508;for(const le of it(I.info))K.measureText(F+le).width>446&&(K.fillText(F,70,ne),F="",ne+=49),F+=le;K.fillText(F,70,ne),vt(T.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,o,452)}if(De?.chart){const{image:I,sites:O,point:k}=De.chart;I.naturalWidth&&K.drawImage(I,gt,On,800,400);for(const F of[...O,k])K.beginPath(),K.arc(gt+400+F.lon*800/360,On+200-F.lat*400/180,F===k?15:6,0,Ai),K.fillStyle=o,K.strokeStyle="#ffcc68",K.lineWidth=5,F===k?K.stroke():K.fill()}if(ee){for(const[O,k]of[[0,V+36],[2,V+980]])Ye(k,106,136,122,28,O===Re?o:s,o),vt(se[O].text,k+68,167,55,O===Re?s:a,110);Ye(Ke,146,Mt,9,5,"#244d61","#244d61");const I=De.slider*Mt;K.fillStyle=o,K.fillRect(Ke,146,I,9),K.beginPath(),K.arc(Ke+I,150,Re===1?21:16,0,Ai),K.fill();for(const[O,k]of["0.01×","0.1×","1×","10×","100×"].entries())vt(k,Ke+O*Mt/4,205,27,a,105)}for(const[I,O]of se.entries()){if(ee&&I<3||oe&&I<6||!O.text)continue;Ye(O.x,O.y,O.w,O.h,r.sides===4?8:36,I===Re?o:s,I===Re?a:o);const k=O.text.split(`
`);vt(k[0],O.x+O.w/2,O.y+O.h/2-(k[1]?21:0),41,I===Re?s:a,320),k[1]&&vt(k[1],O.x+O.w/2,O.y+O.h/2+25,28,I===Re?s:o,329)}const Vi={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[T.source];oe||vt(Ti(Vi)+"  ·  "+Ti(T.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),V+543,A/2,33,o,300),oe||vt(Ti("移出 1 秒收起|Aim away 1 s to hide"),V+901,A/2,29,o,358);const C=it(De?.hint)||Ti(T.source==="controller"&&r.controllerHint||r.hint);if(De?.article)vt("选择「飞往目标」启航   ·   从星图选择其他目的地",V+576,A-72,31,o,1030);else if(C.length<=34)vt(C,V+576,A-72,31,a,1050);else{const I=Math.ceil(C.length/2);vt(C.slice(0,I),V+576,A-92,29,a,1050),vt(C.slice(I),V+576,A-52,29,a,1050)}Be.map.needsUpdate=!0}const is=new n.Quaternion,Kn=u(),lr=u();function ia(Re,De){if(is.copy(Re.quaternion).invert(),Kn.copy(De.position).sub(Re.position).applyQuaternion(is),lr.set(0,0,-1).applyQuaternion(De.orientation).applyQuaternion(is),lr.z>=-.001||Kn.z<=0)return-2;if(f.copy(Kn).addScaledVector(lr,-Kn.z/lr.z),Re===nt)return f.lengthSq()<.0225?6:-2;const ze=(f.x/re+.5)*j,K=(.5-f.y/Z)*A;return ze<0||K<0||ze>j||K>A?-2:r.choosing?.()?ve.find(Ye=>ze>=Ye.x&&ze<=Ye.x+Ye.w&&K>=Ye.y&&K<=Ye.y+Ye.h)?.id??-1:ee&&(Ie||K>=106&&K<=228)?(T.fraction=Math.max(0,Math.min(1,(ze-Ke)/Mt)),Ie||ze>=Ke-32&&ze<=Ke+Mt+32?1:ze>=V+36&&ze<=V+172?0:ze>=V+980&&ze<=V+1116?2:-1):oe&&K<512?(T.mapX=(ze-gt)/800,T.mapY=(K-On)/400,T.mapX>=0&&T.mapX<=1&&T.mapY>=0&&T.mapY<=1?0:-1):se.findIndex(Ye=>Ye.text&&ze>=Ye.x&&ze<=Ye.x+Ye.w&&K>=Ye.y&&K<=Ye.y+Ye.h)}function rs(Re,De,ze,K,Ye){Re.quaternion.copy(De.orientation),Re.position.set(ze,K,Ye).applyQuaternion(Re.quaternion).add(h)}function ai(){T.menu=!1,Ie=!1,Y=!0,w(null,0),b(null,0),X=-1}function ki(Re){ai(),T.menu=!0,r.menuOpen?.(),rs(Se,Re,0,0,-1.25),r.release?.()}function ss(Re,De=e.xr.getFrame()){if(!T.active||!De||!de)return!1;const ze=De.getViewerPose(de)?.transform;if(!ze||P.visibilityState!=="visible")return je(),!1;h.copy(ze.position),T.roomLook.set(0,0,-1).applyQuaternion(ze.orientation),g=ze,T.dt=B?Math.min(.05,Math.max(0,(Re-B)/1e3)):0,(Re-B>550||B>Re)&&(tt(),r.release?.()),B=Re,H&&(m.copy(h),rs(nt,ze,.87,-.56,-1.26),nt.quaternion.setFromUnitVectors(d.set(0,0,1),f.subVectors(h,nt.position).normalize()),H=!1);const K=Array.from(P.inputSources),{pointer:Ye,active:vt,changed:Vi}=M.sample(Re,De,de,K,E,h);r.gloves?.draw(De,de,K,Ye?vt:null,h);const C=!!Ye&&E===Ye.s;E=null,Vi&&(tt(),Y=!Ye,r.release?.());let I={},O,k=!1,F=!1,ne=!1,le=!1,Te=!1,Ae=!1,Ze=!1,$e=0,Ve=0,ft=0,St=0;const It=r.choosing?.();It&&!T.menu&&(ki(ze),Bn(-1));const Et=T.menu?Se:nt;if(Ye){le=!!Ye.buttons[0]?.pressed||C,Te=!!Ye.buttons[5]?.pressed;for(const{s:gn,buttons:Tr,axes:Zs}of vt)if(Ze||=!!Tr[3]?.pressed,ne||=!!Tr[4]?.pressed,Ae||=!!Tr[1]?.pressed,Zs.length>=2){const Ih=Zf(Zs[Zs.length-2]),Nh=-Zf(Zs[Zs.length-1]);gn.handedness==="right"?(ft=Ih,St=Nh):($e=Ih,Ve=Nh)}}else for(const gn of K)if(gn.hand){const Tr=Py(De,gn,de,R.get(gn));R.set(gn,Tr),gn.handedness==="left"?F||=Tr:k||=Tr}else gn.targetRayMode==="gaze"&&(O=De.getPose(gn.targetRaySpace,de)?.transform);const wt=!Ye&&!T.menu&&!k&&!F&&!q&&!r.guided?.();wt||Le.reset();const He=wt&&Le.sample(Re,De,de,K,h),Ot=He&&r.practising?.();F||k||Ot?S.reset():Ye||(I=S.sample(Re,De,de,K,ze));const mt=F||k||Te||le||ce,wn=mt&&!G,cr=(F||Te)&&!T.primaryHeld;T.primaryHeld=F||Te,G=mt,!mt&&!Ae&&!$e&&!Ve&&(Y=!1);const fn=ne&&!Me;Me=ne;const li=Ye?.ray||q||O||ze;T.source=Ye?"controller":q?"select":O?"gaze":"head",mt||(Ie=!1);const _t=(Ye||Ot)&&!T.menu?-2:ia(Et,li),mn=_t!==-2,Tn=(wn||ce)&&(!Y||Vi&&!!Ye);q=null,ce=!1;const sn=w(!Ye&&_t>=0?T.source+_t:null,Re,Tn);It&&(fn||I.open)?ki(ze):fn&&!It?T.menu?ai():ki(ze):T.menu?!It&&b(mn?null:"away",Re).fire?ai():Ie&&_t===1?se[1].run():_t>=0&&(Ye?Tn:sn.fire)&&(Ie=ee&&_t===1&&mt,r.feedback?.(),te=Re,se[_t].run(),_t<rt&&r.dismiss?.()&&ai(),Y=!0):I.open?ki(ze):sn.fire&&ki(li);const on=Et===(T.menu?Se:nt)&&mn;if(X=on?_t:-1,nt.visible=!T.menu&&!Ye,Se.visible=T.menu,Rt.scale.setScalar(1+.05*Math.sin(Re*.003)),Dt.m.position.z=.031+.006*Math.sin(Re*.003),We.m.visible=T.menu,T.menu&&(Bn(X),rs(We.m,ze,0,0,-1.16),We.m.rotateZ(.14*Math.sin(Re*.004)),We.m.scale.setScalar(1+.1*Math.sin(Re*.005)+(Re-te<230?.2:0))),T.trackingLabel=!T.menu&&!mn&&!I.anchor&&!fn,Fe.visible=!!Ye,Oe.copy(li.position),ue.set(0,0,-1).applyQuaternion(li.orientation),he.m.visible=on||T.menu||!!Ye,he.m.visible){const gn=on?f.applyQuaternion(Et.quaternion).add(Et.position).distanceTo(li.position):T.menu?1.24:3;T.placeCursor(gn),he.m.quaternion.copy(ze.orientation),be(he,on?sn.progress:0)}ye.m.visible=!T.menu&&!!I.anchor,ye.m.visible&&(ye.m.position.copy(I.anchor),ye.m.position.y+=.055,ye.m.quaternion.copy(ze.orientation),be(ye,I.progress));const kn=!T.menu&&!Y&&!mn&&!I.anchor&&!fn;T.quick=kn&&Ze&&!W,W=Ze;const Ei=gn=>Math.sign(gn)*Math.pow(Math.max(0,(Math.abs(gn)-.18)/.82),1.45);if(kn&&Ye){const gn=Math.min(T.dt,.03333333333333333);T.turn-=Ei(ft)*gn*.79,T.pitch=n.MathUtils.clamp(T.pitch+Ei(St)*gn*.62,-1.48,1.48)}i.getWorldDirection(_);const cm=Math.atan2(-_.x,-_.z)+T.turn;p.setFromAxisAngle(y,cm).multiply(x.setFromAxisAngle(v,T.pitch)),T.suitRotation.copy(p),p.multiply(x.setFromAxisAngle(y,-T.roomYaw)),c.quaternion.copy(p),c.position.copy(i.position).sub(f.copy(m).applyQuaternion(p)),T.orientation.copy(ze.orientation).premultiply(p),T.head.copy(h).applyQuaternion(p).add(c.position),T.look.set(0,0,-1).applyQuaternion(T.orientation),T.rayOrigin.copy(Oe).applyQuaternion(p).add(c.position),T.rayDirection.copy(ue).applyQuaternion(p),d.copy(ue),T.aim=Math.atan2(d.x,-d.z)-T.turn,T.aim=Math.atan2(Math.sin(T.aim),Math.cos(T.aim)),T.elevation=d.y,T.action=kn&&(F||Te||T.source==="select"),T.pressed=!le&&kn&&(cr||T.source==="select"),kn&&He&&T.rayDirection.copy(He.direction).applyQuaternion(p),T.grip=kn&&(Ae||!!He?.boost),T.stickFlight=kn&&!!Ye&&!le,T.steer=kn&&!le?$e:0,T.thrust=kn?le||He?1:Ve:0;const Dh=Math.cos(T.aim),Uh=Math.sin(T.aim);return T.x=T.steer*Dh+T.thrust*Uh,T.y=T.thrust*Dh-T.steer*Uh,T.drive=T.steer||(T.thrust?Math.sign(T.aim)*Math.min(1,Math.max(0,Math.abs(T.aim)-.09)*1.6):0),$=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(T),!0}function ra(){if(!T.active)return;if(c.updateMatrixWorld(!0),e.getRenderTarget()!==$&&e.setRenderTarget($),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,l);return}const Re=e.xr,De=Re.cameraAutoUpdate;Re.updateCamera(l);for(const ze of Re.getCamera().cameras){const{near:K,far:Ye,projectionMatrix:vt}=ze;vt.elements[10]=K/(Ye-K),vt.elements[14]=K*Ye/(Ye-K),ze.projectionMatrixInverse.copy(vt).invert()}Re.cameraAutoUpdate=!1;try{e.render(t,l)}finally{Re.cameraAutoUpdate=De}}return T}const Q=n=>document.getElementById(n);document.documentElement.lang=Oi;document.title=it(document.title);Wl(Q("hud"));Wl(Q("panel"));Wl(Q("startup"));if(!Oi.startsWith("zh")){for(const n of $t){const e=Xt.findIndex(([t])=>t===n.id);n.info=Fh[n.id]||Xt[e][1]}for(const n of Qi)n.info=Fh[n.id]||Xt.find(e=>e[2]===n.id)[1]}const Ce=new G_,dc=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),zi=new Tp({logarithmicDepthBuffer:!0,antialias:!dc,powerPreference:"high-performance",alpha:!1});document.body.prepend(zi.domElement);const Vo=zi.domElement,In=new tp,pt=new Xn(60,1,.036,6e3);pt.rotation.order="YXZ";pt.userData.suit=!0;let qa=Math.min(devicePixelRatio,dc?1:1.6);function pc(){zi.xr.isPresenting||(zi.setPixelRatio(qa),zi.setSize(innerWidth,innerHeight),pt.aspect=innerWidth/innerHeight,pt.fov=pt.aspect<1?82:60,pt.updateProjectionMatrix())}pc();window.addEventListener("resize",pc);const br=new Vt;In.add(br);const Ya=vy(br,pt,dc,In);In.background=br.background;let Ge=null,Gt=null,Ru=-1;const Dy=B_(In);let Gr=!0,kr=null,mc=!1,Ii,Hl=!1,ot=ie.station,fi=0;const Uy={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},gc=n=>Uy[n.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][n.section],Pi=new Set;function Gs(){Pi.clear(),kr=null,mc=!1}window.addEventListener("blur",Gs);document.addEventListener("visibilitychange",Gs);function Wr(n){const e=Q("power");e.value=String(n),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Ce.throttle=10**e.value,Ce.locate(),Q("factor").textContent="×"+Number(Ce.throttle.toPrecision(2))}Q("less").onclick=()=>Wr(Number(Q("power").value)-.5);Q("more").onclick=()=>Wr(Number(Q("power").value)+.5);Q("power").oninput=n=>Wr(n.target.value);Vo.onwheel=n=>Wr(Number(Q("power").value)-Math.sign(n.deltaY)*.18);Vo.onpointerdown=n=>{if(!Q("panel").hidden){Bi();return}kr=[n.clientX,n.clientY],Vo.setPointerCapture(n.pointerId)};Vo.onpointermove=n=>{kr&&(pt.rotation.y-=(n.clientX-kr[0])*.004,pt.rotation.x=we.clamp(pt.rotation.x-(n.clientY-kr[1])*.004,-1.57079,1.57079),kr=[n.clientX,n.clientY])};Vo.onlostpointercapture=()=>kr=null;Q("fly").onpointerdown=n=>{mc=!0,n.currentTarget.setPointerCapture(n.pointerId)};Q("fly").onlostpointercapture=()=>mc=!1;window.onkeydown=n=>{if(n.code==="Escape"){Bi(),yi();return}n.target.id==="orbitRate"||n.repeat||(n.code==="KeyR"&&Q("panel").hidden&&Qp(),n.code==="KeyM"&&(Q("panel").hidden?na():Bi()),n.code==="KeyH"&&(Q("hud").hidden=!Q("hud").hidden),n.code==="KeyF"&&(Hl=!Hl,im()),n.code==="KeyV"&&jp(),n.code==="Space"&&(yi(),n.preventDefault()),n.code==="Home"&&oi(ie.station),Q("panel").hidden&&Pi.add(n.code))};window.onkeyup=n=>Pi.delete(n.code);const bh=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",Eh={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function js(n,e,t,i=!1){const r=document.createElement("button");r.id=n,r.title=it(e),r.setAttribute("aria-label",it(e)),r.innerHTML=bh(Eh[n]),r.onclick=t,r.classList.toggle("active",i),Q("tools").append(r)}function jp(){pt.userData.suit=!pt.userData.suit,Q("suit").classList.toggle("active",pt.userData.suit)}function Zp(){Gr=!Gr,Q("labels").classList.toggle("active",Gr)}js("labels","天体标注",Zp,!0);js("suit","切换第一 / 第三人称 (V)",jp,!0);js("sound","背景音乐与音效",Jp,!0);js("settings","飞行设置",()=>{sr(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const n=document.createElement("select");n.id="languages",n.setAttribute("aria-label","Language");for(const[i,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())n.add(new Option(r,Du[i]));n.value=Oi,n.onchange=()=>{try{localStorage.setItem("picopako.language",n.value)}catch{}const i=new URL(location.href);i.searchParams.set("lang",n.value),location.replace(i)},Q("content").prepend(n);const e=Q("orbitRate");function t(){e.value=Un.fraction,e.style.setProperty("--level",e.value*100+"%"),Q("rateValue").value=(vn.rate?"":it("暂停")+" · ")+Un.label,e.setAttribute("aria-valuetext",Q("rateValue").value),Q("freeze").textContent=it(vn.rate?"暂停运转":"继续运转")}e.oninput=()=>{Un.set(+e.value),t()},Q("freeze").onclick=()=>{Un.pause(),t()},Q("normalRate").onclick=()=>{Un.set(.5),t()},Q("slower").onclick=()=>{Un.nudge(-1),t()},Q("faster").onclick=()=>{Un.nudge(1),t()},t(),Q("body").onclick=()=>{pt.userData.hideBody=!pt.userData.hideBody,Bi()}});js("help","操作指南",zy);js("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Ps("当前浏览器不支持全屏")));Q("atlas").innerHTML=bh(Eh.map)+it("星图导航");Q("atlas").onclick=na;Q("here").onclick=()=>Ge?sr("<small>"+Ge.site.coords+"</small><h2>"+Ge.site.name+"</h2><p>"+Ge.site.info+"</p>"+wh(Wo(ot))):Ah(ot);Q("stop").onclick=yi;Q("close").onclick=Bi;let jn,Vr=!0;function vc(){!Vr||!window.AudioContext||(jn||(jn=A_()),jn.enable(!0))}function Jp(){Vr=!Vr,Vr?vc():jn?.enable(!1),Q("sound").classList.toggle("active",Vr)}window.addEventListener("pointerdown",n=>{n.target.closest("#sound")||vc()},{capture:!0,once:!0});window.addEventListener("keydown",vc,{once:!0});document.addEventListener("visibilitychange",()=>jn?.enable(!document.hidden&&Vr));document.addEventListener("click",n=>{n.target.closest("button")&&jn?.cue("click")});function sr(n){Gs(),Q("panel").hidden=!1,Q("content").innerHTML=n,Wl(Q("content")),Q("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>Ho(e.dataset.stop)}function Bi(){Q("panel").hidden=!0}function Ho(n){if(n==="landing")return Ny();if(n==="rise"&&Ge?.site.id==="ce3"){_i(Xt.findIndex(i=>i[2]==="rise"));return}if(n==="reset"){Bi(),Ge.reset(),pt.rotation.set(0,0,0),pe.roomYaw=pe.turn=pe.pitch=0;return}const[,e,t]=ns[n];oi(ie[e],t?n:!1)}function wh(n){return'<div class="quick">'+n.map(e=>'<button data-stop="'+e+'">'+ns[e][0]+"</button>").join("")+"</div>"}let Ui=hc(14,36);const su=new Image;function Iy(){return su.src||(su.src="./maps/2k_moon.jpg"),{image:su,point:Ui,sites:Qi}}function Kp(){Ui=hc(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function Ny(){sr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+Qi.map((t,i)=>'<button data-pin="'+i+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(Ge?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+Qi.map((t,i)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(Ge?_h(Ge.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=na;const n=document.querySelector(".lunarMap");function e(){n.style.setProperty("--u",50+Ui.lon/3.6+"%"),n.style.setProperty("--v",50-Ui.lat/1.8+"%"),Q("coordinates").textContent=it("选址　"+Ui.coords)}e(),n.onclick=t=>{if(t.target!==n)return;const i=n.getBoundingClientRect();Ui=hc(90-180*(t.clientY-i.top)/i.height,360*(t.clientX-i.left)/i.width-180),e()},Q("randomPoint").onclick=()=>{Kp(),e()},Q("choosePoint").onclick=()=>Eo(Ui),Qi.forEach((t,i)=>{document.querySelector('[data-pin="'+i+'"]').onclick=()=>Eo(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Eo(t)})}function Eo(n){oi(ie.moon,n.custom?n:n.id)}let ti=null,ou=!1;const Wn=new Ut(new zn(460,32,20),new Nt({color:66317,transparent:!0,side:qt,depthWrite:!1}));Wn.renderOrder=92;function Fy(n,e,t){const i=new Vt;In.add(i,Wn);const r=n?L_(i,zi,n,dc):T_(i,e),s=e==="pale"?140:680,o=br.children.filter(m=>m.isLight).map(m=>[m,m.intensity]);function a(m){const _=new Set;return m.traverse(g=>{g.isGroup&&(g.renderOrder=100),g.material&&(g.material.transparent=!0,_.add(g.material))}),_}const c=n&&a(i);if(!n)for(const m of i.children)m.renderOrder=100;let l,u;t&&(l=new Vt,l.add(t.group,t.sky),In.add(l),u=a(l));function h(){t&&(t.dispose(),l.removeFromParent(),t=u=l=null,zi.shadowMap.enabled=!0)}function d(m){if(n){const g=t?1-we.smootherstep(m,.13,.35):0;if(t){const w=we.smoothstep(m,0,.41);l.position.set(0,-44*w,-82*w);for(const b of u)b.opacity=g;g||h()}const p=we.smootherstep(m,.47,.74);i.visible=p>0;const y=1-we.smoothstep(m,.42,1),x=-44*y**2,v=-110*y**2,S=Ce.route;if(S?.landing){const w=S.duration*(m-S.landing.last);if(w>0){const b=Math.hypot(x-i.position.y,v-i.position.z)/w/1e3;Ce.speed=we.lerp(Ce.speed,b,p)}S.landing.last=m,S.landing.altitude=r.altitude-x}i.position.set(0,x,v);for(const[w,b]of o)w.intensity=b*(1-p-g);for(const w of c)w.opacity=p;Wn.material.opacity=g+we.smoothstep(m,.53,.74),Wn.visible=p+g>0,Wn.scale.setScalar(11),Wn.material.depthFunc=Ao,Wn.material.depthWrite=!0;return}const _=we.smoothstep(m,.37,1);i.visible=_>0,i.position.z=-s*(1-_)**2,Wn.material.opacity=we.smoothstep(m,.43,.82),r.update(0),e==="pale"&&(Q("aim").hidden=!0)}function f(m){if(h(),n){Wn.visible=!0,Wn.scale.setScalar(1),Wn.material.depthFunc=yr,Wn.material.depthWrite=!1;for(const _ of c)_.transparent=!1,_.opacity=1;i.traverse(_=>{_.isGroup&&(_.renderOrder=0)})}for(const[_,g]of o)_.intensity=g;return m?r.dispose():In.add(...i.children.slice()),In.remove(i,Wn),ti=null,Q("aim").hidden=!1,r}return d(0),{approach:d,finish:f,site:n}}function Th(n=!1){ti?.finish(!0),!(!Ge&&!Gt)&&(Gt?.dispose(),Gt=null,Ru=-1,Q("aim").hidden=!1,n||Ge?.dispose(),Ge=null,br.visible=!0,In.background=br.background,Xs="")}function na(){let n='<small>STAR ATLAS</small><h2>星图导航</h2><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+wh(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[e,t]of Ol.entries()){n+="<h3>"+t+"</h3>";for(const i of $t.filter(r=>r.section===e))n+='<button class="row" data-id="'+i.id+'"><i class="orb" style="--dot:'+gc(i)+'"></i>'+i.name+"<span>"+ii(i.d)+"</span> ›</button>"}sr(n),Q("guidebook").onclick=$p;for(const e of document.querySelectorAll(".row"))e.onclick=()=>Ah(ie[e.dataset.id])}function Ah(n){sr('<button class="back">‹ 星图导航</button><small>'+n.kind+"</small><h2>"+n.name+"</h2><p>"+n.info+"</p>"+wh(Wo(n))+"<h3>距目标中心</h3>"+ii(n.d)+(Cs(n)?"<h3>参考半径</h3>"+ii(n.r):"")+'<button id="go" class="primary">'+bh(Eh.map)+"飞往"+n.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=na,Q("go").onclick=()=>oi(n),Q("look").onclick=()=>{yi(),Th(),Bi(),Ii=n,pt.lookAt(n.delta),Gr=!0,Q("labels").classList.add("active")}}function zy(){if(!Oi.startsWith("zh")){sr('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看</p><h3>手势</h3><p>翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),Q("home").onclick=()=>oi(ie.station);return}sr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」、按下摇杆或空手左捏可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),Q("home").onclick=()=>oi(ie.station)}let Jf;function Ps(n){Q("message").textContent=it(n),Q("message").hidden=!1,clearTimeout(Jf),Jf=setTimeout(()=>Q("message").hidden=!0,4e3)}let xt=-1,Zn=!1,Ls=0,nn=0,Ur=0,Si=!1,Go=0;const Oa=Math.ceil(Xt.length/5);try{const n=localStorage.getItem("starflight.route8");nn=Number(n)||0,Si=n!=null&&!!Xt[nn]}catch{}(!Number.isInteger(nn)||!Xt[nn])&&(nn=0);function Oy(n){nn=n;try{localStorage.setItem("starflight.route8",String(n))}catch{}}function _i(n){Bi(),xt=n-1,xc()}function $p(){sr("<small>STARFLIGHT   /   "+Xt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(nn+1)+" 站 · "+Qr[nn][0]+"</button>"+Qr.map(([n],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+n+"<span>›</span></button>").join("")),Q("resumeTour").onclick=()=>_i(nn);for(const n of document.querySelectorAll("[data-leg]"))n.onclick=()=>_i(+n.dataset.leg)}function Rh(){Q("tour").textContent=it(Si?"继续漫游 · "+(nn+1):"自动漫游")}function Qp(){if(xt>=0){Ws();return}if(Si){_i(nn);return}ot===ie.station&&!Ce.cabin&&!Ce.route&&Ho("cabin")}Rh();function em(){xt>=0&&(Si=!0,Go=fi+6,Ge&&(Ge.guided=0)),Rh(),xt=-1,Zn=!1,Ls=0,Q("journey").hidden=!0,Q("tour").hidden=!1}function Ws(){Zn=!Zn,Q("pause").textContent=it(Zn?"继续":"暂停")}function xc(){if(xt+1===Xt.length){yi(),Si=!1,nn=0,Go=0,Rh(),Gt?.mode==="horizon"&&(Ph=fi+5);try{localStorage.removeItem("starflight.route8")}catch{}return}Zn&&Ws();const[n,e,t]=Xt[++xt];Oy(xt),Si=!1,Go=0;const i=ie[n];Q("journey").hidden=!1,Q("tour").hidden=!0,Q("stage").textContent=xt+1+" / "+Xt.length+"　"+Qr[xt][0],Q("caption").textContent=Qr[xt][1],Q("skip").textContent=it(xt===Xt.length-1?"完成":"下一站"),Q("pause").textContent=it("暂停"),Ls=0,t==="rise"&&Ge?.site.id==="ce3"&&!Ce.route?(Q("caption").textContent=e,Ge.guided=0,Ge.rise=0,Ge.earthrise(0),Ls=Xt[xt][3],Q("special").replaceChildren(),Xs=""):xt===0&&ot===i&&i.d<.08&&!Ce.route&&!Ce.cabin?(Q("special").replaceChildren(),Xs="",Ii=i,Ls=6,Q("caption").textContent=e):oi(i,t,!0)}Q("tour").onclick=()=>_i(Si?nn:0);Q("legs").onclick=$p;Q("pause").onclick=Ws;Q("leaveTour").onclick=yi;Q("skip").onclick=xc;function yi(){ti?.finish(!0),em(),Ce.route=null,Ce.speed=0,Q("path").hidden=!0}const Ba=n=>Math.atan2(Math.sin(n),Math.cos(n)),au=n=>Math.atan2(-n.x,-n.z),lu=n=>Math.atan2(n.y,Math.hypot(n.x,n.z));function By(n){const e=n.end.clone().normalize().negate(),t=n.dock||!n.target.d?e:n.target.delta,i=pe.active?pe.roomYaw:0,r=pe.active?Ba(au(pe.roomLook)-i):0,s=pe.active?lu(pe.roomLook):0,o=pt.rotation.y+(pe.active?pe.turn:0),a=pe.active?pe.pitch:pt.rotation.x,c=au(t),l=lu(t),u=au(e),h=lu(e),d=Ba(u-o-r),f=h-s-a,m=Ba(c-o-r-d*.5);n.turn={yaw:o,pitch:a,room:i,recenter:r,tilt:s,dy:d,dp:f,start:c,lift:l,bend:m,sweep:Ba(u-c),rise:h-l},n.dock||(n.sight=t.clone().normalize()),n.duration=Math.max(n.duration,3.3+Math.abs(d)*1.37),pe.active&&(pt.rotation.y=o,pe.turn=0)}function ky(n){const e=n.turn,t=we.smootherstep(n.p,0,.46),i=e.start+e.sweep*t,r=e.lift+e.rise*t;n.sight?.set(-Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r));const s=.38*t*(1-t),o=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let a=e.pitch+(e.dp+(n.target===ie.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(n.landing){const c=we.smoothstep(n.p,.34,.64),l=we.smoothstep(n.p,.64,1);a+=c*we.lerp(-.26,n.landing.pitch,l)}pt.rotation.set(pe.active?0:a,o,0),pe.active&&(pe.roomYaw=e.room+e.recenter*t,pe.pitch=a)}function oi(n,e=!1,t=!1){t||em(),n===ie.voyager&&Lp();const i=e?.custom?e:Qi.find(u=>u.id===(e==="rise"?"ce3":e)),r=i&&Ge;Th(!!r),Bi(),Gs(),Ii=n,jn?.cue("launch");const s=Ce.cabin&&e!=="cabin",o=e==="cabin"&&(n.d>=.15||Ce.stationLocal.z<.00902&&!Ce.cabin),a=s||o?[n,e,t]:null;a&&(n=ie.station,e=s?"undock":!1),Ce.goto(n,e);const c=Ce.route;c.next=a,c.guided=t,Ce.speed=0,By(c);const l=a?null:i;(l||e==="pale"||n===ie.horizon)&&(ti=Fy(l,e==="pale"?"pale":"horizon",r),c.duration=Math.max(l?8.4:5.8,c.duration),l&&(c.landing={pitch:e==="rise"?.08:l.custom?-.31:l.china?-.063:.045,start:r?.9:Math.min(.99,n.r/n.d),last:0,transfer:r?_h(r.location,l).km:0})),Ya.prepare(n,e,Ce.route),l&&(n.obj.userData.focus=[.5+l.lon/360,.5+l.lat/180]),Q("path").hidden=t,Q("target").textContent=it("飞往 "+(l?.name||n.name)),Q("special").replaceChildren(),Xs=""}function Cu(n){if(n.id==="tri"){const e=n.obj.userData;e.start=e.start==null?fi:null,Ps(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(n.id==="voyager"){if(pe.active){oi(n,!0);return}sr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),Q("zoom").onclick=()=>oi(n,!0),Q("ping").onclick=()=>nm(Q("answer"))}}let tm="";function nm(n){const e=i=>{tm=i,n?n.textContent=it(i):Ps(i)};e("上行信号已发送 · 等待模拟回波…");const t=ii(ie.voyager.d);jn?.cue("ping"),setTimeout(()=>e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),1450)}let Pu="",Xs="";function im(){const n=ot,e=Ge?.site;if(Ce.route?.landing&&Ce.route.p>=.65?(Q("region").textContent=it(ie.moon.name),Q("place").textContent=it(ti.site.name),Q("meta").textContent=it("高度 "+Ce.route.landing.altitude.toFixed(1)+" m")):e?(Q("region").textContent=it(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),Q("place").textContent=it(e.name),Q("meta").textContent=it(e.coords+" · 高度 "+Ge.altitude.toFixed(1)+" m"+(Hl?" · "+Pu:""))):(Q("region").textContent=it(Ol[n.section]+"  /  "+n.kind),Q("place").textContent=it(Ce.cabin?"天和核心舱":n.name),Q("meta").textContent=it((n.id==="station"?"轨道高度 "+ii(ie.earth.d-ie.earth.r):Cs(n)?"距表面 "+ii(Math.max(0,n.d-n.r)):"距中心 "+ii(n.d))+(Hl?" · "+Pu:""))),!Ce.route){const i=xt<0&&!Ce.speed?e?.id||(Ce.cabin?"home":n.id):"";if(Xs!==i){if(Xs=i,Q("special").replaceChildren(),i)for(const r of Wo(n)){const s=document.createElement("button");s.textContent=it(e&&r==="landing"?"月面路标":ns[r][0]),s.onclick=()=>Ho(r),Q("special").append(s)}if(i==="voyager"||i==="tri"){const r=document.createElement("button");if(r.textContent=it(i==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>Cu(n),Q("special").append(r),i==="tri"){const s=document.createElement("button");s.textContent=it("从轨道看"),s.onclick=()=>Ho("outside"),Q("special").append(s)}}}}}let Zt="main",Ch=0,Lu=!1,Li=null,cu=0,Ir=0;const Ri=n=>()=>{Zt=n},Kf=n=>()=>{Ch=$t.indexOf(n),Zt="info"},jt=n=>()=>{Lu=!0,n()},an=n=>n==="landing"?["月面着陆",Ri("landing")]:[ns[n][0],jt(()=>Ho(n))],Wo=n=>({station:[Ce.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:Ge?["landing","reset","orbit",...Ge.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[n.id]||[];let wo=!1,tn=-1,Zi=0,Ph=0;function $f(n){wo=!1,n?xt<0?_i(0):Zn&&Ws():(yi(),Go=0,tn=0,Zi=0)}const rm=.24;function Vy(n){if(tn<0||tn>=2||pe.menu)return;Zi=pe.thrust>0&&(pe.source!=="controller"||!pe.stickFlight)&&(!tn||pe.grip)?Zi+n:Math.max(0,Zi-n),Zi>=rm&&(tn++,Zi=0,jn?.cue("arrive"))}const Lh="这里可以循环飞行。要离开，请从星图选择目的地。";function sm(){if(tn<0)return Gt?.mode==="horizon"&&fi<Ph?{title:ot.name,hint:Lh}:null;const e=pe.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["右手向前伸，掌心朝下，食指指向前方。放下手悬停。","右手继续指向前方，同时抬起左手加速。","放下右手，摊开手掌朝上保持一秒，打开控制面板。"];return{title:"飞行教学  "+(tn+1)+" / 3",hint:e[tn],progress:tn<2?Zi/rm:null}}function Hy(){const n=$t[Ch],e=f=>Array.from({length:9},(m,_)=>f[_]||["",()=>{}]),t=["主菜单",Ri("main")],i=["星图导航",Ri("groups")],r=["操作帮助",Ri("help")],s=["飞行设置",Ri("settings")],o=Ge?an("orbit"):["本站介绍",Kf(ot)],a=ot.id==="tri"?[["展开 / 收回",jt(()=>Cu(ot))],an("outside")]:ot.id==="voyager"?[["近看唱片",jt(()=>Cu(ot))],["模拟通信",()=>nm()],an("pale")]:Wo(ot).map(an),c=pe.source==="controller",l=c?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看":"翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取",u=(f,m,_,g=!1)=>{const p=g?n:Ge?.site||ot;return{title:f,hint:m,actions:e(_),article:g,object:p,color:gc(p.coords?ie.moon:p),range:p.coords||ii(p.d)}};if(wo)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",jt(()=>$f(!0))],["自由活动",jt(()=>$f(!1))]])};if(Zt==="practice"||Zt==="graduated"){const f=Zt==="graduated",m=()=>{tn=-1,Zi=0};return u(f?"教学完成":"飞行教学",f?"从星图选择目的地，点「飞往目标」即可出发。":sm().hint,[[f?"开始探索":"继续练习",jt(()=>{f&&m()})],f?["星图导航",()=>{m(),Zt="groups"}]:["跳过教学",jt(m)],["重新练习",jt(()=>{tn=0,Zi=0})]])}const h=["自动漫游",()=>{Ur=Math.floor(nn/5),Zt="journey"}],d=Si?["继续漫游 · "+(nn+1),jt(()=>_i(nn))]:h;if(Zt==="journey"){const f=Ur*5,_=Qr.slice(f,f+5).map(([g],p)=>[f+p+1+" · "+g,jt(()=>_i(f+p))]);for(;_.length<5;)_.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(Ur+1)+" / "+Oa,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[Si||nn?"继续第 "+(nn+1)+" 站":"从天宫出发",jt(()=>_i(nn))],..._,["上一页",()=>Ur=(Ur+Oa-1)%Oa],t,["下一页",()=>Ur=(Ur+1)%Oa]])}if(Zt==="chart"){const f=Iy();return{...u("自由选址  /  "+Ui.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Ui=hc(90-pe.mapY*180,pe.mapX*360-180)}],null,null,null,null,null,["在此着陆",jt(()=>Eo(Ui))],["随机选址",Kp],["月面路标",Ri("landing")]]),chart:f}}if(Zt==="landing")return u(Ge?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...Qi.map(f=>[f.name+(Ge?`
`+_h(Ge.location,f).text:""),jt(()=>Eo(f))]),["自由选址",Ri("chart")]]);if(Zt==="groups")return u("星图导航   /   "+$t.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...Ol.map((f,m)=>[f,()=>{cu=m,Ir=0,Zt="catalog"}]),an("system"),an("galaxy"),an("core"),t]);if(Zt==="catalog"){const f=$t.filter(m=>m.section===cu);return u(Ol[cu]+"  /  "+(1+Ir/6)+" · "+Math.ceil(f.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(f.slice(Ir,Ir+6).map(m=>[m.name,Kf(m)])).slice(0,6),i,f.length>6?[Ir?"上一页":"下一页",()=>{Ir=Ir?0:6}]:r,t])}return Zt==="info"?u(n.name+"  /  "+n.kind+"  ·  "+ii(n.d),n.info,[["飞往目标",jt(()=>oi(n))],i,t,...n===ot?a:Wo(n).map(an)],!0):Zt==="settings"?{...u("自转与公转   "+(vn.rate?"":"暂停 · ")+Un.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Un.nudge(-1)],["滑杆",()=>Un.set(pe.fraction)],["+",()=>Un.nudge(1)],[vn.rate?"暂停运转":"继续运转",()=>Un.pause()],["恢复 1×",()=>Un.set(.5)],t,["推力 ÷ 10",()=>Wr(Number(Q("power").value)-1)],["背包 ×"+Number(Ce.throttle.toPrecision(2))+`
重置为 1×`,()=>Wr(0)],["推力 × 10",()=>Wr(Number(Q("power").value)+1)]]),slider:Un.fraction}:Zt==="help"?u("操作帮助  /  "+(c?"手柄":"手势"),l+"。从星图选地点看介绍，抵达后再开面板进入近景。",[i,h,s,[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody],[Gr?"关闭标注":"开启标注",Zp],t,[Vr?"关闭声音":"开启声音",Jp],an("rings"),an("lab")]):Gt?.mode==="horizon"?u(ot.name,Lh,[i,h,s,o,r,xt>=0?[Zn?"继续":"暂停",jt(Ws)]:[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody]]):Zt==="leave"&&xt>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Ri("main")],null,null,null,null,null,["自由飞行",jt(yi)]]):xt>=0?u("自动漫游  "+(xt+1)+" / "+Xt.length,Xt[xt][1],[[Zn?"继续":"暂停",jt(Ws)],[xt===Xt.length-1?"完成":"下一站",jt(xc)],["自由飞行",c?jt(yi):Ri("leave")],["行程目录",h[1]],["重游本站",jt(()=>_i(xt))],s,i,o,r]):Ge?u("月面漫游  /  "+Ge.site.kind+" · "+(Ge.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+l,[i,["月面路标",Ri("landing")],an("orbit"),an("reset"),r,s,d,h,Ge.site.id==="ce3"?an("rise"):an("system")]):u("星图导航  /  "+(Ce.cabin?"天和核心舱":ot.name),ot.id==="voyager"&&tm||l,[i,o,r,a[0]||an("system"),a[1]||an("galaxy"),ot.id==="milky"?an("arm"):ot.id==="moon"?an("earthMoon"):an("landing"),Ce.route?["停止航行",jt(yi)]:d,s,[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody]])}const ja=_y(),pe=Ly(d_,zi,In,pt,{entryParent:document.querySelector("header"),practising:()=>tn===0||tn===1,title:"星海漫游",atlas:!0,gloves:ja,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",na],["速度",()=>{}],["互动",()=>{}]],choosing:()=>wo,guided:()=>xt>=0&&Gt?.mode!=="horizon",page:Hy,feedback:()=>jn?.cue("click"),menuOpen:()=>{Zt=tn===2?"graduated":tn>=0?"practice":"main",tn===2&&(tn=-1)},dismiss:()=>{const n=Lu;return Lu=!1,n},enter:()=>{vc(),Bi(),Gs(),wo=!0,Zt="main",Q("hud").hidden=!0},leave:()=>{wo=!1,tn=-1,Q("hud").hidden=!1,pc()},release:Gs,resolution:.81}),om=[];for(let n=-12;n<=12;n++){const e=document.createElement("i");n%3===0&&(e.className="major"),Q("ticks").append(e),om.push(e)}for(const n of $t){const e=document.createElement("button");e.style.setProperty("--dot",gc(n)),e.innerHTML="<i></i>"+it(n.name)+"<small></small>",e.onclick=()=>Ah(n),e.hidden=!0,n.tag=e,Q("markers").append(e)}function Gy(n){const e=ln(512,104,i=>{i.fillStyle="#05121ecc",i.beginPath(),i.roundRect(0,0,512,104,32),i.fill(),i.fillStyle=gc(n),i.beginPath(),i.arc(47,52,12,0,Math.PI*2),i.fill(),i.fillStyle="white",i.font="600 57px system-ui",i.textBaseline="middle",i.fillText(it(n.name),84,52,411)}),t=new Ut(new pn(1,1),new Nt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,In.add(t),n.sprite=t}const co=J(),Gn=J(),Nr=[],Qf=new Dn;function ed(){const n=Li;Nr.length=0,Li=null;let e=1/0,t=1/0;for(const r of $t)r.wasShown=r.show,r.show=!1;const i=pe.active&&pe.source==="controller";if(!Gt&&!Ge&&i&&pe.trackingLabel&&!Ce.cabin){for(const r of $t){if(!r.obj?.visible||r.id==="milky"&&ie.sun.d<zt*18e3)continue;Gn.subVectors(r.obj.position,pe.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),o=Gn.dot(pe.rayDirection),a=Gn.lengthSq()-o*o;if(o<=0||a>s*s)continue;const c=o-Math.sqrt(s*s-a),l=c*r.d/r.obj.position.length();c>0&&l<t&&(Li=r,e=c,t=l)}Li&&(e=Math.min(3,e))}if(xt<0&&!Gt&&!Ge&&!i&&Gr&&!Ce.cabin&&!Ce.speed&&!Ce.route&&ie.voyager.d>.0025){const r=ie.sun.d>zt*14e3,s=r?[Ii,ot,ie.hole,...$t]:[Ii,ot,ie.moon,ie.sun,ie.earth,...$t];Qf.copy(pt.quaternion).invert();for(const o of s)if(!(!o||o.show||!o.d||Nr.length>=3)&&!(r&&o.id==="sun")&&!(o===ot&&o.d/o.r<1.45)&&!(ot===ie.station&&o!==ot&&o.r/o.d<.04)&&!((ot.id==="tri"||ot.id==="voyager")&&o!==ot)&&!(o===ot&&ot.id==="tri")&&!(Math.abs(ie.sun.delta.y)>14e5&&ie.sun.d<8e7&&o!==ie.sun)&&!(o!==ot&&o!==Ii&&(r&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>zt*1e3&&ot.section<4&&!r||o.section===3&&o.id!=="voyager"&&ie.sun.d<Xa*60||o.section===2&&o.kind==="卫星"&&o.d>Xa*.3||o.d>Xa*6&&o.r/o.d<1e-6&&ot.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(Gn.copy(o.delta).normalize(),!$t.some(a=>a!==o&&Cs(a)&&a.obj?.visible&&a.d<o.d&&a.delta.dot(Gn)>a.d*Math.sqrt(Math.max(0,1-(a.angularRadius??a.r/a.d)**2)))))if(pe.active){if(o!==Ii&&o!==ot&&Gn.dot(pe.look)<.98||(o===ot&&(Gn.y+=.37),Gn.normalize(),pe.menu||Gn.dot(pe.look)<(o.wasShown?.28:.37))||Nr.some(l=>l.dot(Gn)>(o.wasShown?.976:.97)))continue;o.sprite||Gy(o);const a=o.sprite;a.position.copy(Gn).multiplyScalar(3).add(pe.head),a.lookAt(pe.head);const c=yy(a,pe.rayOrigin,pe.rayDirection,o===n?.009:0);pe.trackingLabel&&c<e&&(Li=o,e=c),o.show=!0,Nr.push(Gn.clone())}else{if(co.copy(Gn).applyQuaternion(Qf),co.z>=0)continue;co.applyMatrix4(pt.projectionMatrix);let a=innerWidth*(.5+co.x*.5)+21,c=innerHeight*(.5-co.y*.5)-48;(o===ot||o.d<o.r*5)&&(a+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const l=innerWidth<690?113:184;if(a<26||c<88||a>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(a=Math.min(a,innerWidth-l),Nr.some(d=>Math.abs(d.x-a)<202&&Math.abs(d.y-c)<55))||Nr.length>=(innerWidth<690?3:6))continue;Nr.push({x:a,y:c}),o.show=!0,o.tag.style.transform="translate("+a.toFixed(1)+"px,"+c.toFixed(1)+"px)";const u=o.tag.lastChild,h=it(ii(o.d));u.textContent!==h&&(u.textContent=h)}}Li&&pe.placeCursor(e);for(const r of $t)r.sprite&&(r.sprite.visible=pe.active&&r.show,r.sprite.material.color.setHex(r===Li?8781789:16777215)),pe.active||(r.tag.hidden=!r.show)}let td=0,nd=0,id=0,uu=0,ka=0,hu=0;const Rn=J(),Wy=J(1,0,0);function am(){const n=Ce.speed;Q("speed").textContent=it(zp(Zn?0:n));const e=Ii||ot,{angle:t,behind:i,aligned:r}=Op(Ce.route?.sight||e.delta,pt.quaternion),s=Q("pointer");s.hidden=!!ti||!!Gt||!!Ge||r||!Gr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=it(e.name+(i?" · 身后":""))),Q("state").textContent=it(Ge?.descent?"着陆中":Zn?"暂停":!Ce.route&&!n&&ot.id==="voyager"?"跟飞":Bp(Ce));const o=(-pt.rotation.y*180/Math.PI%360+360)%360;Q("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",om.forEach((a,c)=>a.style.left=50+(c-12-o%15/5)*5+"%"),Ce.route&&(document.querySelector("progress").value=Ce.route.p),im()}function lm(n,e){if(pe.active&&!pe.begin(n,e))return;const t=Math.min(.05,Math.max(0,(n-td)/1e3));if(td=n,fi+=t,ka++,n-uu>=1200){const l=ka*1e3/(n-uu);Pu=Math.round(l)+" FPS",!pe.active&&l<49&&ka>10&&qa>.8&&!document.hidden?++hu>=2&&(qa=Math.max(.8,qa*.85),pc(),hu=0):hu=0,uu=n,ka=0}if(pe.active)pe.stickFlight?Rn.set(pe.steer,0,-pe.thrust).applyQuaternion(pe.suitRotation):Rn.copy(pe.rayDirection).multiplyScalar(pe.thrust),ed(),xt>=0&&Gt?.mode!=="horizon"&&pe.source!=="controller"&&Rn.setScalar(0),Vy(t),tn>=0?(pe.pressed&&pe.openMenu(),tn===2||pe.menu?Rn.setScalar(0):Rn.multiplyScalar(.16)):pe.quick||pe.pressed&&pe.source!=="controller"&&Si&&!Li?(Qp(),Rn.setScalar(0)):pe.pressed&&(Li||pe.source==="controller")&&(Ch=$t.indexOf(Li||ot),Rn.setScalar(0),pe.openMenu(),Zt=Ge?"main":"info");else{const l=u=>Number(Pi.has("Key"+u));Rn.set(l("D")-l("A"),0,l("S")-l("W")-Number(mc)).applyQuaternion(pt.quaternion),Rn.y+=l("E")-l("Q")}ou&&(Rn.lengthSq()?Rn.setScalar(0):ou=!1);const i=Gt?.mode==="horizon";Rn.lengthSq()&&!i&&((Ce.route||xt>=0)&&yi(),Gt&&Th());const r=!pe.menu&&!Zn&&Q("panel").hidden&&(pe.active||!document.hidden),s=pe.active?pe.menu&&Zt==="settings":!Q("panel").hidden&&!!Q("orbitRate");if(!Ge&&!Gt&&(r||s&&!Zn&&!Ce.route)&&Ce.tick(t),r&&xt>=0&&!Ce.route&&(Ls-=t)<=0&&xc(),Ce.route&&r){const l=Ce.route,u=l.detail,h=Ce.cruise(t);if(l.landing?.transfer&&(Ce.speed=l.landing.transfer*6*l.p*(1-l.p)/l.duration),ky(l),ti?.approach(l.p),h&&l.next){oi(...l.next),pe.active&&pe.draw();return}if(h){jn?.cue("arrive"),ot=h,Ii=h,xt>=0&&(Q("caption").textContent=Xt[xt][1],Ls=Xt[xt][3],h===ie.tri&&(h.obj.userData.start=fi)),Q("path").hidden=!0,(u==="pale"||h===ie.horizon)&&(Gt=ti.finish(!1),Q("aim").hidden=!0,br.visible=!1,In.background=new Qe(66317));const d=u?.custom?u:Qi.find(f=>f.id===(u==="rise"?"ce3":u));d&&(Ge=ti.finish(!1),br.visible=!1,In.background=new Qe(66054),u==="rise"&&(Ge.descent=0,Ge.eye.set(2.86,1.64,8.65),Ge.rise=0,Ge.earthrise(0)),!pe.active&&xt<0&&Ps(d.custom?"自由着陆 · 选择月面路标前往历史任务现场":d.kind+" · "+d.year+" 年任务现场"))}}else if(Ge){const l=Ge.descent;r&&xt>=0&&Ge.rise==null&&(Ge.guided=(Ge.guided||0)+t),r&&Ge.rise!=null&&Ge.earthrise(Ge.rise+=t),r&&Ge.update(t,Rn,Ce.throttle*(pe.grip||Pi.has("ShiftLeft")||Pi.has("ShiftRight")?4:1)),l&&!Ge.descent&&Ge.altitude<1.7&&jn?.cue("touchdown"),Ce.speed=Ge.speed}else if(i){const l=pe.grip||Pi.has("ShiftLeft")||Pi.has("ShiftRight");Ce.speed=r?Gt.fly(Rn,t,Ce.throttle*(l?4:1)):0}else r&&Ce.move(Rn,t,pe.grip||Pi.has("ShiftLeft")||Pi.has("ShiftRight"))==="board"&&(ou=!0,oi(ie.station,"cabin"));if(Gt){const l=Gt.update(r?t:0);if(Gt.mode==="horizon"&&l!==Ru){Ru=l;const u=l<0?Xt.at(-1)[1]:rd(Xt.length+l,w_[l]);xt>=0?Q("caption").textContent=u:l<0&&!Gt.helpShown?(Gt.helpShown=!0,Ph=fi+5,pe.active||Ps(Lh)):l>=0&&!pe.active&&Ps(u)}}!Ge&&!Gt&&!Ce.route&&Ce.speed>0&&ot.d>ot.r*5&&ot!==Ce.nearest&&(ot=Ce.nearest);const o=Number(r&&Ce.speed>0),a=!r||Ce.route?.dock?0:Ce.route?Math.sin(Ce.route.p*Math.PI)**2*(ti?1-we.smoothstep(Ce.route.p,.32,.67):1):o*(.26+.74*Math.min(1,Math.log1p(Ce.speed/Oo)*.25));if(jn?.update(a,we.smoothstep(ie.hole.r/ie.hole.d,.012,.22)),ja.group.visible=!pt.userData.hideBody&&!pe.menu,pt.userData.cabin=Ce.cabin,!Ge&&!Gt){Ya.update(fi,pe,ja.group,t,o,a,Ce.heading,Ce.speed,Ce.route);for(const l of $t)Ya.draw(l,fi);if(ti?.site){const{p:l,landing:u}=Ce.route,h=ie.moon.obj,d=we.lerp(u.start,.992,we.smootherstep(l,0,.72)),f=we.smootherstep(l,.27,.65)+(u.transfer?1-we.smootherstep(l,.21,.44):0);h.position.setLength(2700).applyAxisAngle(Wy,-(Math.asin(d)+.08)*f),h.scale.setScalar(2700*d)}ti&&Ce.route?.detail==="pale"&&(ie.voyager.obj.position.y-=10*we.smoothstep(Ce.route.p,.12,.74))}else Ya.pose(pe,ja.group,o,t);!pe.active&&n-nd>45&&(ed(),nd=n),!pe.active&&n-id>90&&(am(),id=n);const c=Si&&fi<Go&&!Ce.route?(pe.source==="controller"?"按下摇杆继续":"左手捏合继续")+" · "+Qr[nn][0]:"";Dy(fi,pe,Ce,Ii||ot,xt,Zn,Q("caption").textContent,c,sm()),pe.active?pe.draw():zi.render(In,pt)}am();lm(performance.now());Q("startup").hidden=!0;Q("hud").hidden=!1;zi.setAnimationLoop(lm);
