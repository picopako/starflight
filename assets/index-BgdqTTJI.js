(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const om={万:"萬",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},Uu=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function lm(i){for(const e of i){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(Uu.includes(t))return t}return"en"}function cm(){let i;try{i=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return lm([new URLSearchParams(globalThis.location?.search).get("lang"),i,...e].filter(Boolean))}const zi=cm(),Ko=Uu.indexOf(zi)-2,Wr=new Map;function Xl(i){for(const e of i.trim().split(`
`)){const[t,...n]=e.split("|");if(n.length!==6)throw Error("Translation columns: "+t);Wr.set(t,n[Ko]||n[0])}}Xl(`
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
抬起右手，伸直食指指向前方。放下手悬停。|Raise your right hand and point ahead. Lower it to stop.|Levanta la mano derecha y apunta. Bájala para parar.|Levez la main droite et pointez. Baissez-la pour arrêter.|Rechte Hand heben und nach vorn zeigen. Senken zum Stoppen.|右手を上げ、人差し指を前に伸ばす。下げると停止。|오른손을 들고 검지로 앞을 가리키세요. 내리면 멈춥니다.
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
`);Xl(`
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
`);const um=`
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
`).map(i=>i.split("|"));function id(i,e){return Ko<0?it(e):um[i][Ko]}Xl(`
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
`);for(const[i,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))Wr.set(i,Wr.get(e));Xl(`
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
`);const hm={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[i,e]of Object.entries(hm))Wr.set(i,e);const Nh=Object.fromEntries(`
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
`).map(i=>{const[e,...t]=i.split("|");return[e,t[Ko]]})),fm=new RegExp([...Wr.keys()].sort((i,e)=>e.length-i.length).map(i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function it(i){return!i||zi==="zh-CN"||!/[一-鿿]/u.test(i)?i:zi==="zh-TW"?i.replace(/[一-鿿]/gu,e=>om[e]||e):Wr.get(i)??i.replace(fm,e=>Wr.get(e))}function ql(i){if(zi==="zh-CN")return;const e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=it(t.nodeValue)}for(const t of["aria-label","alt"])for(const n of i.querySelectorAll("["+t+"]"))n.setAttribute(t,it(n.getAttribute(t)))}const Yl="180",rd=0,pu=1,sd=2,Iu=1,ad=2,Ri=3,Qi=0,Yt=1,rn=2,Ii=0,Vr=1,Ls=2,mu=3,gu=4,Nu=5,pr=100,od=101,ld=102,cd=103,ud=104,hd=200,Fu=201,fd=202,dd=203,$o=204,Ta=205,pd=206,md=207,gd=208,vd=209,xd=210,_d=211,yd=212,Md=213,Sd=214,Qo=0,Aa=1,el=2,vr=3,tl=4,nl=5,il=6,rl=7,zu=0,bd=1,Ed=2,Zi=0,wd=1,Td=2,Ad=3,Rd=4,Cd=5,Pd=6,Ld=7,Ou=300,Xr=301,qr=302,sl=303,al=304,qa=306,er=1e3,mr=1001,Ra=1002,Nn=1003,Dd=1004,ua=1005,Ln=1006,Go=1007,ji=1008,Mi=1009,Bu=1010,ku=1011,Ds=1012,jl=1013,xr=1014,gi=1015,$r=1016,Zl=1017,Jl=1018,Us=1020,Vu=35902,Hu=35899,Gu=1021,Wu=1022,Yn=1023,Is=1026,Ns=1027,Ya=1028,Kl=1029,Xu=1030,$l=1031,Ql=1033,pa=33776,ma=33777,ga=33778,va=33779,ol=35840,ll=35841,cl=35842,ul=35843,hl=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,vl=37811,xl=37812,_l=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,El=37818,wl=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Ll=36283,Dl=36284,Ul=36285,Il=36286,Ud=3200,Id=3201,qu=0,Nd=1,qi="",bn="srgb",Yr="srgb-linear",Ca="linear",Rt="srgb",Ir=7680,vu=519,Fd=512,zd=513,Od=514,Yu=515,Bd=516,kd=517,Vd=518,Hd=519,Nl=35044,jr=35048,xu="300 es",vi=2e3,Pa=2001;class Qr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fh=1234567;const xa=Math.PI/180,La=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function dm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function pm(i,e,t){return i!==e?(t-i)/(e-i):0}function _a(i,e,t){return(1-t)*i+t*e}function mm(i,e,t,n){return _a(i,e,1-Math.exp(-t*n))}function gm(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _m(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ym(i,e){return i+Math.random()*(e-i)}function Mm(i){return i*(.5-Math.random())}function Sm(i){i!==void 0&&(Fh=i);let e=Fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*xa}function Em(i){return i*La}function wm(i){return(i&i-1)===0&&i!==0}function Tm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Am(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rm(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:xa,RAD2DEG:La,generateUUID:Ni,clamp:ht,euclideanModulo:ju,mapLinear:dm,inverseLerp:pm,lerp:_a,damp:mm,pingpong:gm,smoothstep:vm,smootherstep:xm,randInt:_m,randFloat:ym,randFloatSpread:Mm,seededRandom:Sm,degToRad:bm,radToDeg:Em,isPowerOfTwo:wm,ceilPowerOfTwo:Tm,floorPowerOfTwo:Am,setQuaternionFromProperEuler:Rm,normalize:Ct,denormalize:pi};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-o;const p=c*d+l*f+u*g+h*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),w=Math.atan2(S,p*y);m=Math.sin(m*w)/S,o=Math.sin(o*w)/S}const v=o*y;if(c=c*m+d*v,l=l*m+f*v,u=u*m+g*v,h=h*m+_*v,m===1-o){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mc=new U,zh=new On;class ct{constructor(e,t,n,r,s,a,o,c,l){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],y=r[1],x=r[4],v=r[7],S=r[2],w=r[5],b=r[8];return s[0]=a*_+o*y+c*S,s[3]=a*m+o*x+c*w,s[6]=a*p+o*v+c*b,s[1]=l*_+u*y+h*S,s[4]=l*m+u*x+h*w,s[7]=l*p+u*v+h*b,s[2]=d*_+f*y+g*S,s[5]=d*m+f*x+g*w,s[8]=d*p+f*v+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,f=l*s-a*c,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sc=new ct;function Gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){const i=Da("canvas");return i.style.display="block",i}const Oh={};function Ua(i){i in Oh||(Oh[i]=!0,console.warn(i))}function Cm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Bh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){const i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Rt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qi?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ua("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ua("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:Ca,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}const yt=Pm();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ss;class Xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=Da("canvas")),ss.width=e.width,ss.height=e.height;const r=ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lm=0;class ec{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(bc(r[a].image)):s.push(bc(r[a]))}else s=bc(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dm=0;const Ec=new U;class ln extends Qr{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,n=mr,r=mr,s=Ln,a=ji,o=Yn,c=Mi,l=ln.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ni(),this.name="",this.source=new ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ou;ln.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,n=0,r=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(f+1)/2,S=(p+1)/2,w=(u+d)/4,b=(h+_)/4,R=(g+m)/4;return x>v&&x>S?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=w/n,s=b/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=R/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=b/s,r=R/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Qr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new ln(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ec(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Zu extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),ao.subVectors(this.max,Zs),as.subVectors(e.a,Zs),os.subVectors(e.b,Zs),ls.subVectors(e.c,Zs),or.subVectors(os,as),lr.subVectors(ls,os),wr.subVectors(as,ls);let t=[0,-or.z,or.y,0,-lr.z,lr.y,0,-wr.z,wr.y,or.z,0,-or.x,lr.z,0,-lr.x,wr.z,0,-wr.x,-or.y,or.x,0,-lr.y,lr.x,0,-wr.y,wr.x,0];return!wc(t,as,os,ls,ao)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,as,os,ls,ao))?!1:(oo.crossVectors(or,lr),t=[oo.x,oo.y,oo.z],wc(t,as,os,ls,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vi=[new U,new U,new U,new U,new U,new U,new U,new U],li=new U,so=new Sr,as=new U,os=new U,ls=new U,or=new U,lr=new U,wr=new U,Zs=new U,ao=new U,oo=new U,Tr=new U;function wc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Tr.fromArray(i,s);const o=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),u=n.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Um=new Sr,Js=new U,Tc=new U;class br{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Um.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);const t=Js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Js,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Tc)),this.expandByPoint(Js.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Hi=new U,Ac=new U,lo=new U,cr=new U,Rc=new U,co=new U,Cc=new U;class tc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ac.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(Ac);const s=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=cr.dot(this.direction),c=-cr.dot(lo),l=cr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ac).addScaledVector(lo,d),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);const n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,r,s){Rc.subVectors(t,e),co.subVectors(n,e),Cc.crossVectors(Rc,co);let a=this.direction.dot(Cc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;cr.subVectors(this.origin,e);const c=o*this.direction.dot(co.crossVectors(cr,co));if(c<0)return null;const l=o*this.direction.dot(Rc.cross(cr));if(l<0||c+l>a)return null;const u=-o*cr.dot(Cc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,n,r,s,a,o,c,l,u,h,d,f,g,_,m){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,d,f,g,_,m)}set(e,t,n,r,s,a,o,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/cs.setFromMatrixColumn(e,0).length(),s=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Nm)}lookAt(e,t,n){const r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ur.crossVectors(n,Vn),ur.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ur.crossVectors(n,Vn)),ur.normalize(),uo.crossVectors(Vn,ur),r[0]=ur.x,r[4]=uo.x,r[8]=Vn.x,r[1]=ur.y,r[5]=uo.y,r[9]=Vn.y,r[2]=ur.z,r[6]=uo.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],S=n[15],w=r[0],b=r[4],R=r[8],M=r[12],E=r[1],T=r[5],P=r[9],z=r[13],V=r[2],H=r[6],G=r[10],j=r[14],X=r[3],fe=r[7],Me=r[11],W=r[15];return s[0]=a*w+o*E+c*V+l*X,s[4]=a*b+o*T+c*H+l*fe,s[8]=a*R+o*P+c*G+l*Me,s[12]=a*M+o*z+c*j+l*W,s[1]=u*w+h*E+d*V+f*X,s[5]=u*b+h*T+d*H+f*fe,s[9]=u*R+h*P+d*G+f*Me,s[13]=u*M+h*z+d*j+f*W,s[2]=g*w+_*E+m*V+p*X,s[6]=g*b+_*T+m*H+p*fe,s[10]=g*R+_*P+m*G+p*Me,s[14]=g*M+_*z+m*j+p*W,s[3]=y*w+x*E+v*V+S*X,s[7]=y*b+x*T+v*H+S*fe,s[11]=y*R+x*P+v*G+S*Me,s[15]=y*M+x*z+v*j+S*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*h-r*l*h-s*o*d+n*l*d+r*o*f-n*c*f)+_*(+t*c*f-t*l*d+s*a*d-r*a*f+r*l*u-s*c*u)+m*(+t*l*h-t*o*f-s*a*h+n*a*f+s*o*u-n*l*u)+p*(-r*o*u-t*c*h+t*o*d+r*a*h-n*a*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=h*m*l-_*d*l+_*c*f-o*m*f-h*c*p+o*d*p,x=g*d*l-u*m*l-g*c*f+a*m*f+u*c*p-a*d*p,v=u*_*l-g*h*l+g*o*f-a*_*f-u*o*p+a*h*p,S=g*h*c-u*_*c-g*o*d+a*_*d+u*o*m-a*h*m,w=t*y+n*x+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=y*b,e[1]=(_*d*s-h*m*s-_*r*f+n*m*f+h*r*p-n*d*p)*b,e[2]=(o*m*s-_*c*s+_*r*l-n*m*l-o*r*p+n*c*p)*b,e[3]=(h*c*s-o*d*s-h*r*l+n*d*l+o*r*f-n*c*f)*b,e[4]=x*b,e[5]=(u*m*s-g*d*s+g*r*f-t*m*f-u*r*p+t*d*p)*b,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*b,e[7]=(a*d*s-u*c*s+u*r*l-t*d*l-a*r*f+t*c*f)*b,e[8]=v*b,e[9]=(g*h*s-u*_*s-g*n*f+t*_*f+u*n*p-t*h*p)*b,e[10]=(a*_*s-g*o*s+g*n*l-t*_*l-a*n*p+t*o*p)*b,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*f-t*o*f)*b,e[12]=S*b,e[13]=(u*_*r-g*h*r+g*n*d-t*_*d-u*n*m+t*h*m)*b,e[14]=(g*o*r-a*_*r-g*n*c+t*_*c+a*n*m-t*o*m)*b,e[15]=(a*h*r-u*o*r+u*n*c-t*h*c-a*n*d+t*o*d)*b,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,f=s*u,g=s*h,_=a*u,m=a*h,p=o*h,y=c*l,x=c*u,v=c*h,S=n.x,w=n.y,b=n.z;return r[0]=(1-(_+p))*S,r[1]=(f+v)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(d+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+x)*b,r[9]=(m-y)*b,r[10]=(1-(d+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=cs.set(r[0],r[1],r[2]).length();const a=cs.set(r[4],r[5],r[6]).length(),o=cs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);const l=1/s,u=1/a,h=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=vi,c=!1){const l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===vi)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Pa)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=vi,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===vi)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Pa)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const cs=new U,ci=new wt,Im=new U(0,0,0),Nm=new U(1,1,1),ur=new U,uo=new U,Vn=new U,Vh=new wt,Hh=new On;class An{constructor(e=0,t=0,n=0,r=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Ju{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fm=0;const Gh=new U,us=new On,Gi=new wt,ho=new U,Ks=new U,zm=new U,Om=new On,Wh=new U(1,0,0),Xh=new U(0,1,0),qh=new U(0,0,1),Yh={type:"added"},Bm={type:"removed"},hs={type:"childadded",child:null},Pc={type:"childremoved",child:null};class Ft extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new U,t=new An,n=new On,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new ct}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ho.copy(e):ho.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ks,ho,this.up):Gi.lookAt(ho,Ks,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),us.setFromRotationMatrix(Gi),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ft.DEFAULT_UP=new U(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new U,Wi=new U,Lc=new U,Xi=new U,fs=new U,ds=new U,jh=new U,Dc=new U,Uc=new U,Ic=new U,Nc=new Vt,Fc=new Vt,zc=new Vt;class qn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),Wi.subVectors(n,t),Lc.subVectors(e,t);const a=ui.dot(ui),o=ui.dot(Wi),c=ui.dot(Lc),l=Wi.dot(Wi),u=Wi.dot(Lc),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Nc.setScalar(0),Fc.setScalar(0),zc.setScalar(0),Nc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nc,s.x),a.addScaledVector(Fc,s.y),a.addScaledVector(zc,s.z),a}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),Wi.subVectors(e,t),ui.cross(Wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ui.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;fs.subVectors(r,n),ds.subVectors(s,n),Dc.subVectors(e,n);const c=fs.dot(Dc),l=ds.dot(Dc);if(c<=0&&l<=0)return t.copy(n);Uc.subVectors(e,r);const u=fs.dot(Uc),h=ds.dot(Uc);if(u>=0&&h<=u)return t.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(fs,a);Ic.subVectors(e,s);const f=fs.dot(Ic),g=ds.dot(Ic);if(g>=0&&f<=g)return t.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ds,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return jh.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(jh,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(fs,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yt.workingColorSpace){if(e=ju(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Oc(a,s,e+1/3),this.g=Oc(a,s,e),this.b=Oc(a,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=bn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){const n=jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return yt.workingToColorSpace(Sn.copy(this),e),Math.round(ht(Sn.r*255,0,255))*65536+Math.round(ht(Sn.g*255,0,255))*256+Math.round(ht(Sn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Sn.copy(this),t);const n=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=bn){yt.workingToColorSpace(Sn.copy(this),e);const t=Sn.r,n=Sn.g,r=Sn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(fo);const n=_a(hr.h,fo.h,t),r=_a(hr.s,fo.s,t),s=_a(hr.l,fo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Qe;Qe.NAMES=jd;let km=0;class ir extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Vr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Ta,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class It extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yi=Vm();function Vm(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Hm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),Yi.floatView[0]=i;const e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function Gm(i){const e=i>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(i&1023)]+Yi.exponentTable[e],Yi.floatView[0]}class Zd{static toHalfFloat(e){return Hm(e)}static fromHalfFloat(e){return Gm(e)}}const tn=new U,po=new xe;let Wm=0;class Tn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}}class Ku extends Tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $u extends Tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class et extends Tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Xm=0;const Qn=new wt,Bc=new Ft,ps=new U,Hn=new Sr,$s=new Sr,dn=new U;class Tt extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gd(e)?$u:Ku)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Hn.min,$s.min),Hn.expandByPoint(dn),dn.addVectors(Hn.max,$s.max),Hn.expandByPoint(dn)):(Hn.expandByPoint($s.min),Hn.expandByPoint($s.max))}Hn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(dn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)dn.fromBufferAttribute(o,l),c&&(ps.fromBufferAttribute(e,l),dn.add(ps)),r=Math.max(r,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new U,c[R]=new U;const l=new U,u=new U,h=new U,d=new xe,f=new xe,g=new xe,_=new U,m=new U;function p(R,M,E){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,E),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,E),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),o[R].add(_),o[M].add(_),o[E].add(_),c[R].add(m),c[M].add(m),c[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){const E=y[R],T=E.start,P=E.count;for(let z=T,V=T+P;z<V;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new U,v=new U,S=new U,w=new U;function b(R){S.fromBufferAttribute(r,R),w.copy(S);const M=o[R];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(w,M);const T=v.dot(c[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,T)}for(let R=0,M=y.length;R<M;++R){const E=y[R],T=E.start,P=E.count;for(let z=T,V=T+P;z<V;z+=3)b(e.getX(z+0)),b(e.getX(z+1)),b(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new U,s=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new wt,Ar=new tc,mo=new br,Jh=new U,go=new U,vo=new U,xo=new U,kc=new U,_o=new U,Kh=new U,yo=new U;class Nt extends Ft{constructor(e=new Tt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){_o.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(kc.fromBufferAttribute(h,e),a?_o.addScaledVector(kc,u):_o.addScaledVector(kc.sub(t),u))}t.add(_o)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),Ar.copy(e.ray).recast(e.near),!(mo.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(mo,Jh)===null||Ar.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=x;v<S;v+=3){const w=o.getX(v),b=o.getX(v+1),R=o.getX(v+2);r=Mo(this,p,e,n,l,u,h,w,b,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);r=Mo(this,a,e,n,l,u,h,y,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=x;v<S;v+=3){const w=v,b=v+1,R=v+2;r=Mo(this,p,e,n,l,u,h,w,b,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,v=m+2;r=Mo(this,a,e,n,l,u,h,y,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function qm(i,e,t,n,r,s,a,o){let c;if(e.side===Yt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Qi,o),c===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(yo);return l<t.near||l>t.far?null:{distance:l,point:yo.clone(),object:i}}function Mo(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,go),i.getVertexPosition(c,vo),i.getVertexPosition(l,xo);const u=qm(i,e,t,n,go,vo,xo,Kh);if(u){const h=new U;qn.getBarycoord(Kh,go,vo,xo,h),r&&(u.uv=qn.getInterpolatedAttribute(r,o,c,l,h,new xe)),s&&(u.uv1=qn.getInterpolatedAttribute(s,o,c,l,h,new xe)),a&&(u.normal=qn.getInterpolatedAttribute(a,o,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new U,materialIndex:0};qn.getNormal(go,vo,xo,d.normal),u.face=d,u.barycoord=h}return u}class rr extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function g(_,m,p,y,x,v,S,w,b,R,M){const E=v/b,T=S/R,P=v/2,z=S/2,V=w/2,H=b+1,G=R+1;let j=0,X=0;const fe=new U;for(let Me=0;Me<G;Me++){const W=Me*T-z;for(let te=0;te<H;te++){const _e=te*E-P;fe[_]=_e*y,fe[m]=W*x,fe[p]=V,l.push(fe.x,fe.y,fe.z),fe[_]=0,fe[m]=0,fe[p]=w>0?1:-1,u.push(fe.x,fe.y,fe.z),h.push(te/b),h.push(1-Me/R),j+=1}}for(let Me=0;Me<R;Me++)for(let W=0;W<b;W++){const te=d+W+H*Me,_e=d+W+H*(Me+1),Pe=d+(W+1)+H*(Me+1),de=d+(W+1)+H*Me;c.push(te,_e,de),c.push(_e,Pe,de),X+=6}o.addGroup(f,X,M),f+=X,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Pn(i){const e={};for(let t=0;t<i.length;t++){const n=Fs(i[t]);for(const r in n)e[r]=n[r]}return e}function Ym(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Kd={clone:Fs,merge:Pn};var jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qu extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fr=new U,$h=new xe,Qh=new xe;class Xn extends Qu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Qh),t.subVectors(Qh,$h)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ms=-90,gs=1;class $d extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(ms,gs,e,t);r.layers=this.layers,this.add(r);const s=new Xn(ms,gs,e,t);s.layers=this.layers,this.add(s);const a=new Xn(ms,gs,e,t);a.layers=this.layers,this.add(a);const o=new Xn(ms,gs,e,t);o.layers=this.layers,this.add(o);const c=new Xn(ms,gs,e,t);c.layers=this.layers,this.add(c);const l=new Xn(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends ln{constructor(e=[],t=Xr,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qd extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new eh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rr(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Ii});s.uniforms.tEquirect.value=t;const a=new Nt(r,s),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=Ln),new $d(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Ht extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jm={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ep extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class tp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new U;class Ia{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ia(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nc extends ir{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vs;const Qs=new U,xs=new U,_s=new U,ys=new xe,ea=new xe,np=new wt,So=new U,ta=new U,bo=new U,ef=new xe,Vc=new xe,tf=new xe;class th extends Ft{constructor(e=new nc){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tp(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Ia(n,3,0,!1)),vs.setAttribute("uv",new Ia(n,2,3,!1))}this.geometry=vs,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Eo(So.set(-.5,-.5,0),_s,a,xs,r,s),Eo(ta.set(.5,-.5,0),_s,a,xs,r,s),Eo(bo.set(.5,.5,0),_s,a,xs,r,s),ef.set(0,0),Vc.set(1,0),tf.set(1,1);let o=e.ray.intersectTriangle(So,ta,bo,!1,Qs);if(o===null&&(Eo(ta.set(-.5,.5,0),_s,a,xs,r,s),Vc.set(0,1),o=e.ray.intersectTriangle(So,bo,ta,!1,Qs),o===null))return;const c=e.ray.origin.distanceTo(Qs);c<e.near||c>e.far||t.push({distance:c,point:Qs.clone(),uv:qn.getInterpolation(Qs,So,ta,bo,ef,Vc,tf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Eo(i,e,t,n,r,s){ys.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ea.x=s*ys.x-r*ys.y,ea.y=r*ys.x+s*ys.y):ea.copy(ys),i.copy(e),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(np)}class ja extends ln{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Nn,u=Nn,h,d){super(null,a,o,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fl extends Tn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new wt,nf=new wt,wo=[],rf=new Sr,Km=new wt,na=new Nt,ia=new br;class tr extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Km)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),rf.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(rf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),ia.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),nf.multiplyMatrices(n,Ms),na.matrixWorld=nf,na.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){const c=wo[a];c.instanceId=s,c.object=this,t.push(c)}wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(r*this.count),r,this.count,Ya,gi));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hc=new U,$m=new U,Qm=new ct;class dr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Hc.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Hc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Qm.getNormalMatrix(e),r=this.coplanarPoint(Hc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rr=new br,e0=new xe(.5,.5),To=new U;class ic{constructor(e=new dr,t=new dr,n=new dr,r=new dr,s=new dr,a=new dr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],y=s[12],x=s[13],v=s[14],S=s[15];if(r[0].setComponents(l-a,f-u,p-g,S-y).normalize(),r[1].setComponents(l+a,f+u,p+g,S+y).normalize(),r[2].setComponents(l+o,f+h,p+_,S+x).normalize(),r[3].setComponents(l-o,f-h,p-_,S-x).normalize(),n)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,f-d,p-m,S-v).normalize();else if(r[4].setComponents(l-c,f-d,p-m,S-v).normalize(),t===vi)r[5].setComponents(l+c,f+d,p+m,S+v).normalize();else if(t===Pa)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);const t=e0.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(To.x=r.normal.x>0?e.max.x:e.min.x,To.y=r.normal.y>0?e.max.y:e.min.y,To.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xs extends ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zl=new U,Ol=new U,sf=new wt,ra=new tc,Ao=new br,Gc=new U,af=new U;class nh extends Ft{constructor(e=new Tt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)zl.fromBufferAttribute(t,r-1),Ol.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=zl.distanceTo(Ol);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Ao.radius+=s,e.ray.intersectsSphere(Ao)===!1)return;sf.copy(r).invert(),ra.copy(e.ray).applyMatrix4(sf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),y=u.getX(_+1),x=Ro(this,e,ra,c,p,y,_);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=Ro(this,e,ra,c,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=Ro(this,e,ra,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Ro(this,e,ra,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ro(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(zl.fromBufferAttribute(o,r),Ol.fromBufferAttribute(o,s),t.distanceSqToSegment(zl,Ol,Gc,af)>n)return;Gc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Gc);if(!(l<e.near||l>e.far))return{distance:l,point:af.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const of=new U,lf=new U;class rc extends nh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)of.fromBufferAttribute(t,r),lf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+of.distanceTo(lf);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Za extends ir{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cf=new wt,_u=new tc,Co=new br,Po=new U;class sc extends Ft{constructor(e=new Tt,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Co.radius+=s,e.ray.intersectsSphere(Co)===!1)return;cf.copy(r).invert(),_u.copy(e.ray).applyMatrix4(cf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Po.fromBufferAttribute(h,m),uf(Po,m,c,r,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Po.fromBufferAttribute(h,g),uf(Po,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function uf(i,e,t,n,r,s,a){const o=_u.distanceSqToPoint(i);if(o<t){const c=new U;_u.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ip extends ln{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends ln{constructor(e,t,n=xr,r,s,a,o=Nn,c=Nn,l,u=Is,h=1){if(u!==Is&&u!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class rh extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ja extends Tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new U,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kt extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function y(){const v=new U,S=new U;let w=0;const b=(t-e)/n;for(let R=0;R<=s;R++){const M=[],E=R/s,T=E*(t-e)+e;for(let P=0;P<=r;P++){const z=P/r,V=z*c+o,H=Math.sin(V),G=Math.cos(V);S.x=T*H,S.y=-E*n+m,S.z=T*G,h.push(S.x,S.y,S.z),v.set(H,b,G).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-E),M.push(g++)}_.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){const E=_[M][R],T=_[M+1][R],P=_[M+1][R+1],z=_[M][R+1];(e>0||M!==0)&&(u.push(E,T,z),w+=3),(t>0||M!==s-1)&&(u.push(T,P,z),w+=3)}l.addGroup(p,w,0),p+=w}function x(v){const S=g,w=new xe,b=new U;let R=0;const M=v===!0?e:t,E=v===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;const T=g;for(let P=0;P<=r;P++){const V=P/r*c+o,H=Math.cos(V),G=Math.sin(V);b.x=M*G,b.y=m*E,b.z=M*H,h.push(b.x,b.y,b.z),d.push(0,E,0),w.x=H*.5+.5,w.y=G*.5*E+.5,f.push(w.x,w.y),g++}for(let P=0;P<r;P++){const z=S+P,V=T+P;v===!0?u.push(V,V+1,z):u.push(V+1,V,z),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ac extends Kt{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ac(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oc extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),l(n),u(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new U,v=new U,S=new U;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],v),f(t[w+2],S),c(x,v,S,y)}function c(y,x,v,S){const w=S+1,b=[];for(let R=0;R<=w;R++){b[R]=[];const M=y.clone().lerp(v,R/w),E=x.clone().lerp(v,R/w),T=w-R;for(let P=0;P<=T;P++)P===0&&R===w?b[R][P]=M:b[R][P]=M.clone().lerp(E,P/T)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const E=Math.floor(M/2);M%2===0?(d(b[R][E+1]),d(b[R+1][E]),d(b[R][E])):(d(b[R][E+1]),d(b[R+1][E+1]),d(b[R+1][E]))}}function l(y){const x=new U;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function u(){const y=new U;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const v=m(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(v,1-S)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const x=a[y+0],v=a[y+2],S=a[y+4],w=Math.max(x,v,S),b=Math.min(x,v,S);w>.9&&b<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const y=new U,x=new U,v=new U,S=new U,w=new xe,b=new xe,R=new xe;for(let M=0,E=0;M<s.length;M+=9,E+=6){y.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),w.set(a[E+0],a[E+1]),b.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),S.copy(y).add(x).add(v).divideScalar(3);const T=m(S);_(w,E+0,y,T),_(b,E+2,x,T),_(R,E+4,v,T)}}function _(y,x,v,S){S<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oc(e.vertices,e.indices,e.radius,e.details)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(a-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new xe:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,r=[],s=[],a=[],o=new U,c=new wt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ht(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ht(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lc extends bi{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rp extends lc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sh(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,h){let d=(a-s)/l-(o-s)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,r(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const Lo=new U,Wc=new sh,Xc=new sh,qc=new sh;class Na extends bi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(Lo.subVectors(r[0],r[1]).add(r[0]),l=Lo);const h=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Lo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Wc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),Xc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),qc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Xc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),qc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Wc.calc(c),Xc.calc(c),qc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hf(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function t0(i,e){const t=1-i;return t*t*e}function n0(i,e){return 2*(1-i)*i*e}function i0(i,e){return i*i*e}function ya(i,e,t,n){return t0(i,e)+n0(i,t)+i0(i,n)}function r0(i,e){const t=1-i;return t*t*t*e}function s0(i,e){const t=1-i;return 3*t*t*i*e}function a0(i,e){return 3*(1-i)*i*i*e}function o0(i,e){return i*i*i*e}function Ma(i,e,t,n,r){return r0(i,e)+s0(i,t)+a0(i,n)+o0(i,r)}class ah extends bi{constructor(e=new xe,t=new xe,n=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new xe){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ma(e,r.x,s.x,a.x,o.x),Ma(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sp extends bi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ma(e,r.x,s.x,a.x,o.x),Ma(e,r.y,s.y,a.y,o.y),Ma(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class oh extends bi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends bi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lh extends bi{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ya(e,r.x,s.x,a.x),ya(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ch extends bi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ya(e,r.x,s.x,a.x),ya(e,r.y,s.y,a.y),ya(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uh extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(hf(o,c.x,l.x,u.x,h.x),hf(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new xe().fromArray(r))}return this}}var yu=Object.freeze({__proto__:null,ArcCurve:rp,CatmullRomCurve3:Na,CubicBezierCurve:ah,CubicBezierCurve3:sp,EllipseCurve:lc,LineCurve:oh,LineCurve3:ap,QuadraticBezierCurve:lh,QuadraticBezierCurve3:ch,SplineCurve:uh});class op extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new yu[r.type]().fromJSON(r))}return this}}class Mu extends op{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new oh(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new lh(this.currentPoint.clone(),new xe(e,t),new xe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new ah(this.currentPoint.clone(),new xe(e,t),new xe(n,r),new xe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new uh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){const l=new lc(e,t,n,r,s,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hh extends Mu{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Mu().fromJSON(r))}return this}}function l0(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=lp(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=d0(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Fa(s,a,t,o,c,l,0),a}function lp(i,e,t,n,r){let s;if(r===E0(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=ff(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ff(a/n|0,i[a],i[a+1],s);return s&&zs(s,s.next)&&(Oa(s),s=s.next),s}function Zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zs(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fa(i,e,t,n,r,s,a){if(!i)return;!a&&s&&x0(i,n,r,s);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?u0(i,n,r,s):c0(i)){e.push(c.i,i.i,l.i),Oa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=h0(Zr(i),e),Fa(i,e,t,n,r,s,2)):a===2&&f0(i,e,t,n,r,s):Fa(Zr(i),e,t,n,r,s,1);break}}}function c0(i){const e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(r,s,a),h=Math.min(o,c,l),d=Math.max(r,s,a),f=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ha(r,o,s,c,a,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(i,e,t,n){const r=i.prev,s=i,a=i.next;if(Wt(r,s,a)>=0)return!1;const o=r.x,c=s.x,l=a.x,u=r.y,h=s.y,d=a.y,f=Math.min(o,c,l),g=Math.min(u,h,d),_=Math.max(o,c,l),m=Math.max(u,h,d),p=Su(f,g,e,t,n),y=Su(_,m,e,t,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ha(o,u,c,h,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&ha(o,u,c,h,l,d,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ha(o,u,c,h,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&ha(o,u,c,h,l,d,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function h0(i,e){let t=i;do{const n=t.prev,r=t.next.next;!zs(n,r)&&up(n,t,t.next,r)&&za(n,r)&&za(r,n)&&(e.push(n.i,t.i,r.i),Oa(t),Oa(t.next),t=i=r),t=t.next}while(t!==i);return Zr(t)}function f0(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&M0(a,o)){let c=hp(a,o);a=Zr(a,a.next),c=Zr(c,c.next),Fa(a,e,t,n,r,s,0),Fa(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function d0(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=lp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(y0(l))}r.sort(p0);for(let s=0;s<r.length;s++)t=m0(r[s],t);return t}function p0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function m0(i,e){const t=g0(i,e);if(!t)return e;const n=hp(t,i);return Zr(n,n.next),Zr(t,t.next)}function g0(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(zs(i,t))return t;do{if(zs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cp(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);za(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&v0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function v0(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function x0(i,e,t,n){let r=i;do r.z===0&&(r.z=Su(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_0(r)}function _0(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Su(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function y0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cp(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ha(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&cp(i,e,t,n,r,s,a,o)}function M0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!S0(i,e)&&(za(i,e)&&za(e,i)&&b0(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||zs(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zs(i,e){return i.x===e.x&&i.y===e.y}function up(i,e,t,n){const r=Uo(Wt(i,e,t)),s=Uo(Wt(i,e,n)),a=Uo(Wt(t,n,i)),o=Uo(Wt(t,n,e));return!!(r!==s&&a!==o||r===0&&Do(i,t,e)||s===0&&Do(i,n,e)||a===0&&Do(t,i,n)||o===0&&Do(t,e,n))}function Do(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Uo(i){return i>0?1:i<0?-1:0}function S0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&up(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function b0(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hp(i,e){const t=bu(i.i,i.x,i.y),n=bu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ff(i,e,t,n){const r=bu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E0(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class w0{static triangulate(e,t,n=2){return l0(e,t,n)}}class As{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return As.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];df(e),pf(n,e);let a=e.length;t.forEach(df);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,pf(n,t[c]);const o=w0.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function df(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Jr extends oc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jr(e.radius,e.detail)}}class Ka extends Tt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);const s=[],a=[],o=[],c=[],l=[],u=1/t,h=new U,d=new xe,f=new U,g=new U,_=new U;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){const x=n+y*u*r,v=Math.sin(x),S=Math.cos(x);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*S,a.push(h.x,h.y,h.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);const b=c[3*w+0]*v,R=c[3*w+1],M=c[3*w+0]*S;l.push(b,R,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,S=v,w=v+e.length,b=v+e.length+1,R=v+1;s.push(S,w,R),s.push(b,R,w)}this.setIndex(s),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.points,e.segments,e.phiStart,e.phiLength)}}class mn extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const y=p*d-a;for(let x=0;x<l;x++){const v=x*h-s;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const x=y+l*p,v=y+l*(p+1),S=y+1+l*(p+1),w=y+1+l*p;f.push(x,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class yr extends Tt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let h=e;const d=(t-e)/r,f=new U,g=new xe;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,v=y+n+1,S=y+n+2,w=y+1;o.push(x,v,w),o.push(v,S,w)}}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class cc extends Tt{constructor(e=new hh([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(s,3)),this.setAttribute("uv",new et(a,2));function l(u){const h=r.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;As.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];As.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=As.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],x=y[0]+h,v=y[1]+h,S=y[2]+h;n.push(x,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return T0(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new cc(n,e.curveSegments)}}function T0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class zn extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new U,d=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const w=S/t;h.x=-e*Math.cos(r+w*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+x*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=u[p][y+1],v=u[p][y],S=u[p+1][y],w=u[p+1][y+1];(p!==0||a>0)&&f.push(x,v,w),(p!==n-1||c<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class si extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],c=[],l=[],u=new U,h=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Os extends Tt{constructor(e=new ch(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,c=new U,l=new xe;let u=new U;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function _(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),y(),p()}function m(x){u=e.getPointAt(x/t,u);const v=a.normals[x],S=a.binormals[x];for(let w=0;w<=r;w++){const b=w/r*Math.PI*2,R=Math.sin(b),M=-Math.cos(b);c.x=M*v.x+R*S.x,c.y=M*v.y+R*S.y,c.z=M*v.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=r;v++){const S=(r+1)*(x-1)+(v-1),w=(r+1)*x+(v-1),b=(r+1)*x+v,R=(r+1)*(x-1)+v;g.push(S,w,R),g.push(w,b,R)}}function y(){for(let x=0;x<=t;x++)for(let v=0;v<=r;v++)l.x=x/t,l.y=v/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Os(new yu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class en extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fp extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dp extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class pp{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const mp=new pp;class uc{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ss=new WeakMap;class gp extends uc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Xo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Ss.get(a);h===void 0&&(h=[],Ss.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=Da("img");function c(){u(),t&&t(this);const h=Ss.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Ss.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Xo.remove(`image:${e}`);const d=Ss.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Ss.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class fh extends uc{constructor(e){super(e)}load(e,t,n,r){const s=new ln,a=new gp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class dh extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ph extends dh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yc=new wt,mf=new U,gf=new U;class A0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class mh extends Qu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class R0 extends A0{constructor(){super(new mh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bl extends dh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new R0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class vp extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class xp extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function vf(i,e,t,n){const r=C0(n);switch(t){case Gu:return i*e;case Ya:return i*e/r.components*r.byteLength;case Kl:return i*e/r.components*r.byteLength;case Xu:return i*e*2/r.components*r.byteLength;case $l:return i*e*2/r.components*r.byteLength;case Wu:return i*e*3/r.components*r.byteLength;case Yn:return i*e*4/r.components*r.byteLength;case Ql:return i*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case hl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(i){switch(i){case Mi:case Bu:return{byteLength:1,components:1};case Ds:case ku:case $r:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case xr:case jl:case gi:return{byteLength:4,components:1};case Vu:case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);function _p(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function P0(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Pg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:I0,alphatest_fragment:N0,alphatest_pars_fragment:F0,aomap_fragment:z0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:k0,begin_vertex:V0,beginnormal_vertex:H0,bsdfs:G0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:$0,color_vertex:Q0,common:eg,cube_uv_reflection_fragment:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:rg,emissivemap_fragment:sg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:ug,envmap_pars_fragment:hg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:bg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:Sg,lights_toon_fragment:Eg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:zg,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:kg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Gg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:jg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:$g,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:r1,packing:s1,premultiplied_alpha_fragment:a1,project_vertex:o1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:v1,skinning_vertex:x1,skinnormal_vertex:_1,specularmap_fragment:y1,specularmap_pars_fragment:M1,tonemapping_fragment:S1,tonemapping_pars_fragment:b1,transmission_fragment:E1,transmission_pars_fragment:w1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:R1,worldpos_vertex:C1,background_vert:P1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:U1,cube_vert:I1,cube_frag:N1,depth_vert:F1,depth_frag:z1,distanceRGBA_vert:O1,distanceRGBA_frag:B1,equirect_vert:k1,equirect_frag:V1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:j1,meshmatcap_frag:Z1,meshnormal_vert:J1,meshnormal_frag:K1,meshphong_vert:$1,meshphong_frag:Q1,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:rv,points_frag:sv,shadow_vert:av,shadow_frag:ov,sprite_vert:lv,sprite_frag:cv},Ee={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},fi={basic:{uniforms:Pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Pn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Pn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Pn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Pn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Pn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Pn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Pn([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Pn([Ee.lights,Ee.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};fi.physical={uniforms:Pn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Io={r:0,b:0,g:0},Cr=new An,uv=new wt;function hv(i,e,t,n,r,s,a){const o=new Qe(0);let c=s===!0?0:1,l,u,h=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const S=g(x);S===null?p(o,c):S&&S.isColor&&(p(S,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const S=g(v);S&&(S.isCubeTexture||S.mapping===qa)?(u===void 0&&(u=new Nt(new rr(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Fs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Cr.copy(v.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Cr)),u.material.toneMapped=yt.getTransfer(S.colorSpace)!==Rt,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Nt(new mn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Fs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=yt.getTransfer(S.colorSpace)!==Rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Io,Jd(i)),n.buffers.color.setClear(Io.r,Io.g,Io.b,v,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:m,dispose:y}}function fv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(E,T,P,z,V){let H=!1;const G=h(z,P,T);s!==G&&(s=G,l(s.object)),H=f(E,z,P,V),H&&g(E,z,P,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(E,T,P,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,T,P){const z=P.wireframe===!0;let V=n[E.id];V===void 0&&(V={},n[E.id]=V);let H=V[T.id];H===void 0&&(H={},V[T.id]=H);let G=H[z];return G===void 0&&(G=d(c()),H[z]=G),G}function d(E){const T=[],P=[],z=[];for(let V=0;V<t;V++)T[V]=0,P[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:z,object:E,attributes:{},index:null}}function f(E,T,P,z){const V=s.attributes,H=T.attributes;let G=0;const j=P.getAttributes();for(const X in j)if(j[X].location>=0){const Me=V[X];let W=H[X];if(W===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),Me===void 0||Me.attribute!==W||W&&Me.data!==W.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function g(E,T,P,z){const V={},H=T.attributes;let G=0;const j=P.getAttributes();for(const X in j)if(j[X].location>=0){let Me=H[X];Me===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(Me=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(Me=E.instanceColor));const W={};W.attribute=Me,Me&&Me.data&&(W.data=Me.data),V[X]=W,G++}s.attributes=V,s.attributesNum=G,s.index=z}function _(){const E=s.newAttributes;for(let T=0,P=E.length;T<P;T++)E[T]=0}function m(E){p(E,0)}function p(E,T){const P=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;P[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),V[E]!==T&&(i.vertexAttribDivisor(E,T),V[E]=T)}function y(){const E=s.newAttributes,T=s.enabledAttributes;for(let P=0,z=T.length;P<z;P++)T[P]!==E[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function x(E,T,P,z,V,H,G){G===!0?i.vertexAttribIPointer(E,T,P,V,H):i.vertexAttribPointer(E,T,P,z,V,H)}function v(E,T,P,z){_();const V=z.attributes,H=P.getAttributes(),G=T.defaultAttributeValues;for(const j in H){const X=H[j];if(X.location>=0){let fe=V[j];if(fe===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(fe=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(fe=E.instanceColor)),fe!==void 0){const Me=fe.normalized,W=fe.itemSize,te=e.get(fe);if(te===void 0)continue;const _e=te.buffer,Pe=te.type,de=te.bytesPerElement,q=Pe===i.INT||Pe===i.UNSIGNED_INT||fe.gpuType===jl;if(fe.isInterleavedBufferAttribute){const $=fe.data,oe=$.stride,me=fe.offset;if($.isInstancedInterleavedBuffer){for(let Le=0;Le<X.locationSize;Le++)p(X.location+Le,$.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Le=0;Le<X.locationSize;Le++)m(X.location+Le);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Le=0;Le<X.locationSize;Le++)x(X.location+Le,W/X.locationSize,Pe,Me,oe*de,(me+W/X.locationSize*Le)*de,q)}else{if(fe.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)p(X.location+$,fe.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let $=0;$<X.locationSize;$++)m(X.location+$);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let $=0;$<X.locationSize;$++)x(X.location+$,W/X.locationSize,Pe,Me,W*de,W/X.locationSize*$*de,q)}}else if(G!==void 0){const Me=G[j];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(X.location,Me);break;case 3:i.vertexAttrib3fv(X.location,Me);break;case 4:i.vertexAttrib4fv(X.location,Me);break;default:i.vertexAttrib1fv(X.location,Me)}}}}y()}function S(){R();for(const E in n){const T=n[E];for(const P in T){const z=T[P];for(const V in z)u(z[V].object),delete z[V];delete T[P]}delete n[E]}}function w(E){if(n[E.id]===void 0)return;const T=n[E.id];for(const P in T){const z=T[P];for(const V in z)u(z[V].object),delete z[V];delete T[P]}delete n[E.id]}function b(E){for(const T in n){const P=n[T];if(P[E.id]===void 0)continue;const z=P[E.id];for(const V in z)u(z[V].object),delete z[V];delete P[E.id]}}function R(){M(),a=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function dv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function pv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Yn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const R=b===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Mi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==gi&&!R)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function mv(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new dr,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:n,x=y*4;let v=p.clippingState||null;c.value=v,v=u(g,d,x,f);for(let S=0;S!==x;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(h[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function gv(i){let e=new WeakMap;function t(a,o){return o===sl?a.mapping=Xr:o===al&&(a.mapping=qr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===sl||o===al)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Qd(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ws=4,xf=[.125,.215,.35,.446,.526,.582],Fr=20,jc=new mh,_f=new Qe;let Zc=null,Jc=0,Kc=0,$c=!1;const Nr=(1+Math.sqrt(5))/2,bs=1/Nr,yf=[new U(-Nr,bs,0),new U(Nr,bs,0),new U(-bs,0,Nr),new U(bs,0,Nr),new U(0,Nr,-bs),new U(0,Nr,bs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],vv=new U;class Eu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=vv}=s;Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Jc,Kc),this._renderer.xr.enabled=$c,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:$r,format:Yn,colorSpace:Yr,depthBuffer:!1},r=Mf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(s)),this._blurMaterial=_v(s,e,t)}return r}_compileMaterial(e){const t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,jc)}_sceneToCubeUV(e,t,n,r,s){const c=new Xn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(_f),h.toneMapping=Zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new It({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new Nt(new rr,_);let p=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(_f),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const S=this._cubeSize;No(r,v*S,x>2?S:0,S,S),h.setRenderTarget(r),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Xr||e.mapping===qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;No(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,jc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yf[(r-s-1)%yf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Nt(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Fr;m>Fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);const p=[];let y=0;for(let b=0;b<Fr;++b){const R=b/_,M=Math.exp(-R*R/2);p.push(M),b===0?y+=M:b<m&&(y+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[r],S=3*v*(r>x-ws?r-x+ws:0),w=4*(this._cubeSize-v);No(t,S,w,3*v,2*v),c.setRenderTarget(t),c.render(h,jc)}}function xv(i){const e=[],t=[],n=[];let r=i;const s=i-ws+1+xf.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>i-ws?c=xf[a-i+ws-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,R=w>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];y.set(M,_*g*w),x.set(d,m*g*w);const E=[w,w,w,w,w,w];v.set(E,p*g*w)}const S=new Tt;S.setAttribute("position",new Tn(y,_)),S.setAttribute("uv",new Tn(x,m)),S.setAttribute("faceIndex",new Tn(v,p)),e.push(S),r>ws&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mf(i,e,t){const n=new _r(i,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function _v(i,e,t){const n=new Float32Array(Fr),r=new U(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Sf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function bf(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function yv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===sl||c===al,u=c===Xr||c===qr;if(l||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Eu(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Eu(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Mv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ua("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Sv(i,e,t,n){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const S=y[x+0],w=y[x+1],b=y[x+2];d.push(S,w,w,b,b,S)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const S=x+0,w=x+1,b=x+2;d.push(S,w,w,b,b,S)}}else return;const m=new(Gd(d)?$u:Ku)(d,1);m.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function bv(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ev(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function wv(i,e,t){const n=new WeakMap,r=new Vt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let S=o.attributes.position.count*v,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*w*4*h),R=new Zu(b,S,w,h);R.type=gi,R.needsUpdate=!0;const M=v*4;for(let T=0;T<h;T++){const P=p[T],z=y[T],V=x[T],H=S*w*4*T;for(let G=0;G<P.count;G++){const j=G*M;g===!0&&(r.fromBufferAttribute(P,G),b[H+j+0]=r.x,b[H+j+1]=r.y,b[H+j+2]=r.z,b[H+j+3]=0),_===!0&&(r.fromBufferAttribute(z,G),b[H+j+4]=r.x,b[H+j+5]=r.y,b[H+j+6]=r.z,b[H+j+7]=0),m===!0&&(r.fromBufferAttribute(V,G),b[H+j+8]=r.x,b[H+j+9]=r.y,b[H+j+10]=r.z,b[H+j+11]=V.itemSize===4?r.w:1)}}d={count:h,texture:R,size:new xe(S,w)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Tv(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const yp=new ln,Ef=new ih(1,1),Mp=new Zu,Sp=new Yd,bp=new eh,wf=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=wf[r];if(s===void 0&&(s=new Float32Array(r),wf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Av(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function Lv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),un(t,n)}}function Dv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),un(t,n)}}function Uv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),un(t,n)}}function Iv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function Fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function Ov(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function Vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Hv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ef.compareFunction=Yu,s=Ef):s=yp,t.setTexture2D(e||s,r)}function Gv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Sp,r)}function Wv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bp,r)}function Xv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Mp,r)}function qv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Iv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return zv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(i,e){i.uniform1fv(this.addr,e)}function jv(i,e){const t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Zv(i,e){const t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Jv(i,e){const t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Kv(i,e){const t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $v(i,e){const t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qv(i,e){const t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ex(i,e){i.uniform1iv(this.addr,e)}function tx(i,e){i.uniform2iv(this.addr,e)}function nx(i,e){i.uniform3iv(this.addr,e)}function ix(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function sx(i,e){i.uniform2uiv(this.addr,e)}function ax(i,e){i.uniform3uiv(this.addr,e)}function ox(i,e){i.uniform4uiv(this.addr,e)}function lx(i,e,t){const n=this.cache,r=e.length,s=hc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yp,s[a])}function cx(i,e,t){const n=this.cache,r=e.length,s=hc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sp,s[a])}function ux(i,e,t){const n=this.cache,r=e.length,s=hc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bp,s[a])}function hx(i,e,t){const n=this.cache,r=e.length,s=hc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Mp,s[a])}function fx(i){switch(i){case 5126:return Yv;case 35664:return jv;case 35665:return Zv;case 35666:return Jv;case 35674:return Kv;case 35675:return $v;case 35676:return Qv;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return rx;case 36294:return sx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return hx}}class dx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}}class px{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}}class mx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function Pf(i,e){i.seq.push(e),i.map[e.id]=e}function gx(i,e,t){const n=i.name,r=n.length;for(Qc.lastIndex=0;;){const s=Qc.exec(n),a=Qc.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Pf(t,l===void 0?new dx(o,i,e):new px(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new mx(o),Pf(t,h)),t=h}}}class qo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);gx(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Lf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const vx=37297;let xx=0;function _x(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Df=new ct;function yx(i){yt._getMatrix(Df,yt.workingColorSpace,i);const e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Ca:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_x(i.getShaderSource(e),o)}else return s}function Mx(i,e){const t=yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sx(i,e){let t;switch(e){case wd:t="Linear";break;case Td:t="Reinhard";break;case Ad:t="Cineon";break;case Rd:t="ACESFilmic";break;case Pd:t="AgX";break;case Ld:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fo=new U;function bx(){yt.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function wx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fa(i){return i!==""}function If(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(Ax,Cx)}const Rx=new Map;function Cx(i,e){let t=ut[e];if(t===void 0){const n=Rx.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wu(t)}const Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(Px,Lx)}function Lx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Dx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Ux(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xr:case qr:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ix(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qr&&(e="ENVMAP_MODE_REFRACTION"),e}function Nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zu:e="ENVMAP_BLENDING_MULTIPLY";break;case bd:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function Fx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zx(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Dx(t),l=Ux(t),u=Ix(t),h=Nx(t),d=Fx(t),f=Ex(t),g=wx(s),_=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(m=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Mx("linearToOutputTexel",t.outputColorSpace),bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=wu(a),a=If(a,t),a=Nf(a,t),o=wu(o),o=If(o,t),o=Nf(o,t),a=Ff(a),o=Ff(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+a,v=y+p+o,S=Lf(r,r.VERTEX_SHADER,x),w=Lf(r,r.FRAGMENT_SHADER,v);r.attachShader(_,S),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(T){if(i.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(w)||"",H=P.trim(),G=z.trim(),j=V.trim();let X=!0,fe=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,w);else{const Me=Uf(r,S,"vertex"),W=Uf(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+Me+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||j==="")&&(fe=!1);fe&&(T.diagnostics={runnable:X,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(S),r.deleteShader(w),R=new qo(r,_),M=Tx(r,_)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,vx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let Ox=0;class Bx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kx(e),t.set(e,n)),n}}class kx{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}}function Vx(i,e,t,n,r,s,a){const o=new Ju,c=new Bx,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,T,P,z){const V=P.fog,H=z.geometry,G=M.isMeshStandardMaterial?P.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),X=j&&j.mapping===qa?j.image.height:null,fe=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=Me!==void 0?Me.length:0;let te=0;H.morphAttributes.position!==void 0&&(te=1),H.morphAttributes.normal!==void 0&&(te=2),H.morphAttributes.color!==void 0&&(te=3);let _e,Pe,de,q;if(fe){const gt=fi[fe];_e=gt.vertexShader,Pe=gt.fragmentShader}else _e=M.vertexShader,Pe=M.fragmentShader,c.update(M),de=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);const $=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),me=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,tt=!!M.map,Ye=!!M.matcap,D=!!j,st=!!M.aoMap,Ue=!!M.lightMap,he=!!M.bumpMap,ge=!!M.normalMap,nt=!!M.displacementMap,Se=!!M.emissiveMap,Xe=!!M.metalnessMap,At=!!M.roughnessMap,Lt=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,k=M.iridescence>0,Z=M.sheen>0,re=M.transmission>0,J=Lt&&!!M.anisotropyMap,Be=L&&!!M.clearcoatMap,ue=L&&!!M.clearcoatNormalMap,Fe=L&&!!M.clearcoatRoughnessMap,Oe=k&&!!M.iridescenceMap,ce=k&&!!M.iridescenceThicknessMap,ye=Z&&!!M.sheenColorMap,Ge=Z&&!!M.sheenRoughnessMap,ke=!!M.specularMap,be=!!M.specularColorMap,rt=!!M.specularIntensityMap,F=re&&!!M.transmissionMap,se=re&&!!M.thicknessMap,ve=!!M.gradientMap,Ne=!!M.alphaMap,ae=M.alphaTest>0,ee=!!M.alphaHash,Ie=!!M.extensions;let Ke=Zi;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ke=i.toneMapping);const Mt={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:Pe,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Le,batchingColor:Le&&z._colorsTexture!==null,instancing:me,instancingColor:me&&z.instanceColor!==null,instancingMorph:me&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Yr,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:Ye,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:X,aoMap:st,lightMap:Ue,bumpMap:he,normalMap:ge,displacementMap:d&&nt,emissiveMap:Se,normalMapObjectSpace:ge&&M.normalMapType===Nd,normalMapTangentSpace:ge&&M.normalMapType===qu,metalnessMap:Xe,roughnessMap:At,anisotropy:Lt,anisotropyMap:J,clearcoat:L,clearcoatMap:Be,clearcoatNormalMap:ue,clearcoatRoughnessMap:Fe,dispersion:A,iridescence:k,iridescenceMap:Oe,iridescenceThicknessMap:ce,sheen:Z,sheenColorMap:ye,sheenRoughnessMap:Ge,specularMap:ke,specularColorMap:be,specularIntensityMap:rt,transmission:re,transmissionMap:F,thicknessMap:se,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Vr&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ae,alphaHash:ee,combine:M.combine,mapUv:tt&&_(M.map.channel),aoMapUv:st&&_(M.aoMap.channel),lightMapUv:Ue&&_(M.lightMap.channel),bumpMapUv:he&&_(M.bumpMap.channel),normalMapUv:ge&&_(M.normalMap.channel),displacementMapUv:nt&&_(M.displacementMap.channel),emissiveMapUv:Se&&_(M.emissiveMap.channel),metalnessMapUv:Xe&&_(M.metalnessMap.channel),roughnessMapUv:At&&_(M.roughnessMap.channel),anisotropyMapUv:J&&_(M.anisotropyMap.channel),clearcoatMapUv:Be&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(M.sheenRoughnessMap.channel),specularMapUv:ke&&_(M.specularMap.channel),specularColorMapUv:be&&_(M.specularColorMap.channel),specularIntensityMapUv:rt&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:se&&_(M.thicknessMap.channel),alphaMapUv:Ne&&_(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||Lt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(tt||Ne),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:Se&&M.emissiveMap.isVideoTexture===!0&&yt.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===rn,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&M.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)E.push(T),E.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(E,M),x(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const E=g[M.type];let T;if(E){const P=fi[E];T=Kd.clone(P.uniforms)}else T=M.uniforms;return T}function S(M,E){let T;for(let P=0,z=u.length;P<z;P++){const V=u[P];if(V.cacheKey===E){T=V,++T.usedTimes;break}}return T===void 0&&(T=new zx(i,E,M,s),u.push(T)),T}function w(M){if(--M.usedTimes===0){const E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function b(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:R}}function Hx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bf(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function o(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Gx),n.length>1&&n.sort(d||Of),r.length>1&&r.sort(d||Of)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function Wx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Bf,i.set(n,[a])):r>=s.length?(a=new Bf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Qe};break;case"SpotLight":t={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function qx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Yx=0;function jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zx(i){const e=new Xx,t=qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new wt,a=new wt;function o(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,x=0,v=0,S=0,w=0,b=0;l.sort(jx);for(let M=0,E=l.length;M<E;M++){const T=l[M],P=T.color,z=T.intensity,V=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=P.r*z,h+=P.g*z,d+=P.b*z;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],z);b++}else if(T.isDirectionalLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,X=t.get(T);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=G,f++}else if(T.isSpotLight){const G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(P).multiplyScalar(z),G.distance=V,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[_]=G;const j=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,j.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[_]=j.matrix,T.castShadow){const X=t.get(T);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=H,v++}_++}else if(T.isRectAreaLight){const G=e.get(T);G.color.copy(P).multiplyScalar(z),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=G,m++}else if(T.isPointLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){const j=T.shadow,X=t.get(T);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=T.shadow.matrix,x++}n.point[g]=G,g++}else if(T.isHemisphereLight){const G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(z),G.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=b,n.version=Yx++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function kf(i){const e=new Zx(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Jx(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new kf(i),e.set(r,[o])):s>=a.length?(o=new kf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`;function Qx(i,e,t){let n=new ic;const r=new xe,s=new xe,a=new Vt,o=new fp({depthPacking:Id}),c=new dp,l={},u=t.maxTextureSize,h={[Qi]:Yt,[Yt]:Qi,[rn]:rn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Kx,fragmentShader:$x}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Tt;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(w,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ii),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const z=p!==Ri&&this.type===Ri,V=p===Ri&&this.type!==Ri;for(let H=0,G=w.length;H<G;H++){const j=w[H],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const fe=X.getFrameExtents();if(r.multiply(fe),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/fe.x),r.x=s.x*fe.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/fe.y),r.y=s.y*fe.y,X.mapSize.y=s.y)),X.map===null||z===!0||V===!0){const W=this.type!==Ri?{minFilter:Nn,magFilter:Nn}:{};X.map!==null&&X.map.dispose(),X.map=new _r(r.x,r.y,W),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const Me=X.getViewportCount();for(let W=0;W<Me;W++){const te=X.getViewport(W);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),P.viewport(a),X.updateMatrices(j,W),n=X.getFrustum(),v(b,R,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Ri&&y(X,R),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,E,T)};function y(w,b){const R=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _r(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,R,f,_,null)}function x(w,b,R,M){let E=null;const T=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)E=T;else if(E=R.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const P=E.uuid,z=b.uuid;let V=l[P];V===void 0&&(V={},l[P]=V);let H=V[z];H===void 0&&(H=E.clone(),V[z]=H,b.addEventListener("dispose",S)),E=H}if(E.visible=b.visible,E.wireframe=b.wireframe,M===Ri?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:h[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=i.properties.get(E);P.light=R}return E}function v(w,b,R,M,E){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const z=e.update(w),V=w.material;if(Array.isArray(V)){const H=z.groups;for(let G=0,j=H.length;G<j;G++){const X=H[G],fe=V[X.materialIndex];if(fe&&fe.visible){const Me=x(w,fe,M,E);w.onBeforeShadow(i,w,b,R,z,Me,X),i.renderBufferDirect(R,null,z,Me,w,X),w.onAfterShadow(i,w,b,R,z,Me,X)}}}else if(V.visible){const H=x(w,V,M,E);w.onBeforeShadow(i,w,b,R,z,H,null),i.renderBufferDirect(R,null,z,H,w,null),w.onAfterShadow(i,w,b,R,z,H,null)}}const P=w.children;for(let z=0,V=P.length;z<V;z++)v(P[z],b,R,M,E)}function S(w){w.target.removeEventListener("dispose",S);for(const R in l){const M=l[R],E=w.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const e_={[Qo]:Aa,[el]:il,[tl]:rl,[vr]:nl,[Aa]:Qo,[il]:el,[rl]:tl,[nl]:vr};function t_(i,e){function t(){let F=!1;const se=new Vt;let ve=null;const Ne=new Vt(0,0,0,0);return{setMask:function(ae){ve!==ae&&!F&&(i.colorMask(ae,ae,ae,ae),ve=ae)},setLocked:function(ae){F=ae},setClear:function(ae,ee,Ie,Ke,Mt){Mt===!0&&(ae*=Ke,ee*=Ke,Ie*=Ke),se.set(ae,ee,Ie,Ke),Ne.equals(se)===!1&&(i.clearColor(ae,ee,Ie,Ke),Ne.copy(se))},reset:function(){F=!1,ve=null,Ne.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,ve=null,Ne=null,ae=null;return{setReversed:function(ee){if(se!==ee){const Ie=e.get("EXT_clip_control");ee?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),se=ee;const Ke=ae;ae=null,this.setClear(Ke)}},getReversed:function(){return se},setTest:function(ee){ee?$(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ee){ve!==ee&&!F&&(i.depthMask(ee),ve=ee)},setFunc:function(ee){if(se&&(ee=e_[ee]),Ne!==ee){switch(ee){case Qo:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=ee}},setLocked:function(ee){F=ee},setClear:function(ee){ae!==ee&&(se&&(ee=1-ee),i.clearDepth(ee),ae=ee)},reset:function(){F=!1,ve=null,Ne=null,ae=null,se=!1}}}function r(){let F=!1,se=null,ve=null,Ne=null,ae=null,ee=null,Ie=null,Ke=null,Mt=null;return{setTest:function(gt){F||(gt?$(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(gt){se!==gt&&!F&&(i.stencilMask(gt),se=gt)},setFunc:function(gt,Bn,kn){(ve!==gt||Ne!==Bn||ae!==kn)&&(i.stencilFunc(gt,Bn,kn),ve=gt,Ne=Bn,ae=kn)},setOp:function(gt,Bn,kn){(ee!==gt||Ie!==Bn||Ke!==kn)&&(i.stencilOp(gt,Bn,kn),ee=gt,Ie=Bn,Ke=kn)},setLocked:function(gt){F=gt},setClear:function(gt){Mt!==gt&&(i.clearStencil(gt),Mt=gt)},reset:function(){F=!1,se=null,ve=null,Ne=null,ae=null,ee=null,Ie=null,Ke=null,Mt=null}}}const s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,S=null,w=null,b=new Qe(0,0,0),R=0,M=!1,E=null,T=null,P=null,z=null,V=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let fe=null,Me={};const W=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),_e=new Vt().fromArray(W),Pe=new Vt().fromArray(te);function de(F,se,ve,Ne){const ae=new Uint8Array(4),ee=i.createTexture();i.bindTexture(F,ee),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ve;Ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(se+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ee}const q={};q[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(vr),he(!1),ge(pu),$(i.CULL_FACE),st(Ii);function $(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function oe(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function me(F,se){return h[F]!==se?(i.bindFramebuffer(F,se),h[F]=se,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Le(F,se){let ve=f,Ne=!1;if(F){ve=d.get(se),ve===void 0&&(ve=[],d.set(se,ve));const ae=F.textures;if(ve.length!==ae.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Ie=ae.length;ee<Ie;ee++)ve[ee]=i.COLOR_ATTACHMENT0+ee;ve.length=ae.length,Ne=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(ve)}function tt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const Ye={[pr]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Ye[cd]=i.MIN,Ye[ud]=i.MAX;const D={[hd]:i.ZERO,[Fu]:i.ONE,[fd]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function st(F,se,ve,Ne,ae,ee,Ie,Ke,Mt,gt){if(F===Ii){_===!0&&(oe(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),F!==Nu){if(F!==m||gt!==M){if((p!==pr||v!==pr)&&(i.blendEquation(i.FUNC_ADD),p=pr,v=pr),gt)switch(F){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,S=null,w=null,b.set(0,0,0),R=0,m=F,M=gt}return}ae=ae||se,ee=ee||ve,Ie=Ie||Ne,(se!==p||ae!==v)&&(i.blendEquationSeparate(Ye[se],Ye[ae]),p=se,v=ae),(ve!==y||Ne!==x||ee!==S||Ie!==w)&&(i.blendFuncSeparate(D[ve],D[Ne],D[ee],D[Ie]),y=ve,x=Ne,S=ee,w=Ie),(Ke.equals(b)===!1||Mt!==R)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Mt),b.copy(Ke),R=Mt),m=F,M=!1}function Ue(F,se){F.side===rn?oe(i.CULL_FACE):$(i.CULL_FACE);let ve=F.side===Yt;se&&(ve=!ve),he(ve),F.blending===Vr&&F.transparent===!1?st(Ii):st(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ne=F.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function ge(F){F!==rd?($(i.CULL_FACE),F!==T&&(F===pu?i.cullFace(i.BACK):F===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),T=F}function nt(F){F!==P&&(G&&i.lineWidth(F),P=F)}function Se(F,se,ve){F?($(i.POLYGON_OFFSET_FILL),(z!==se||V!==ve)&&(i.polygonOffset(se,ve),z=se,V=ve)):oe(i.POLYGON_OFFSET_FILL)}function Xe(F){F?$(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function At(F){F===void 0&&(F=i.TEXTURE0+H-1),fe!==F&&(i.activeTexture(F),fe=F)}function Lt(F,se,ve){ve===void 0&&(fe===null?ve=i.TEXTURE0+H-1:ve=fe);let Ne=Me[ve];Ne===void 0&&(Ne={type:void 0,texture:void 0},Me[ve]=Ne),(Ne.type!==F||Ne.texture!==se)&&(fe!==ve&&(i.activeTexture(ve),fe=ve),i.bindTexture(F,se||q[F]),Ne.type=F,Ne.texture=se)}function L(){const F=Me[fe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(F){_e.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),_e.copy(F))}function Ge(F){Pe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Pe.copy(F))}function ke(F,se){let ve=l.get(se);ve===void 0&&(ve=new WeakMap,l.set(se,ve));let Ne=ve.get(F);Ne===void 0&&(Ne=i.getUniformBlockIndex(se,F.name),ve.set(F,Ne))}function be(F,se){const Ne=l.get(se).get(F);c.get(se)!==Ne&&(i.uniformBlockBinding(se,Ne,F.__bindingPointIndex),c.set(se,Ne))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},fe=null,Me={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,S=null,w=null,b=new Qe(0,0,0),R=0,M=!1,E=null,T=null,P=null,z=null,V=null,_e.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:oe,bindFramebuffer:me,drawBuffers:Le,useProgram:tt,setBlending:st,setMaterial:Ue,setFlipSided:he,setCullFace:ge,setLineWidth:nt,setPolygonOffset:Se,setScissorTest:Xe,activeTexture:At,bindTexture:Lt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:k,texImage2D:Oe,texImage3D:ce,updateUBOMapping:ke,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:Fe,texSubImage2D:Z,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:Be,scissor:ye,viewport:Ge,reset:rt}}function n_(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return f?new OffscreenCanvas(L,A):Da("canvas")}function _(L,A,k){let Z=1;const re=Lt(L);if((re.width>k||re.height>k)&&(Z=k/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(Z*re.width),Be=Math.floor(Z*re.height);h===void 0&&(h=g(J,Be));const ue=A?g(J,Be):h;return ue.width=J,ue.height=Be,ue.getContext("2d").drawImage(L,0,0,J,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+Be+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,A,k,Z,re=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=A;if(A===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),A===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),A===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),A===i.RGBA){const Be=re?Ca:yt.getTransfer(Z);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Be===Rt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(L,A){let k;return L?A===null||A===xr||A===Us?k=i.DEPTH24_STENCIL8:A===gi?k=i.DEPTH32F_STENCIL8:A===Ds&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xr||A===Us?k=i.DEPTH_COMPONENT24:A===gi?k=i.DEPTH_COMPONENT32F:A===Ds&&(k=i.DEPTH_COMPONENT16),k}function S(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){const A=L.target;A.removeEventListener("dispose",w),R(A),A.isVideoTexture&&u.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),E(A)}function R(L){const A=n.get(L);if(A.__webglInit===void 0)return;const k=L.source,Z=d.get(k);if(Z){const re=Z[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(L),Object.keys(Z).length===0&&d.delete(k)}n.remove(L)}function M(L){const A=n.get(L);i.deleteTexture(A.__webglTexture);const k=L.source,Z=d.get(k);delete Z[A.__cacheKey],a.memory.textures--}function E(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let re=0;re<A.__webglFramebuffer[Z].length;re++)i.deleteFramebuffer(A.__webglFramebuffer[Z][re]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const k=L.textures;for(let Z=0,re=k.length;Z<re;Z++){const J=n.get(k[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(L)}let T=0;function P(){T=0}function z(){const L=T;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),T+=1,L}function V(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function H(L,A){const k=n.get(L);if(L.isVideoTexture&&Xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,L,A);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function G(L,A){const k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){q(k,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function j(L,A){const k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){q(k,L,A);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function X(L,A){const k=n.get(L);if(L.version>0&&k.__version!==L.version){$(k,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}const fe={[er]:i.REPEAT,[mr]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},Me={[Nn]:i.NEAREST,[Dd]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},W={[Fd]:i.NEVER,[Hd]:i.ALWAYS,[zd]:i.LESS,[Yu]:i.LEQUAL,[Od]:i.EQUAL,[Vd]:i.GEQUAL,[Bd]:i.GREATER,[kd]:i.NOTEQUAL};function te(L,A){if(A.type===gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ln||A.magFilter===Go||A.magFilter===ua||A.magFilter===ji||A.minFilter===Ln||A.minFilter===Go||A.minFilter===ua||A.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,fe[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,fe[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,fe[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Me[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Me[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Nn||A.minFilter!==ua&&A.minFilter!==ji||A.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function _e(L,A){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));const Z=A.source;let re=d.get(Z);re===void 0&&(re={},d.set(Z,re));const J=V(A);if(J!==L.__cacheKey){re[J]===void 0&&(re[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),re[J].usedTimes++;const Be=re[L.__cacheKey];Be!==void 0&&(re[L.__cacheKey].usedTimes--,Be.usedTimes===0&&M(A)),L.__cacheKey=J,L.__webglTexture=re[J].texture}return k}function Pe(L,A,k){return Math.floor(Math.floor(L/k)/A)}function de(L,A,k,Z){const J=L.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,k,Z,A.data);else{J.sort((ce,ye)=>ce.start-ye.start);let Be=0;for(let ce=1;ce<J.length;ce++){const ye=J[Be],Ge=J[ce],ke=ye.start+ye.count,be=Pe(Ge.start,A.width,4),rt=Pe(ye.start,A.width,4);Ge.start<=ke+1&&be===rt&&Pe(Ge.start+Ge.count-1,A.width,4)===be?ye.count=Math.max(ye.count,Ge.start+Ge.count-ye.start):(++Be,J[Be]=Ge)}J.length=Be+1;const ue=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ce=0,ye=J.length;ce<ye;ce++){const Ge=J[ce],ke=Math.floor(Ge.start/4),be=Math.ceil(Ge.count/4),rt=ke%A.width,F=Math.floor(ke/A.width),se=be,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,rt,F,se,ve,k,Z,A.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function q(L,A,k){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);const re=_e(L,A),J=A.source;t.bindTexture(Z,L.__webglTexture,i.TEXTURE0+k);const Be=n.get(J);if(J.version!==Be.__version||re===!0){t.activeTexture(i.TEXTURE0+k);const ue=yt.getPrimaries(yt.workingColorSpace),Fe=A.colorSpace===qi?null:yt.getPrimaries(A.colorSpace),Oe=A.colorSpace===qi||ue===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ce=_(A.image,!1,r.maxTextureSize);ce=At(A,ce);const ye=s.convert(A.format,A.colorSpace),Ge=s.convert(A.type);let ke=x(A.internalFormat,ye,Ge,A.colorSpace,A.isVideoTexture);te(Z,A);let be;const rt=A.mipmaps,F=A.isVideoTexture!==!0,se=Be.__version===void 0||re===!0,ve=J.dataReady,Ne=S(A,ce);if(A.isDepthTexture)ke=v(A.format===Ns,A.type),se&&(F?t.texStorage2D(i.TEXTURE_2D,1,ke,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,ke,ce.width,ce.height,0,ye,Ge,null));else if(A.isDataTexture)if(rt.length>0){F&&se&&t.texStorage2D(i.TEXTURE_2D,Ne,ke,rt[0].width,rt[0].height);for(let ae=0,ee=rt.length;ae<ee;ae++)be=rt[ae],F?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,be.width,be.height,ye,Ge,be.data):t.texImage2D(i.TEXTURE_2D,ae,ke,be.width,be.height,0,ye,Ge,be.data);A.generateMipmaps=!1}else F?(se&&t.texStorage2D(i.TEXTURE_2D,Ne,ke,ce.width,ce.height),ve&&de(A,ce,ye,Ge)):t.texImage2D(i.TEXTURE_2D,0,ke,ce.width,ce.height,0,ye,Ge,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ke,rt[0].width,rt[0].height,ce.depth);for(let ae=0,ee=rt.length;ae<ee;ae++)if(be=rt[ae],A.format!==Yn)if(ye!==null)if(F){if(ve)if(A.layerUpdates.size>0){const Ie=vf(be.width,be.height,A.format,A.type);for(const Ke of A.layerUpdates){const Mt=be.data.subarray(Ke*Ie/be.data.BYTES_PER_ELEMENT,(Ke+1)*Ie/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ke,be.width,be.height,1,ye,Mt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,ce.depth,ye,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,ke,be.width,be.height,ce.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,ce.depth,ye,Ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,ke,be.width,be.height,ce.depth,0,ye,Ge,be.data)}else{F&&se&&t.texStorage2D(i.TEXTURE_2D,Ne,ke,rt[0].width,rt[0].height);for(let ae=0,ee=rt.length;ae<ee;ae++)be=rt[ae],A.format!==Yn?ye!==null?F?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,be.width,be.height,ye,Ge,be.data):t.texImage2D(i.TEXTURE_2D,ae,ke,be.width,be.height,0,ye,Ge,be.data)}else if(A.isDataArrayTexture)if(F){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ke,ce.width,ce.height,ce.depth),ve)if(A.layerUpdates.size>0){const ae=vf(ce.width,ce.height,A.format,A.type);for(const ee of A.layerUpdates){const Ie=ce.data.subarray(ee*ae/ce.data.BYTES_PER_ELEMENT,(ee+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,ye,Ge,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,Ge,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ce.width,ce.height,ce.depth,0,ye,Ge,ce.data);else if(A.isData3DTexture)F?(se&&t.texStorage3D(i.TEXTURE_3D,Ne,ke,ce.width,ce.height,ce.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,Ge,ce.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ce.width,ce.height,ce.depth,0,ye,Ge,ce.data);else if(A.isFramebufferTexture){if(se)if(F)t.texStorage2D(i.TEXTURE_2D,Ne,ke,ce.width,ce.height);else{let ae=ce.width,ee=ce.height;for(let Ie=0;Ie<Ne;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,ke,ae,ee,0,ye,Ge,null),ae>>=1,ee>>=1}}else if(rt.length>0){if(F&&se){const ae=Lt(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ke,ae.width,ae.height)}for(let ae=0,ee=rt.length;ae<ee;ae++)be=rt[ae],F?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ye,Ge,be):t.texImage2D(i.TEXTURE_2D,ae,ke,ye,Ge,be);A.generateMipmaps=!1}else if(F){if(se){const ae=Lt(ce);t.texStorage2D(i.TEXTURE_2D,Ne,ke,ae.width,ae.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ge,ce)}else t.texImage2D(i.TEXTURE_2D,0,ke,ye,Ge,ce);m(A)&&p(Z),Be.__version=J.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function $(L,A,k){if(A.image.length!==6)return;const Z=_e(L,A),re=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+k);const J=n.get(re);if(re.version!==J.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);const Be=yt.getPrimaries(yt.workingColorSpace),ue=A.colorSpace===qi?null:yt.getPrimaries(A.colorSpace),Fe=A.colorSpace===qi||Be===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const Oe=A.isCompressedTexture||A.image[0].isCompressedTexture,ce=A.image[0]&&A.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!Oe&&!ce?ye[ee]=_(A.image[ee],!0,r.maxCubemapSize):ye[ee]=ce?A.image[ee].image:A.image[ee],ye[ee]=At(A,ye[ee]);const Ge=ye[0],ke=s.convert(A.format,A.colorSpace),be=s.convert(A.type),rt=x(A.internalFormat,ke,be,A.colorSpace),F=A.isVideoTexture!==!0,se=J.__version===void 0||Z===!0,ve=re.dataReady;let Ne=S(A,Ge);te(i.TEXTURE_CUBE_MAP,A);let ae;if(Oe){F&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,rt,Ge.width,Ge.height);for(let ee=0;ee<6;ee++){ae=ye[ee].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){const Ke=ae[Ie];A.format!==Yn?ke!==null?F?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ke.width,Ke.height,ke,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,rt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,Ke.width,Ke.height,ke,be,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,rt,Ke.width,Ke.height,0,ke,be,Ke.data)}}}else{if(ae=A.mipmaps,F&&se){ae.length>0&&Ne++;const ee=Lt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,rt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){F?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,ke,be,ye[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,ye[ee].width,ye[ee].height,0,ke,be,ye[ee].data);for(let Ie=0;Ie<ae.length;Ie++){const Mt=ae[Ie].image[ee].image;F?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,Mt.width,Mt.height,ke,be,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,rt,Mt.width,Mt.height,0,ke,be,Mt.data)}}else{F?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,be,ye[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,ke,be,ye[ee]);for(let Ie=0;Ie<ae.length;Ie++){const Ke=ae[Ie];F?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,ke,be,Ke.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,rt,ke,be,Ke.image[ee])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),J.__version=re.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function oe(L,A,k,Z,re,J){const Be=s.convert(k.format,k.colorSpace),ue=s.convert(k.type),Fe=x(k.internalFormat,Be,ue,k.colorSpace),Oe=n.get(A),ce=n.get(k);if(ce.__renderTarget=A,!Oe.__hasExternalTextures){const ye=Math.max(1,A.width>>J),Ge=Math.max(1,A.height>>J);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,J,Fe,ye,Ge,A.depth,0,Be,ue,null):t.texImage2D(re,J,Fe,ye,Ge,0,Be,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,re,ce.__webglTexture,0,nt(A)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,re,ce.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){const Z=A.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,J=v(A.stencilBuffer,re),Be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=nt(A);Se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,J,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,J,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,L)}else{const Z=A.textures;for(let re=0;re<Z.length;re++){const J=Z[re],Be=s.convert(J.format,J.colorSpace),ue=s.convert(J.type),Fe=x(J.internalFormat,Be,ue,J.colorSpace),Oe=nt(A);k&&Se(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Fe,A.width,A.height):Se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Fe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);const re=Z.__webglTexture,J=nt(A);if(A.depthTexture.format===Is)Se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(A.depthTexture.format===Ns)Se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function tt(L){const A=n.get(L),k=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){const re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=Z}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?Le(A.__webglFramebuffer[0],L):Le(A.__webglFramebuffer,L)}else if(k){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),me(A.__webglDepthbuffer[Z],L,!1);else{const re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,J)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),me(A.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(L,A,k){const Z=n.get(L);A!==void 0&&oe(Z.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&tt(L)}function D(L){const A=L.texture,k=n.get(L),Z=n.get(A);L.addEventListener("dispose",b);const re=L.textures,J=L.isWebGLCubeRenderTarget===!0,Be=re.length>1;if(Be||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)k.__webglFramebuffer[ue][Fe]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ue=0,Fe=re.length;ue<Fe;ue++){const Oe=n.get(re[ue]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Se(L)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<re.length;ue++){const Fe=re[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);const Oe=s.convert(Fe.format,Fe.colorSpace),ce=s.convert(Fe.type),ye=x(Fe.internalFormat,Oe,ce,Fe.colorSpace,L.isXRRenderTarget===!0),Ge=nt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,ye,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),me(k.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),te(i.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)oe(k.__webglFramebuffer[ue][Fe],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe);else oe(k.__webglFramebuffer[ue],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ue=0,Fe=re.length;ue<Fe;ue++){const Oe=re[ue],ce=n.get(Oe);let ye=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),te(ye,Oe),oe(k.__webglFramebuffer,L,Oe,i.COLOR_ATTACHMENT0+ue,ye,0),m(Oe)&&p(ye)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),te(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)oe(k.__webglFramebuffer[Fe],L,A,i.COLOR_ATTACHMENT0,ue,Fe);else oe(k.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,ue,0);m(A)&&p(ue),t.unbindTexture()}L.depthBuffer&&tt(L)}function st(L){const A=L.textures;for(let k=0,Z=A.length;k<Z;k++){const re=A[k];if(m(re)){const J=y(L),Be=n.get(re).__webglTexture;t.bindTexture(J,Be),p(J),t.unbindTexture()}}}const Ue=[],he=[];function ge(L){if(L.samples>0){if(Se(L)===!1){const A=L.textures,k=L.width,Z=L.height;let re=i.COLOR_BUFFER_BIT;const J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(L),ue=A.length>1;if(ue)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);const Fe=L.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);const ce=n.get(A[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,re,i.NEAREST),c===!0&&(Ue.length=0,he.length=0,Ue.push(i.COLOR_ATTACHMENT0+Oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ue.push(J),he.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);const ce=n.get(A[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function nt(L){return Math.min(r.maxSamples,L.samples)}function Se(L){const A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xe(L){const A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function At(L,A){const k=L.colorSpace,Z=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==Yr&&k!==qi&&(yt.getTransfer(k)===Rt?(Z!==Yn||re!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function Lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Ye,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Se}function Ep(i,e){function t(n,r=qi){let s;const a=yt.getTransfer(r);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===ku)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===va)if(a===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===fl||n===dl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hl||n===fl)return a===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Rl)return a===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Ul||n===Il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`;class s_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new rh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dn({vertexShader:i_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a_ extends Qr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new s_,p={},y=t.getContextAttributes();let x=null,v=null;const S=[],w=[],b=new xe;let R=null;const M=new Xn;M.viewport=new Vt;const E=new Xn;E.viewport=new Vt;const T=[M,E],P=new xp;let z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=S[q];return $===void 0&&($=new Wo,S[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=S[q];return $===void 0&&($=new Wo,S[q]=$),$.getGripSpace()},this.getHand=function(q){let $=S[q];return $===void 0&&($=new Wo,S[q]=$),$.getHandSpace()};function H(q){const $=w.indexOf(q.inputSource);if($===-1)return;const oe=S[$];oe!==void 0&&(oe.update(q.inputSource,q.frame,l||a),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",j);for(let q=0;q<S.length;q++){const $=w[q];$!==null&&(w[q]=null,S[q].disconnect($))}z=null,V=null,m.reset();for(const q in p)delete p[q];e.setRenderTarget(x),f=null,d=null,h=null,r=null,v=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",G),r.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,me=null,Le=null;y.depth&&(Le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Ns:Is,me=y.stencil?Us:xr);const tt={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(tt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new _r(d.textureWidth,d.textureHeight,{format:Yn,type:Mi,depthTexture:new ih(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new _r(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(q){for(let $=0;$<q.removed.length;$++){const oe=q.removed[$],me=w.indexOf(oe);me>=0&&(w[me]=null,S[me].disconnect(oe))}for(let $=0;$<q.added.length;$++){const oe=q.added[$];let me=w.indexOf(oe);if(me===-1){for(let tt=0;tt<S.length;tt++)if(tt>=w.length){w.push(oe),me=tt;break}else if(w[tt]===null){w[tt]=oe,me=tt;break}if(me===-1)break}const Le=S[me];Le&&Le.connect(oe)}}const X=new U,fe=new U;function Me(q,$,oe){X.setFromMatrixPosition($.matrixWorld),fe.setFromMatrixPosition(oe.matrixWorld);const me=X.distanceTo(fe),Le=$.projectionMatrix.elements,tt=oe.projectionMatrix.elements,Ye=Le[14]/(Le[10]-1),D=Le[14]/(Le[10]+1),st=(Le[9]+1)/Le[5],Ue=(Le[9]-1)/Le[5],he=(Le[8]-1)/Le[0],ge=(tt[8]+1)/tt[0],nt=Ye*he,Se=Ye*ge,Xe=me/(-he+ge),At=Xe*-he;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(At),q.translateZ(Xe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Le[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Lt=Ye+Xe,L=D+Xe,A=nt-At,k=Se+(me-At),Z=st*D/L*Lt,re=Ue*D/L*Lt;q.projectionMatrix.makePerspective(A,k,Z,re,Lt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function W(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let $=q.near,oe=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),P.near=E.near=M.near=$,P.far=E.far=M.far=oe,(z!==P.near||V!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,V=P.far),P.layers.mask=q.layers.mask|6,M.layers.mask=P.layers.mask&3,E.layers.mask=P.layers.mask&5;const me=q.parent,Le=P.cameras;W(P,me);for(let tt=0;tt<Le.length;tt++)W(Le[tt],me);Le.length===2?Me(P,M,E):P.projectionMatrix.copy(M.projectionMatrix),te(q,P,me)};function te(q,$,oe){oe===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=La*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(q){return p[q]};let _e=null;function Pe(q,$){if(u=$.getViewerPose(l||a),g=$,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let me=!1;oe.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let D=0;D<oe.length;D++){const st=oe[D];let Ue=null;if(f!==null)Ue=f.getViewport(st);else{const ge=h.getViewSubImage(d,st);Ue=ge.viewport,D===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let he=T[D];he===void 0&&(he=new Xn,he.layers.enable(D),he.viewport=new Vt,T[D]=he),he.matrix.fromArray(st.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(st.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),D===0&&(P.matrix.copy(he.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(he)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const D=h.getDepthInformation(oe[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<oe.length;D++){const st=oe[D].camera;if(st){let Ue=p[st];Ue||(Ue=new rh,p[st]=Ue);const he=h.getCameraImage(st);Ue.sourceTexture=he}}}}for(let oe=0;oe<S.length;oe++){const me=w[oe],Le=S[oe];me!==null&&Le!==void 0&&Le.update(me,$,l||a)}_e&&_e(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const de=new _p;de.setAnimationLoop(Pe),this.setAnimationLoop=function(q){_e=q},this.dispose=function(){}}}const Pr=new An,o_=new wt;function l_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,Pr.copy(v),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(Pr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function c_(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",m));const S=x.program;n.updateUBOMapping(y,S);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function u(y){const x=h();y.__bindingPointIndex=x;const v=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=r[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,b=v.length;w<b;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,E=R.length;M<E;M++){const T=R[M];if(f(T,w,M,S)===!0){const P=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let H=0;H<z.length;H++){const G=z[H],j=_(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,P+V,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,v,S){const w=y.value,b=x+"_"+v;if(S[b]===void 0)return typeof w=="number"||typeof w=="boolean"?S[b]=w:S[b]=w.clone(),!0;{const R=S[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[b]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const x=y.uniforms;let v=0;const S=16;for(let b=0,R=x.length;b<R;b++){const M=Array.isArray(x[b])?x[b]:[x[b]];for(let E=0,T=M.length;E<T;E++){const P=M[E],z=Array.isArray(P.value)?P.value:[P.value];for(let V=0,H=z.length;V<H;V++){const G=z[V],j=_(G),X=v%S,fe=X%j.boundary,Me=X+fe;v+=fe,Me!==0&&S-Me<j.storage&&(v+=S-Me),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=j.storage}}}const w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}class wp{constructor(e={}){const{canvas:t=Wd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=bn;let w=0,b=0,R=null,M=-1,E=null;const T=new Vt,P=new Vt;let z=null;const V=new Qe(0);let H=0,G=t.width,j=t.height,X=1,fe=null,Me=null;const W=new Vt(0,0,G,j),te=new Vt(0,0,G,j);let _e=!1;const Pe=new ic;let de=!1,q=!1;const $=new wt,oe=new U,me=new Vt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Ye(){return R===null?X:1}let D=n;function st(C,I){return t.getContext(C,I)}try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){const I="webgl2";if(D=st(I,C),D===null)throw st(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ue,he,ge,nt,Se,Xe,At,Lt,L,A,k,Z,re,J,Be,ue,Fe,Oe,ce,ye,Ge,ke,be,rt;function F(){Ue=new Mv(D),Ue.init(),ke=new Ep(D,Ue),he=new pv(D,Ue,e,ke),ge=new t_(D,Ue),he.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),nt=new Ev(D),Se=new Hx,Xe=new n_(D,Ue,ge,Se,he,ke,nt),At=new gv(v),Lt=new yv(v),L=new P0(D),be=new fv(D,L),A=new Sv(D,L,nt,be),k=new Tv(D,A,L,nt),ce=new wv(D,he,Xe),ue=new mv(Se),Z=new Vx(v,At,Lt,Ue,he,be,ue),re=new l_(v,Se),J=new Wx,Be=new Jx(Ue),Oe=new hv(v,At,Lt,ge,k,f,c),Fe=new Qx(v,k,he),rt=new c_(D,nt,he,ge),ye=new dv(D,Ue,nt),Ge=new bv(D,Ue,nt),nt.programs=Z.programs,v.capabilities=he,v.extensions=Ue,v.properties=Se,v.renderLists=J,v.shadowMap=Fe,v.state=ge,v.info=nt}F();const se=new a_(v,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(G,j,!1))},this.getSize=function(C){return C.set(G,j)},this.setSize=function(C,I,O=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,j=I,t.width=Math.floor(C*X),t.height=Math.floor(I*X),O===!0&&(t.style.width=C+"px",t.style.height=I+"px"),this.setViewport(0,0,C,I)},this.getDrawingBufferSize=function(C){return C.set(G*X,j*X).floor()},this.setDrawingBufferSize=function(C,I,O){G=C,j=I,X=O,t.width=Math.floor(C*O),t.height=Math.floor(I*O),this.setViewport(0,0,C,I)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,I,O,B){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,I,O,B),ge.viewport(T.copy(W).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(te)},this.setScissor=function(C,I,O,B){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,I,O,B),ge.scissor(P.copy(te).multiplyScalar(X).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(C){ge.setScissorTest(_e=C)},this.setOpaqueSort=function(C){fe=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,I=!0,O=!0){let B=0;if(C){let N=!1;if(R!==null){const ne=R.texture.format;N=ne===Ql||ne===$l||ne===Kl}if(N){const ne=R.texture.type,le=ne===Mi||ne===xr||ne===Ds||ne===Us||ne===Zl||ne===Jl,Te=Oe.getClearColor(),Ae=Oe.getClearAlpha(),je=Te.r,$e=Te.g,Ve=Te.b;le?(g[0]=je,g[1]=$e,g[2]=Ve,g[3]=Ae,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=je,_[1]=$e,_[2]=Ve,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else B|=D.COLOR_BUFFER_BIT}I&&(B|=D.DEPTH_BUFFER_BIT),O&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Oe.dispose(),J.dispose(),Be.dispose(),Se.dispose(),At.dispose(),Lt.dispose(),k.dispose(),be.dispose(),rt.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",kn),se.removeEventListener("sessionend",ts),Kn.stop()};function ve(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const C=nt.autoReset,I=Fe.enabled,O=Fe.autoUpdate,B=Fe.needsUpdate,N=Fe.type;F(),nt.autoReset=C,Fe.enabled=I,Fe.autoUpdate=O,Fe.needsUpdate=B,Fe.type=N}function ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){const I=C.target;I.removeEventListener("dispose",ee),Ie(I)}function Ie(C){Ke(C),Se.remove(C)}function Ke(C){const I=Se.get(C).programs;I!==void 0&&(I.forEach(function(O){Z.releaseProgram(O)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,I,O,B,N,ne){I===null&&(I=Le);const le=N.isMesh&&N.matrixWorld.determinant()<0,Te=De(C,I,O,B,N);ge.setMaterial(B,le);let Ae=O.index,je=1;if(B.wireframe===!0){if(Ae=A.getWireframeAttribute(O),Ae===void 0)return;je=2}const $e=O.drawRange,Ve=O.attributes.position;let ft=$e.start*je,St=($e.start+$e.count)*je;ne!==null&&(ft=Math.max(ft,ne.start*je),St=Math.min(St,(ne.start+ne.count)*je)),Ae!==null?(ft=Math.max(ft,0),St=Math.min(St,Ae.count)):Ve!=null&&(ft=Math.max(ft,0),St=Math.min(St,Ve.count));const Dt=St-ft;if(Dt<0||Dt===1/0)return;be.setup(N,B,Te,O,Ae);let Et,_t=ye;if(Ae!==null&&(Et=L.get(Ae),_t=Ge,_t.setIndex(Et)),N.isMesh)B.wireframe===!0?(ge.setLineWidth(B.wireframeLinewidth*Ye()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(N.isLine){let Ze=B.linewidth;Ze===void 0&&(Ze=1),ge.setLineWidth(Ze*Ye()),N.isLineSegments?_t.setMode(D.LINES):N.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else N.isPoints?_t.setMode(D.POINTS):N.isSprite&&_t.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))_t.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ze=N._multiDrawStarts,Bt=N._multiDrawCounts,mt=N._multiDrawCount,sn=Ae?L.get(Ae).bytesPerElement:1,_n=Se.get(B).currentProgram.getUniforms();for(let hn=0;hn<mt;hn++)_n.setValue(D,"_gl_DrawID",hn),_t.render(Ze[hn]/sn,Bt[hn])}else if(N.isInstancedMesh)_t.renderInstances(ft,Dt,N.count);else if(O.isInstancedBufferGeometry){const Ze=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Bt=Math.min(O.instanceCount,Ze);_t.renderInstances(ft,Dt,Bt)}else _t.render(ft,Dt)};function Mt(C,I,O){C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=Yt,C.needsUpdate=!0,is(C,I,O),C.side=Qi,C.needsUpdate=!0,is(C,I,O),C.side=rn):is(C,I,O)}this.compile=function(C,I,O=null){O===null&&(O=C),p=Be.get(O),p.init(I),x.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),C!==O&&C.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const B=new Set;return C.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ne=N.material;if(ne)if(Array.isArray(ne))for(let le=0;le<ne.length;le++){const Te=ne[le];Mt(Te,O,N),B.add(Te)}else Mt(ne,O,N),B.add(ne)}),p=x.pop(),B},this.compileAsync=function(C,I,O=null){const B=this.compile(C,I,O);return new Promise(N=>{function ne(){if(B.forEach(function(le){Se.get(le).currentProgram.isReady()&&B.delete(le)}),B.size===0){N(C);return}setTimeout(ne,10)}Ue.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let gt=null;function Bn(C){gt&&gt(C)}function kn(){Kn.stop()}function ts(){Kn.start()}const Kn=new _p;Kn.setAnimationLoop(Bn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(C){gt=C,se.setAnimationLoop(C),C===null?Kn.stop():Kn.start()},se.addEventListener("sessionstart",kn),se.addEventListener("sessionend",ts),this.render=function(C,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(I),I=se.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,I,R),p=Be.get(C,x.length),p.init(I),x.push(p),$.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Pe.setFromProjectionMatrix($,vi,I.reversedDepth),q=this.localClippingEnabled,de=ue.init(this.clippingPlanes,q),m=J.get(C,y.length),m.init(),y.push(m),se.enabled===!0&&se.isPresenting===!0){const ne=v.xr.getDepthSensingMesh();ne!==null&&sr(ne,I,-1/0,v.sortObjects)}sr(C,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(fe,Me),tt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,tt&&Oe.addToRenderList(m,C),this.info.render.frame++,de===!0&&ue.beginShadows();const O=p.state.shadowsArray;Fe.render(O,C,I),de===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,N=m.transmissive;if(p.setupLights(),I.isArrayCamera){const ne=I.cameras;if(N.length>0)for(let le=0,Te=ne.length;le<Te;le++){const Ae=ne[le];ns(B,N,C,Ae)}tt&&Oe.render(C);for(let le=0,Te=ne.length;le<Te;le++){const Ae=ne[le];io(m,C,Ae,Ae.viewport)}}else N.length>0&&ns(B,N,C,I),tt&&Oe.render(C),io(m,C,I);R!==null&&b===0&&(Xe.updateMultisampleRenderTarget(R),Xe.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,I),be.resetDefaultState(),M=-1,E=null,x.pop(),x.length>0?(p=x[x.length-1],de===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sr(C,I,O,B){if(C.visible===!1)return;if(C.layers.test(I.layers)){if(C.isGroup)O=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(I);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Pe.intersectsSprite(C)){B&&me.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);const le=k.update(C),Te=C.material;Te.visible&&m.push(C,le,Te,O,me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Pe.intersectsObject(C))){const le=k.update(C),Te=C.material;if(B&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),me.copy(C.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),me.copy(le.boundingSphere.center)),me.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Te)){const Ae=le.groups;for(let je=0,$e=Ae.length;je<$e;je++){const Ve=Ae[je],ft=Te[Ve.materialIndex];ft&&ft.visible&&m.push(C,le,ft,O,me.z,Ve)}}else Te.visible&&m.push(C,le,Te,O,me.z,null)}}const ne=C.children;for(let le=0,Te=ne.length;le<Te;le++)sr(ne[le],I,O,B)}function io(C,I,O,B){const N=C.opaque,ne=C.transmissive,le=C.transparent;p.setupLightsView(O),de===!0&&ue.setGlobalState(v.clippingPlanes,O),B&&ge.viewport(T.copy(B)),N.length>0&&oi(N,I,O),ne.length>0&&oi(ne,I,O),le.length>0&&oi(le,I,O),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ns(C,I,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new _r(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?$r:Mi,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const ne=p.state.transmissionRenderTarget[B.id],le=B.viewport||T;ne.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);const Te=v.getRenderTarget(),Ae=v.getActiveCubeFace(),je=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(V),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Oe.render(O);const $e=v.toneMapping;v.toneMapping=Zi;const Ve=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),de===!0&&ue.setGlobalState(v.clippingPlanes,B),oi(C,O,B),Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let St=0,Dt=I.length;St<Dt;St++){const Et=I[St],_t=Et.object,Ze=Et.geometry,Bt=Et.material,mt=Et.group;if(Bt.side===rn&&_t.layers.test(B.layers)){const sn=Bt.side;Bt.side=Yt,Bt.needsUpdate=!0,Bi(_t,O,B,Ze,Bt,mt),Bt.side=sn,Bt.needsUpdate=!0,ft=!0}}ft===!0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne))}v.setRenderTarget(Te,Ae,je),v.setClearColor(V,H),Ve!==void 0&&(B.viewport=Ve),v.toneMapping=$e}function oi(C,I,O){const B=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ne=C.length;N<ne;N++){const le=C[N],Te=le.object,Ae=le.geometry,je=le.group;let $e=le.material;$e.allowOverride===!0&&B!==null&&($e=B),Te.layers.test(O.layers)&&Bi(Te,I,O,Ae,$e,je)}}function Bi(C,I,O,B,N,ne){C.onBeforeRender(v,I,O,B,N,ne),C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),N.onBeforeRender(v,I,O,B,C,ne),N.transparent===!0&&N.side===rn&&N.forceSinglePass===!1?(N.side=Yt,N.needsUpdate=!0,v.renderBufferDirect(O,I,B,N,C,ne),N.side=Qi,N.needsUpdate=!0,v.renderBufferDirect(O,I,B,N,C,ne),N.side=rn):v.renderBufferDirect(O,I,B,N,C,ne),C.onAfterRender(v,I,O,B,N,ne)}function is(C,I,O){I.isScene!==!0&&(I=Le);const B=Se.get(C),N=p.state.lights,ne=p.state.shadowsArray,le=N.state.version,Te=Z.getParameters(C,N.state,ne,I,O),Ae=Z.getProgramCacheKey(Te);let je=B.programs;B.environment=C.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(C.isMeshStandardMaterial?Lt:At).get(C.envMap||B.environment),B.envMapRotation=B.environment!==null&&C.envMap===null?I.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",ee),je=new Map,B.programs=je);let $e=je.get(Ae);if($e!==void 0){if(B.currentProgram===$e&&B.lightsStateVersion===le)return Re(C,Te),$e}else Te.uniforms=Z.getUniforms(C),C.onBeforeCompile(Te,v),$e=Z.acquireProgram(Te,Ae),je.set(Ae,$e),B.uniforms=Te.uniforms;const Ve=B.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=ue.uniform),Re(C,Te),B.needsLights=K(C),B.lightsStateVersion=le,B.needsLights&&(Ve.ambientLightColor.value=N.state.ambient,Ve.lightProbe.value=N.state.probe,Ve.directionalLights.value=N.state.directional,Ve.directionalLightShadows.value=N.state.directionalShadow,Ve.spotLights.value=N.state.spot,Ve.spotLightShadows.value=N.state.spotShadow,Ve.rectAreaLights.value=N.state.rectArea,Ve.ltc_1.value=N.state.rectAreaLTC1,Ve.ltc_2.value=N.state.rectAreaLTC2,Ve.pointLights.value=N.state.point,Ve.pointLightShadows.value=N.state.pointShadow,Ve.hemisphereLights.value=N.state.hemi,Ve.directionalShadowMap.value=N.state.directionalShadowMap,Ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ve.spotShadowMap.value=N.state.spotShadowMap,Ve.spotLightMatrix.value=N.state.spotLightMatrix,Ve.spotLightMap.value=N.state.spotLightMap,Ve.pointShadowMap.value=N.state.pointShadowMap,Ve.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=$e,B.uniformsList=null,$e}function ro(C){if(C.uniformsList===null){const I=C.currentProgram.getUniforms();C.uniformsList=qo.seqWithValue(I.seq,C.uniforms)}return C.uniformsList}function Re(C,I){const O=Se.get(C);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function De(C,I,O,B,N){I.isScene!==!0&&(I=Le),Xe.resetTextureUnits();const ne=I.fog,le=B.isMeshStandardMaterial?I.environment:null,Te=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yr,Ae=(B.isMeshStandardMaterial?Lt:At).get(B.envMap||le),je=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,$e=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ve=!!O.morphAttributes.position,ft=!!O.morphAttributes.normal,St=!!O.morphAttributes.color;let Dt=Zi;B.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Dt=v.toneMapping);const Et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_t=Et!==void 0?Et.length:0,Ze=Se.get(B),Bt=p.state.lights;if(de===!0&&(q===!0||C!==E)){const fn=C===E&&B.id===M;ue.setState(B,C,fn)}let mt=!1;B.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Bt.state.version||Ze.outputColorSpace!==Te||N.isBatchedMesh&&Ze.batching===!1||!N.isBatchedMesh&&Ze.batching===!0||N.isBatchedMesh&&Ze.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ze.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ze.instancing===!1||!N.isInstancedMesh&&Ze.instancing===!0||N.isSkinnedMesh&&Ze.skinning===!1||!N.isSkinnedMesh&&Ze.skinning===!0||N.isInstancedMesh&&Ze.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ze.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ze.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ze.instancingMorph===!1&&N.morphTexture!==null||Ze.envMap!==Ae||B.fog===!0&&Ze.fog!==ne||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ue.numPlanes||Ze.numIntersection!==ue.numIntersection)||Ze.vertexAlphas!==je||Ze.vertexTangents!==$e||Ze.morphTargets!==Ve||Ze.morphNormals!==ft||Ze.morphColors!==St||Ze.toneMapping!==Dt||Ze.morphTargetsCount!==_t)&&(mt=!0):(mt=!0,Ze.__version=B.version);let sn=Ze.currentProgram;mt===!0&&(sn=is(B,I,N));let _n=!1,hn=!1,ar=!1;const Ut=sn.getUniforms(),gn=Ze.uniforms;if(ge.useProgram(sn.program)&&(_n=!0,hn=!0,ar=!0),B.id!==M&&(M=B.id,hn=!0),_n||E!==C){ge.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ut.setValue(D,"projectionMatrix",C.projectionMatrix),Ut.setValue(D,"viewMatrix",C.matrixWorldInverse);const yn=Ut.map.cameraPosition;yn!==void 0&&yn.setValue(D,oe.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&Ut.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ut.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,hn=!0,ar=!0)}if(N.isSkinnedMesh){Ut.setOptional(D,N,"bindMatrix"),Ut.setOptional(D,N,"bindMatrixInverse");const fn=N.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ut.setValue(D,"boneTexture",fn.boneTexture,Xe))}N.isBatchedMesh&&(Ut.setOptional(D,N,"batchingTexture"),Ut.setValue(D,"batchingTexture",N._matricesTexture,Xe),Ut.setOptional(D,N,"batchingIdTexture"),Ut.setValue(D,"batchingIdTexture",N._indirectTexture,Xe),Ut.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Ut.setValue(D,"batchingColorTexture",N._colorsTexture,Xe));const Xt=O.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&ce.update(N,O,sn),(hn||Ze.receiveShadow!==N.receiveShadow)&&(Ze.receiveShadow=N.receiveShadow,Ut.setValue(D,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(gn.envMap.value=Ae,gn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(gn.envMapIntensity.value=I.environmentIntensity),hn&&(Ut.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ze.needsLights&&ze(gn,ar),ne&&B.fog===!0&&re.refreshFogUniforms(gn,ne),re.refreshMaterialUniforms(gn,B,X,j,p.state.transmissionRenderTarget[C.id]),qo.upload(D,ro(Ze),gn,Xe)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(qo.upload(D,ro(Ze),gn,Xe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ut.setValue(D,"center",N.center),Ut.setValue(D,"modelViewMatrix",N.modelViewMatrix),Ut.setValue(D,"normalMatrix",N.normalMatrix),Ut.setValue(D,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const fn=B.uniformsGroups;for(let yn=0,rs=fn.length;yn<rs;yn++){const $n=fn[yn];rt.update($n,sn),rt.bind($n,sn)}}return sn}function ze(C,I){C.ambientLightColor.needsUpdate=I,C.lightProbe.needsUpdate=I,C.directionalLights.needsUpdate=I,C.directionalLightShadows.needsUpdate=I,C.pointLights.needsUpdate=I,C.pointLightShadows.needsUpdate=I,C.spotLights.needsUpdate=I,C.spotLightShadows.needsUpdate=I,C.rectAreaLights.needsUpdate=I,C.hemisphereLights.needsUpdate=I}function K(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,I,O){const B=Se.get(C);B.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Se.get(C.texture).__webglTexture=I,Se.get(C.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,I){const O=Se.get(C);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const qe=D.createFramebuffer();this.setRenderTarget=function(C,I=0,O=0){R=C,w=I,b=O;let B=!0,N=null,ne=!1,le=!1;if(C){const Ae=Se.get(C);if(Ae.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(D.FRAMEBUFFER,null),B=!1;else if(Ae.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(Ae.__hasExternalTextures)Xe.rebindTextures(C,Se.get(C.texture).__webglTexture,Se.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ve=C.depthTexture;if(Ae.__boundDepthTexture!==Ve){if(Ve!==null&&Se.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}const je=C.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(le=!0);const $e=Se.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[I])?N=$e[I][O]:N=$e[I],ne=!0):C.samples>0&&Xe.useMultisampledRTT(C)===!1?N=Se.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?N=$e[O]:N=$e,T.copy(C.viewport),P.copy(C.scissor),z=C.scissorTest}else T.copy(W).multiplyScalar(X).floor(),P.copy(te).multiplyScalar(X).floor(),z=_e;if(O!==0&&(N=qe),ge.bindFramebuffer(D.FRAMEBUFFER,N)&&B&&ge.drawBuffers(C,N),ge.viewport(T),ge.scissor(P),ge.setScissorTest(z),ne){const Ae=Se.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,O)}else if(le){const Ae=I;for(let je=0;je<C.textures.length;je++){const $e=Se.get(C.textures[je]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+je,$e.__webglTexture,O,Ae)}}else if(C!==null&&O!==0){const Ae=Se.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,O)}M=-1},this.readRenderTargetPixels=function(C,I,O,B,N,ne,le,Te=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&le!==void 0&&(Ae=Ae[le]),Ae){ge.bindFramebuffer(D.FRAMEBUFFER,Ae);try{const je=C.textures[Te],$e=je.format,Ve=je.type;if(!he.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=C.width-B&&O>=0&&O<=C.height-N&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(I,O,B,N,ke.convert($e),ke.convert(Ve),ne))}finally{const je=R!==null?Se.get(R).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,I,O,B,N,ne,le,Te=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&le!==void 0&&(Ae=Ae[le]),Ae)if(I>=0&&I<=C.width-B&&O>=0&&O<=C.height-N){ge.bindFramebuffer(D.FRAMEBUFFER,Ae);const je=C.textures[Te],$e=je.format,Ve=je.type;if(!he.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.bufferData(D.PIXEL_PACK_BUFFER,ne.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(I,O,B,N,ke.convert($e),ke.convert(Ve),0);const St=R!==null?Se.get(R).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,St);const Dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cm(D,Dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ne),D.deleteBuffer(ft),D.deleteSync(Dt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,I=null,O=0){const B=Math.pow(2,-O),N=Math.floor(C.image.width*B),ne=Math.floor(C.image.height*B),le=I!==null?I.x:0,Te=I!==null?I.y:0;Xe.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,le,Te,N,ne),ge.unbindTexture()};const vt=D.createFramebuffer(),ki=D.createFramebuffer();this.copyTextureToTexture=function(C,I,O=null,B=null,N=0,ne=null){ne===null&&(N!==0?(Ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=N,N=0):ne=0);let le,Te,Ae,je,$e,Ve,ft,St,Dt;const Et=C.isCompressedTexture?C.mipmaps[ne]:C.image;if(O!==null)le=O.max.x-O.min.x,Te=O.max.y-O.min.y,Ae=O.isBox3?O.max.z-O.min.z:1,je=O.min.x,$e=O.min.y,Ve=O.isBox3?O.min.z:0;else{const Xt=Math.pow(2,-N);le=Math.floor(Et.width*Xt),Te=Math.floor(Et.height*Xt),C.isDataArrayTexture?Ae=Et.depth:C.isData3DTexture?Ae=Math.floor(Et.depth*Xt):Ae=1,je=0,$e=0,Ve=0}B!==null?(ft=B.x,St=B.y,Dt=B.z):(ft=0,St=0,Dt=0);const _t=ke.convert(I.format),Ze=ke.convert(I.type);let Bt;I.isData3DTexture?(Xe.setTexture3D(I,0),Bt=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Xe.setTexture2DArray(I,0),Bt=D.TEXTURE_2D_ARRAY):(Xe.setTexture2D(I,0),Bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const mt=D.getParameter(D.UNPACK_ROW_LENGTH),sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_n=D.getParameter(D.UNPACK_SKIP_PIXELS),hn=D.getParameter(D.UNPACK_SKIP_ROWS),ar=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,je),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const Ut=C.isDataArrayTexture||C.isData3DTexture,gn=I.isDataArrayTexture||I.isData3DTexture;if(C.isDepthTexture){const Xt=Se.get(C),fn=Se.get(I),yn=Se.get(Xt.__renderTarget),rs=Se.get(fn.__renderTarget);ge.bindFramebuffer(D.READ_FRAMEBUFFER,yn.__webglFramebuffer),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let $n=0;$n<Ae;$n++)Ut&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(C).__webglTexture,N,Ve+$n),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,ne,Dt+$n)),D.blitFramebuffer(je,$e,le,Te,ft,St,le,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||C.isRenderTargetTexture||Se.has(C)){const Xt=Se.get(C),fn=Se.get(I);ge.bindFramebuffer(D.READ_FRAMEBUFFER,vt),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,ki);for(let yn=0;yn<Ae;yn++)Ut?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,N,Ve+yn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,N),gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,ne,Dt+yn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,ne),N!==0?D.blitFramebuffer(je,$e,le,Te,ft,St,le,Te,D.COLOR_BUFFER_BIT,D.NEAREST):gn?D.copyTexSubImage3D(Bt,ne,ft,St,Dt+yn,je,$e,le,Te):D.copyTexSubImage2D(Bt,ne,ft,St,je,$e,le,Te);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else gn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Bt,ne,ft,St,Dt,le,Te,Ae,_t,Ze,Et.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Bt,ne,ft,St,Dt,le,Te,Ae,_t,Et.data):D.texSubImage3D(Bt,ne,ft,St,Dt,le,Te,Ae,_t,Ze,Et):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ne,ft,St,le,Te,_t,Ze,Et.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ne,ft,St,Et.width,Et.height,_t,Et.data):D.texSubImage2D(D.TEXTURE_2D,ne,ft,St,le,Te,_t,Ze,Et);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_n),D.pixelStorei(D.UNPACK_SKIP_ROWS,hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ar),ne===0&&I.generateMipmaps&&D.generateMipmap(Bt),ge.unbindTexture()},this.initRenderTarget=function(C){Se.get(C).__webglFramebuffer===void 0&&Xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xe.setTextureCube(C,0):C.isData3DTexture?Xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xe.setTexture2DArray(C,0):Xe.setTexture2D(C,0),ge.unbindTexture()},this.resetState=function(){w=0,b=0,R=null,ge.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}const u_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Rd,AddEquation:pr,AddOperation:Ed,AdditiveBlending:Ls,AgXToneMapping:Pd,AlphaFormat:Gu,AlwaysCompare:Hd,AlwaysDepth:Aa,AlwaysStencilFunc:vu,ArcCurve:rp,ArrayCamera:xp,BackSide:Yt,BasicDepthPacking:Ud,Box3:Sr,BoxGeometry:rr,BufferAttribute:Tn,BufferGeometry:Tt,ByteType:Bu,Cache:Xo,Camera:Qu,CanvasTexture:ip,CatmullRomCurve3:Na,CineonToneMapping:Ad,CircleGeometry:Ja,ClampToEdgeWrapping:mr,Color:Qe,ColorManagement:yt,ConeGeometry:ac,ConstantAlphaFactor:Md,ConstantColorFactor:_d,CubeCamera:$d,CubeReflectionMapping:Xr,CubeRefractionMapping:qr,CubeTexture:eh,CubeUVReflectionMapping:qa,CubicBezierCurve:ah,CubicBezierCurve3:sp,CullFaceBack:pu,CullFaceFront:sd,CullFaceNone:rd,Curve:bi,CurvePath:op,CustomBlending:Nu,CustomToneMapping:Cd,CylinderGeometry:Kt,Data3DTexture:Yd,DataArrayTexture:Zu,DataTexture:ja,DataUtils:Zd,DefaultLoadingManager:mp,DepthFormat:Is,DepthStencilFormat:Ns,DepthTexture:ih,DirectionalLight:Bl,DoubleSide:rn,DstAlphaFactor:pd,DstColorFactor:gd,DynamicDrawUsage:jr,EllipseCurve:lc,EqualCompare:Od,EqualDepth:tl,EquirectangularReflectionMapping:sl,EquirectangularRefractionMapping:al,Euler:An,EventDispatcher:Qr,ExternalTexture:rh,Float32BufferAttribute:et,FloatType:gi,FrontSide:Qi,Frustum:ic,GLSL3:xu,GreaterCompare:Bd,GreaterDepth:il,GreaterEqualCompare:Vd,GreaterEqualDepth:nl,Group:Ht,HalfFloatType:$r,HemisphereLight:ph,IcosahedronGeometry:Jr,ImageLoader:gp,ImageUtils:Xd,InstancedBufferAttribute:Fl,InstancedBufferGeometry:vp,InstancedMesh:tr,IntType:jl,InterleavedBuffer:tp,InterleavedBufferAttribute:Ia,KeepStencilOp:Ir,LatheGeometry:Ka,Layers:Ju,LessCompare:zd,LessDepth:el,LessEqualCompare:Yu,LessEqualDepth:vr,Light:dh,Line:nh,LineBasicMaterial:Xs,LineCurve:oh,LineCurve3:ap,LineSegments:rc,LinearFilter:Ln,LinearMipmapLinearFilter:ji,LinearMipmapNearestFilter:Go,LinearSRGBColorSpace:Yr,LinearToneMapping:wd,LinearTransfer:Ca,Loader:uc,LoadingManager:pp,Material:ir,MathUtils:we,Matrix3:ct,Matrix4:wt,MaxEquation:ud,Mesh:Nt,MeshBasicMaterial:It,MeshDepthMaterial:fp,MeshDistanceMaterial:dp,MeshStandardMaterial:en,MinEquation:cd,MirroredRepeatWrapping:Ra,MixOperation:bd,MultiplyBlending:gu,MultiplyOperation:zu,NearestFilter:Nn,NearestMipmapLinearFilter:ua,NearestMipmapNearestFilter:Dd,NeutralToneMapping:Ld,NeverCompare:Fd,NeverDepth:Qo,NoBlending:Ii,NoColorSpace:qi,NoToneMapping:Zi,NormalBlending:Vr,NotEqualCompare:kd,NotEqualDepth:rl,Object3D:Ft,ObjectSpaceNormalMap:Nd,OneFactor:Fu,OneMinusConstantAlphaFactor:Sd,OneMinusConstantColorFactor:yd,OneMinusDstAlphaFactor:md,OneMinusDstColorFactor:vd,OneMinusSrcAlphaFactor:Ta,OneMinusSrcColorFactor:dd,OrthographicCamera:mh,PCFShadowMap:Iu,PCFSoftShadowMap:ad,PMREMGenerator:Eu,Path:Mu,PerspectiveCamera:Xn,Plane:dr,PlaneGeometry:mn,Points:sc,PointsMaterial:Za,PolyhedronGeometry:oc,QuadraticBezierCurve:lh,QuadraticBezierCurve3:ch,Quaternion:On,RED_GREEN_RGTC2_Format:Ul,RED_RGTC1_Format:Ll,REVISION:Yl,RGBADepthPacking:Id,RGBAFormat:Yn,RGBAIntegerFormat:Ql,RGBA_ASTC_10x10_Format:wl,RGBA_ASTC_10x5_Format:Sl,RGBA_ASTC_10x6_Format:bl,RGBA_ASTC_10x8_Format:El,RGBA_ASTC_12x10_Format:Tl,RGBA_ASTC_12x12_Format:Al,RGBA_ASTC_4x4_Format:pl,RGBA_ASTC_5x4_Format:ml,RGBA_ASTC_5x5_Format:gl,RGBA_ASTC_6x5_Format:vl,RGBA_ASTC_6x6_Format:xl,RGBA_ASTC_8x5_Format:_l,RGBA_ASTC_8x6_Format:yl,RGBA_ASTC_8x8_Format:Ml,RGBA_BPTC_Format:Rl,RGBA_ETC2_EAC_Format:dl,RGBA_PVRTC_2BPPV1_Format:ul,RGBA_PVRTC_4BPPV1_Format:cl,RGBA_S3TC_DXT1_Format:ma,RGBA_S3TC_DXT3_Format:ga,RGBA_S3TC_DXT5_Format:va,RGBFormat:Wu,RGB_BPTC_SIGNED_Format:Cl,RGB_BPTC_UNSIGNED_Format:Pl,RGB_ETC1_Format:hl,RGB_ETC2_Format:fl,RGB_PVRTC_2BPPV1_Format:ll,RGB_PVRTC_4BPPV1_Format:ol,RGB_S3TC_DXT1_Format:pa,RGFormat:Xu,RGIntegerFormat:$l,Ray:tc,RedFormat:Ya,RedIntegerFormat:Kl,ReinhardToneMapping:Td,RenderTarget:qd,RepeatWrapping:er,ReverseSubtractEquation:ld,RingGeometry:yr,SIGNED_RED_GREEN_RGTC2_Format:Il,SIGNED_RED_RGTC1_Format:Dl,SRGBColorSpace:bn,SRGBTransfer:Rt,Scene:ep,ShaderChunk:ut,ShaderLib:fi,ShaderMaterial:Dn,Shape:hh,ShapeGeometry:cc,ShapeUtils:As,ShortType:ku,Source:ec,Sphere:br,SphereGeometry:zn,SplineCurve:uh,Sprite:th,SpriteMaterial:nc,SrcAlphaFactor:$o,SrcAlphaSaturateFactor:xd,SrcColorFactor:fd,StaticDrawUsage:Nl,SubtractEquation:od,SubtractiveBlending:mu,TangentSpaceNormalMap:qu,Texture:ln,TextureLoader:fh,TorusGeometry:si,Triangle:qn,TubeGeometry:Os,UVMapping:Ou,Uint16BufferAttribute:Ku,Uint32BufferAttribute:$u,UniformsLib:Ee,UniformsUtils:Kd,UnsignedByteType:Mi,UnsignedInt101111Type:Hu,UnsignedInt248Type:Us,UnsignedInt5999Type:Vu,UnsignedIntType:xr,UnsignedShort4444Type:Zl,UnsignedShort5551Type:Jl,UnsignedShortType:Ds,VSMShadowMap:Ri,Vector2:xe,Vector3:U,Vector4:Vt,WebGLCoordinateSystem:vi,WebGLCubeRenderTarget:Qd,WebGLRenderTarget:_r,WebGLRenderer:wp,WebGLUtils:Ep,WebGPUCoordinateSystem:Pa,WebXRController:Wo,ZeroFactor:hd,createCanvasElement:Wd},Symbol.toStringTag,{value:"Module"}));function h_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new Tt;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Vf(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);const g=Vf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Vf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Tn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){const _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function f_(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let a=0;const o=Object.keys(i.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=o.length;y<x;y++){const v=o[y],S=i.attributes[v];c[v]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const w=i.morphAttributes[v];w&&(l[v]||(l[v]=[]),w.forEach((b,R)=>{const M=new b.array.constructor(b.count*b.itemSize);l[v][R]=new b.constructor(M,b.itemSize,b.normalized)}))}const f=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),m=f*_;for(let y=0;y<s;y++){const x=n?n.getX(y):y;let v="";for(let S=0,w=o.length;S<w;S++){const b=o[S],R=i.getAttribute(b),M=R.itemSize;for(let E=0;E<M;E++)v+=`${~~(R[h[E]](x)*_+m)},`}if(v in t)u.push(t[v]);else{for(let S=0,w=o.length;S<w;S++){const b=o[S],R=i.getAttribute(b),M=i.morphAttributes[b],E=R.itemSize,T=c[b],P=l[b];for(let z=0;z<E;z++){const V=h[z],H=d[z];if(T[H](a,R[V](x)),M)for(let G=0,j=M.length;G<j;G++)P[G][H](a,M[G][V](x))}}t[v]=a,u.push(a),a++}}const p=i.clone();for(const y in i.attributes){const x=c[y];if(p.setAttribute(y,new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),y in l)for(let v=0;v<l[y].length;v++){const S=l[y][v];p.morphAttributes[y][v]=new S.constructor(S.array.slice(0,a*S.itemSize),S.itemSize,S.normalized)}}return p.setIndex(u),p}const sa=new U;function ei(i,e,t,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;sa.copy(e),sa[n]=0,sa.normalize();const l=.5*a/(a+o),u=1-sa.angleTo(i)/c;return Math.sign(sa[t])===1?u*l:o/(a+o)+l+l*(1-u)}class vh extends rr{constructor(e=1,t=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new U,l=new U,u=new U(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new U,m=.5/a;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*s,h[p+1]=u.y*Math.sign(c.y)+l.y*s,h[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[y+0]=ei(_,l,"z","y",s,n),f[y+1]=1-ei(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),f[y+0]=1-ei(_,l,"z","y",s,n),f[y+1]=1-ei(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),f[y+0]=1-ei(_,l,"x","z",s,e),f[y+1]=ei(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),f[y+0]=1-ei(_,l,"x","z",s,e),f[y+1]=1-ei(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),f[y+0]=1-ei(_,l,"x","y",s,e),f[y+1]=1-ei(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),f[y+0]=ei(_,l,"x","y",s,e),f[y+1]=1-ei(_,l,"y","x",s,t);break}}static fromJSON(e){return new vh(e.width,e.height,e.depth,e.segments,e.radius)}}const Y=(...i)=>new U(...i),Yo=1495978707e-1,zt=946073e7,Ba=299792.458,wn=44e5,xh=i=>wn*i**.43,Qt=[],ie={},kl=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let $a=0;function bt(i,e,t,n,r,s,a=3.05){const o={id:i,name:e,kind:t,r:n,p:r,info:s,section:$a,view:a,delta:Y()};return Qt.push(o),ie[i]=o,r}bt("station","天宫空间站","空间站",.022,Y(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Tp=bt("earth","地球","行星",6371,Y(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");bt("moon","月球","卫星",1737,Tp.clone().add(Y(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");$a++;const Ap=bt("sun","太阳","恒星",696340,Tp.clone().add(Y(-.48,0,-1).setLength(wn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Jn(i,e,t=0){return Y(Math.cos(e),t,Math.sin(e)).setLength(xh(i)).add(Ap)}bt("mercury","水星","行星",2440,Jn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");bt("venus","金星","行星",6052,Jn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");bt("mars","火星","行星",3390,Jn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");bt("belt","小行星带","岩石群",.6,Jn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const fc=bt("jupiter","木星","行星",69911,Jn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),d_=bt("saturn","土星","行星",58232,Jn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);bt("uranus","天王星","行星",25362,Jn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");bt("neptune","海王星","行星",24622,Jn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");$a++;function Qa(i,e,t,n,r,s,a,o){bt(i,e,"卫星",t,Y(s,a,1).setLength(r).add(n),o)}Qa("io","木卫一",1822,fc,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");Qa("europa","木卫二",1561,fc,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");Qa("ganymede","木卫三",2634,fc,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");Qa("callisto","木卫四",2410,fc,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");Qa("titan","土卫六",2575,d_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");bt("ceres","谷神星","矮行星",470,Jn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");bt("pluto","冥王星","矮行星",1188,Jn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");bt("haumea","妊神星","矮行星",800,Jn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");bt("makemake","鸟神星","矮行星",715,Jn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");bt("eris","阋神星","矮行星",1163,Jn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");$a++;bt("voyager","旅行者 1 号","探测器",.003,Y(.31,.52,-1).setLength(Ba*86400).add(Ap),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const Rp=bt("tris","三体星","行星",8440,Y(-.53,.13,-1).setLength(4.37*zt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");bt("tri","智子实验场","科幻场景",.012,Rp.clone().add(Y(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,e,t,n,r,s]of[["alpha","南门二 A",85e4,-.55,.29,-1],["beta","南门二 B",6e5,.47,.3,-1],["proxima","比邻星",107e3,.17,.42,-1]])bt(i,e,"恒星",t,Y(n,r,s).multiplyScalar(t*17).add(Rp),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");bt("sirius","天狼星","恒星",119e4,Y(.82,.47,-1).setLength(8.6*zt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");bt("vega","织女星","恒星",164e4,Y(-.19,.38,1).setLength(25*zt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");$a++;const Cp=Y(-26e3*zt,0,0);bt("milky","银河系","棒旋星系",5e4*zt,Cp,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);bt("hole","人马座 A*","超大质量黑洞",127e5,Cp,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);bt("m31","仙女座星系","M31",105e3*zt,Y(.52,-.23,-1).setLength(25e5*zt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");bt("heic0506a","涡状星系","M51",38e3*zt,Y(-.34,.26,-1).setLength(23e6*zt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");bt("opo0328a","草帽星系","M104",25e3*zt,Y(.87,.12,.44).setLength(29e6*zt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");bt("heic0602a","风车星系","M101",85e3*zt,Y(-.67,-.32,.98).setLength(21e6*zt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");bt("horizon","宇宙的尽头","空间形态想象",1e6*zt,Y(.05,.03,-1).setLength(46e9*zt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function ri(i){for(const[e,t]of[[zt*1e6,"百万光年"],[zt,"光年"],[Ba*86400,"光日"],[Yo,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=e*.99999||e===.001)return(i/e).toLocaleString("en-US",{maximumFractionDigits:i/e<10?2:1})+" "+t}const Je=15001320,We=9543342,Ot=1516082,En=13144133,Vl=14495780;function on(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const r=new ip(n);return r.colorSpace=bn,r.anisotropy=4,r}const Bs=i=>new It({color:i});function _i(){const i=new Map,e=new Ht;function t(l,u,h,d,f,g=0,_=0,m=0){const p=l.index?l.toNonIndexed():l;p.rotateX(g).rotateY(_).rotateZ(m).translate(h,d,f),i.has(u)||i.set(u,[]),i.get(u).push(p)}const n=(l,u,h,d,...f)=>t(new rr(u,h,d),l,...f),r=(l,u,h,d,f,...g)=>t(new vh(u,h,d,2,f),l,...g),s=(l,u,h,...d)=>t(new Kt(u,u,h,24),l,...d),a=(l,u,h,d,...f)=>t(new zn(1,24,16).scale(u,h,d),l,...f);function o(l,u,h,d){const f=Y(...h),g=Y(...d),_=g.clone().sub(f),m=new Kt(u,u,_.length(),8);m.applyQuaternion(new On().setFromUnitVectors(Y(0,1),_.normalize())),t(m,l,...f.lerp(g,.5))}function c(){for(const[l,u]of i){const h=l.isMaterial?l:new en({color:l,roughness:l===En?.31:.59,metalness:l===En?.45:.16});e.add(new Nt(h_(u),h))}return e}return{put:t,box:n,pad:r,cyl:s,ball:a,rod:o,end:c}}const Pt=Math.PI/2;function _h(i,e,t,n){i.fillStyle="#eb2119",i.fillRect(e,t,n,n*2/3),i.fillStyle="#ffdf41";for(const[r,s,a]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let o=0;o<10;o++){let c=o*Math.PI/5-Pt,l=n*a*(o%2?.42:1);i.lineTo(e+r*n+Math.cos(c)*l,t+s*n+Math.sin(c)*l)}i.fill()}}function p_(){const{box:i,cyl:e,ball:t,rod:n,put:r,end:s}=_i(),a=new en({map:on(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let f=0;f<12;f++)for(let g=0;g<40;g++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(f*17+g*3)%4],d.fillRect(f*21+2,g*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let f=1;f<5;f++)d.fillRect(0,f*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),o=new It({map:on(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),_h(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=Bs(6811647);function l(d,f,g,_=Je){e(_,f,g,d,0,0,0,0,Pt);for(let m of[-1,1])for(let p of[.07,.24,.46])e(p===.24?Ot:We,f+.04,.085,d+m*(g/2-p),0,0,0,0,Pt);for(let m=0;m<12;m++){const p=m*Math.PI/6;i(We,g,.035,.045,d,f*Math.cos(p),f*Math.sin(p),p)}}const u=(d,f,g,_)=>r(new Kt(f,f,g,56,1,!0),d,0,0,_,Pt);u(Je,2.12,17.5,-3.06);for(const d of[-1,1])l(d*2.01,1.56,.44);for(const d of[-1,1]){l(d*6.25,1.63,8),l(d*11.12,1.36,1.8,En),l(d*13.1,1.03,2.3),l(d*15.1,.65,1.7,Ot),e(Ot,.4,5,d*17,0,0,0,0,Pt);for(let f=0;f<7;f++)i(f%3?Je:We,.88,.14,1.52,d*(2.8+f),1.56,0),i(f%2?13817563:Je,.94,1.1,.13,d*(2.7+f),.07,1.6),i(En,.07,.07,1.2,d*(3+f),1.9,.3),n(We,.045,[d*(2.5+f),1.6,0],[d*(3+f),1.9,.3]);r(new mn(3.8,.95),o,d*6.1,.12,1.7);for(const f of[-1,1]){const g=d*17.3;for(let _=0;_<3;_++){let m=f*(3.94+5.8*_);i(a,4.15,5.68,.07,g,m,0);for(const p of[-1,1])i(We,.047,5.76,.095,g+p*2.08,m,0);i(En,4.2,.065,.1,g,m+f*2.87,0)}i(We,.15,18,.15,g,f*9.7,-.12),i(En,.46,1.3,.55,g,f*.6,0),t(c,.095,.095,.095,g,f*18.47,.11)}e(We,.23,2,d*9,2.2,0),t(Je,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,f,g,_]of[[-5.6,1.6,8,Je],[-11,2.07,5.4,Je],[-14.2,1.55,1.3,En],[-17,1.1,4,We],[2.5,1,2,En],[4.4,1.26,2.3,Je],[6.7,1.05,2.5,Ot],[8.4,.98,1,Je]]){d<-12?e(_,f,g,0,0,d,Pt):d>5.6&&u(_,f,g,d);for(let m of[-.47,-.39,.4,.47])u(We,d<5.6&&d>-12?2.16:f+.07,.105,d+g*m)}for(const d of[-1,1]){for(const f of[-17,4.5])i(We,5.4,.09,.12,d*4.6,0,f),i(a,4.6,1.77,.05,d*4.2,0,f,.5);for(let f=0;f<2;f++)i(a,4.3,.08,3.56,d*(4.6+f*4.46),0,-11);e(We,.22,8,d*8,0,-11,0,0,Pt),n(Je,.15,[d*1.58,1.48,-4],[d*3,3,-6]),n(Je,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new si(.91+d*.133,.058,8,48),d===1?c:We,0,0,9.02);r(new yr(.855,1.18,64),We,0,0,9.01),r(new yr(.87,2.12,64),Je,0,0,5.697);const h=new en({color:7504540,side:Yt});u(h,.875,3.38,7.335);for(let d=0;d<7;d++)r(new si(.852,.024,8,64),d%3?Ot:c,0,0,8.89-d*.49);for(let d=0;d<8;d++){const f=d*Math.PI/4;i(d%2?Bs(13891327):We,.033,.048,3.22,.836*Math.cos(f),.836*Math.sin(f),7.33,0,0,f)}for(let d=0;d<4;d++){const f=d*Pt;i(c,.44,.09,.06,1.48*Math.cos(f),1.48*Math.sin(f),9.06,0,0,f)}return s()}function m_(){const{pad:i,cyl:e,ball:t,rod:n,box:r,end:s}=_i(),a=Bs(7928575),o=new It({map:on(192,128,c=>_h(c,0,0,192))});i(Je,.54,.64,.37,.14,0,.1,0),t(Je,.26,.265,.265,0,.57,0),t(Ot,.255,.215,.24,0,.57,-.065),t(En,.249,.195,.24,0,.57,-.081),e(We,.235,.07,0,.36,0),i(Ot,.54,.7,.28,.055,0,.07,.21),i(Je,.495,.65,.26,.05,0,.08,.265),i(We,.4,.27,.04,.015,0,.212,.399),r(o,.25,.16,.012,0,.225,.426);for(let c=0;c<5;c++)r(Ot,.29,.014,.012,0,-.055-c*.026,.401);for(const c of[-1,1]){t(Je,.146,.155,.16,c*.29,.24,0),n(Je,.115,[.31*c,.23,0],[.457*c,-.06,-.08]),n(Vl,.119,[.34*c,.17,-.017],[.36*c,.13,-.028]),t(We,.111,.108,.11,.46*c,-.06,-.08),n(Je,.104,[.46*c,-.06,-.08],[.59*c,-.15,-.305]),t(Je,.09,.092,.145,c*.6,-.16,-.34),i(Je,.24,.46,.25,.096,.148*c,-.336,0,0,0,c*.12),t(We,.116,.12,.12,c*.18,-.534,.025),i(Je,.212,.37,.21,.067,.2*c,-.67,.135,-.55,0,c*.1),e(Vl,.11,.045,c*.2,-.71,.16,-.55),i(Je,.216,.19,.34,.045,c*.22,-.85,.17,-.5),i(Ot,.22,.05,.35,.015,c*.22,-.94,.202,-.5),e(We,.077,.53,.302*c,.04,.25),e(Ot,.085,.125,.302*c,-.187,.25),e(a,.089,.03,.302*c,-.237,.25),r(a,.048,.022,.03,.173*c,-.164,.405);for(let l=0;l<5;l++)e(12830407,.125,.018,c*.149,-.32-l*.035,0)}return s()}function g_(i){const{put:e,box:t,cyl:n,rod:r,end:s}=_i(),a=11765828,o=2435129;for(let h=0;h<24;h++){const d=h*Math.PI/12,f=Math.cos(d),g=Math.sin(d),_=m=>[m*f,.82+.523*m*m*.205-.852*m*g,.852*m*m*.205+.523*m*g];r(We,.009,_(.16),_(.9)),r(We,.009,_(.9),_(1.84)),h%6===3&&r(We,.025,_(1.8),[0,1.69,1.53]),t(h%3?a:o,.216,.39,.076,.93*f,.038,.93*g,0,Pt-d);for(let m=0;m<3;m++)t(We,.17,.015,.02,.975*f,.22-m*.06,.975*g,0,Pt-d);n(We,.006,.01,.224*f,.05+.224*g,1.119,Pt)}e(new si(1.84,.026,8,88),We,0,1.183,.592,1.02-Pt);for(let h=0;h<4;h++)n(h%2?En:o,.094-h*.01,.085,0,1.747+h*.046,1.624+h*.073,1.02);for(let h of[-1,1]){for(let d=0;d<3;d++){const f=(g,_)=>[h*(.83+g*.21),.19*Math.sin(_*2.094),.19*Math.cos(_*2.094)];for(let g=0;g<11;g++)r(We,.012,f(g,d),f(g+1,d)),r(a,.011,f(g,d),f(g+1,d+1));t(o,.24,.23,.31,h*3.54,.27-d*.195,.24),n(We,.09,.17,h*3.54,.27-d*.195,.45,Pt),n(397353,.073,.018,h*3.54,.27-d*.195,.54,Pt)}for(let d=0;d<9;d++)t(d%2?We:a,.14,.022,.012,h*.345,-.155+d*.048,1.077);for(let d=0;d<4;d++)r(d%2?We:En,.007,[h*.46,.19-d*.027,1.02],[h*.675,-.26,.78])}for(let h=0;h<3;h++){const d=-2.98-h*.49;n(o,.189,.46,d,0,0,0,0,Pt);for(let f=0;f<10;f++)t(We,.442,.025,.55,d,0,0,f*.314)}for(let h=0;h<32;h++){const d=(f,g)=>[-.7-f*.262,.23+f*.127+g*.074,-f*.0625];r(We,.009,d(h,1),d(h+1,1)),r(We,.007,d(h,h%2),d(h+1,1-h%2))}const c=[];for(let h=0;h<24;h++)c.push(new xe(h*.08,(h*.08)**2*.205));e(new Ka(c,72),new en({color:Je,side:rn}),0,.82,0,1.02),n(Ot,.92,.67,0,.05,0),n(En,.96,.12,0,.36,0),n(En,.96,.08,0,-.28,0),t(Ot,.93,.55,.52,0,.04,.805),n(En,.232,.07,0,.05,1.08,Pt);const l=new Ja(.214,64),u=l.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,.238+(u.getX(h)-.5)*.456,.51+(u.getY(h)-.5)*.807);e(l,new It({map:i}),0,.05,1.119);for(let h of[-1,1]){r(Je,.032,[h*1.4,1.13,.54],[0,1.69,1.53]),r(We,.016,[h*.53,-.19,0],[h*4,-3.55,.5]);for(let d=0;d<3;d++)r(We,.018,[h*.8,.21*Math.cos(d*2),.19*Math.sin(d*2)],[h*3.14,0,0]);for(let d=0;d<12;d++)r(We,.013,[h*(.92+.18*d),-.13,0],[h*(1.13+.18*d),.13,0])}n(En,.115,.26,0,1.69,1.53,1.02);for(let h=0;h<15;h++)n(Ot,.21,.079,-2.73-.098*h,0,0,0,0,Pt);for(let h=0;h<3;h++)t(En,.31,.25,.56,2.82+h*.32,0,0);return r(We,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function v_(){const{box:i,pad:e,cyl:t,ball:n,end:r}=_i(),s=Bs(5369087);e(Je,.46,.54,.31,.1,0,-.455,.1),e(We,.43,.58,.24,.046,0,-.45,.31);for(const te of[-1,1])t(Je,.079,.49,.236*te,-.47,.32),t(Ot,.06,.062,.236*te,-.742,.32);e(Ot,.39,.2,.145,.04,0,-.36,-.075),e(We,.36,.165,.135,.023,0,-.36,-.097),e(Ot,.228,.15,.092,.019,0,-.335,-.14);for(let te=0;te<6;te++)i(s,.021,.006,.034,(te-2.5)*.031,-.257,-.15);for(const te of[-1,1])t(Ot,.029,.038,te*.154,-.275,-.118),t(s,.025,.012,te*.154,-.252,-.118),n(Je,.115,.12,.12,te*.235,-.275,.049);const a=r(),o=_i();for(const te of[-1,1]){const{rod:_e,cyl:Pe,ball:de,pad:q,box:$}=o;_e(Je,.105,[te*.111,-.625,.06],[te*.174,-1.014,-.163]);for(let oe=0;oe<6;oe++)Pe(oe===4?Vl:We,.109,.015,te*(.14+oe*.005),-.82-oe*.03,-.045-oe*.016,.52);de(Ot,.1,.123,.118,te*.175,-1.022,-.17),q(Je,.215,.17,.162,.047,te*.174,-1.02,-.222,.24),_e(Je,.097,[te*.176,-1.06,-.163],[te*.21,-1.38,-.46]),Pe(Vl,.1,.044,te*.202,-1.31,-.399,.74),q(Je,.218,.204,.348,.063,te*.216,-1.445,-.525,.34),q(Ot,.227,.057,.354,.018,te*.216,-1.547,-.542,.34);for(let oe=0;oe<4;oe++)$(We,.14,.014,.014,te*.216,-1.324-oe*.008,-.54-oe*.023)}const c=o.end();c.position.set(0,-.625,.06);for(const te of c.children)te.position.sub(c.position);a.add(c);const l=new Kt(1,1,1,16),u=new tr(l,new en({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(jr);const h=new tr(new zn(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(jr),a.add(u,h);const d=[-1,1].map(te=>{const{pad:_e,ball:Pe,end:de}=_i();_e(Je,.104,.083,.12,.037,0,0,0),_e(Ot,.082,.013,.064,.006,0,.043,0);for(let $=0;$<4;$++)Pe(Je,.014,.028,.052,.023*($-1.5),-.006,-.078+.007*Math.abs($-1.5));Pe(Je,.026,.026,.047,-te*.05,-.01,-.024,.2,te*.5);const q=de();return a.add(q),q}),f=new Ft,g=new Qe,_=Y(0,1),m=Y(),p=Y(),y=Y(),x=Y(),v=Y();let S=0;function w(te,_e,Pe,de){f.position.lerpVectors(te,_e,.5),f.quaternion.setFromUnitVectors(_,m.subVectors(_e,te).normalize()),f.scale.set(Pe,te.distanceTo(_e)+.012,Pe),f.updateMatrix(),u.setMatrixAt(S,f.matrix),u.setColorAt(S++,g.setHex(de))}function b(te,_e,Pe,de){f.position.copy(_e),f.scale.setScalar(Pe),f.updateMatrix(),h.setMatrixAt(te,f.matrix),h.setColorAt(te,g.setHex(de))}const R=Y(),M=new On,E=Y(),T=Y(),P=Y(),z=Y(),V=Y(),H=[Y(-.75,-1,.45).normalize(),Y(.75,-1,.45).normalize()],G=new An(0,0,0,"YXZ");let j=0,X=0,fe=0,Me=0;a.userData.pose=(te,_e,Pe,de,q,$=0,oe)=>{q?a.quaternion.copy(q):a.quaternion.identity(),M.copy(a.quaternion).invert(),E.copy(_e).applyQuaternion(M);const me=we.smoothstep(-E.y,.22,.96),Le=de&&oe;Le&&T.copy(oe).applyQuaternion(M);const tt=Le?T:E,Ye=Math.hypot(tt.x,tt.z)>.12?Math.atan2(-tt.x,-tt.z):j,D=Le||!q?Ye:Ye*we.smoothstep(Math.abs(Ye),.23,1.36),st=1-Math.exp(-$*5);j+=Math.atan2(Math.sin(D-j),Math.cos(D-j))*st,X+=((Le?-.48+.53*T.y:-.13*me)-X)*st,Me+=((Le?0:me)-Me)*st,c.rotation.x=.51*Me,c.visible=E.y<-.18,fe+=((Le?-.15*T.x:0)-fe)*st,a.position.set(0,-.27,.062+.234*Me).applyAxisAngle(_,j).applyQuaternion(a.quaternion).add(te),a.quaternion.multiply(M.setFromEuler(G.set(X,j,fe))),a.position.sub(R.set(0,-.27,.048).applyQuaternion(a.quaternion));for(const Ue of a.children)Ue.isMesh&&Ue!==u&&Ue!==h&&(Ue.visible=E.y<-.18);a.updateMatrixWorld(!0),M.copy(a.quaternion).invert(),S=0;for(let Ue=0;Ue<2;Ue++){const he=Ue===0?-1:1,ge=Pe?.children[Ue];x.set(he*.235,-.27,.048),d[Ue].visible=!ge?.visible,ge?.visible?(p.copy(ge.userData.wrist),a.worldToLocal(ge.localToWorld(p)),V.copy(ge.userData.toward).transformDirection(ge.matrixWorld).applyQuaternion(M)):(p.set((.42+.09*me)*he,-.61,-.29+.095*me),d[Ue].rotation.set(-.18,he*.32,he*-.46),V.set(0,0,-1).applyQuaternion(d[Ue].quaternion),d[Ue].position.copy(p).addScaledVector(V,.045)),P.subVectors(p,x);const nt=P.length();nt<1e-5?P.set(0,0,-1):P.divideScalar(nt),x.addScaledVector(P,.065*we.smoothstep(nt,.49,.71));const Se=Math.max(1e-5,x.distanceTo(p)),Xe=.33,At=Math.max(.3,Xe-Se*.5),Lt=Se>Xe+At?Se*Xe/(Xe+At):(Xe**2-At**2+Se*Se)/(2*Se),L=Math.sqrt(Math.max(0,Xe**2-Lt**2)),A=H[Ue];z.set(he*.89,-.97,.59).addScaledVector(V,-.65),z.addScaledVector(P,-z.dot(P)).normalize(),A.lerp(z,1-Math.exp(-$*18)),A.addScaledVector(P,-A.dot(P)).normalize(),A.lengthSq()<.01&&A.crossVectors(P,Math.abs(P.y)<.9?_:m.set(0,0,1)).normalize(),y.copy(x).addScaledVector(P,Lt).addScaledVector(A,L),w(x,y,.083,Je),w(x,v.lerpVectors(x,y,.3),.085,We),w(v.lerpVectors(x,y,.35),W.lerpVectors(x,y,.43),.086,665e4),b(Ue*2,y,.085,We),w(y,p,.067,Je),w(v.lerpVectors(y,p,.76),W.lerpVectors(y,p,.94),.071,Ot),w(v.lerpVectors(y,p,.8),W.lerpVectors(y,p,.85),.072,We),b(Ue*2+1,p,.068,Ot)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const W=Y();return a}function x_(i){const e=on(2048,2048,n=>{function r(l,u,h,d,f){n.fillStyle=f,n.fillRect(l,u,h,d)}function s(l,u,h,d,f){n.fillStyle=f,n.font="bold "+d+"px system-ui",n.fillText(l,u,h)}function a(l,u,h,d){for(let f=0;f<d;f++){r(l,u+9*f,h,6,"#63717e"),r(l,u+9*f,h,2,"#2a3544");for(let g=32;g<h;g+=44)r(l+g,u+9*f,4,6,"#acb9bf")}}function o(l,u,h,d){r(l,u,h,d,"#71808c"),r(l+2,u+3,h-4,d-5,"#faf9f5");const f=n.createLinearGradient(0,u,0,u+d);for(const[g,_]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(g,_);r(l+4,u+6,h-8,d-9,f);for(const g of[l+12,l+h-12])for(const _ of[u+13,u+d-14])n.beginPath(),n.arc(g,_,4,0,Math.PI*2),n.fillStyle="#869298",n.fill(),r(g-2,_-1,5,2,"#40505b")}const c=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let l=0;l<16;l++){if(n.save(),n.translate(l%4*512,Math.floor(l/4)*512),r(0,0,512,512,"#647684"),l<12){o(2,2,508,508);const u=l===6?"#c43d29":l>7?"#167d84":"#215b96";if(r(21,23,470,52,u),s("TH  "+(l+1).toString().padStart(2,"0")+"   /   "+c[l],31,60,28,"white"),l%3===0)for(let h=0;h<3;h++)o(19,88+h*121,306,115),a(45,114+h*121,110,6),r(188,133+h*121,85,20,"#536778"),r(192,136+h*121,77,9,"#aec4d3");else if(l%3===1){r(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let d=0;d<3;d++){const f=44+h*69,g=116+d*102;r(f,g,55,69,"#1e3043"),r(f+9,g+14,38,14,d===2?"#e6a13b":"#68ecc6"),s("K"+(d*4+h+1),f+9,g+55,18,"#dcecf6")}}else{o(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,u);for(let h=0;h<8;h++)r(75,179+h*14,164-h%3*20,4,"#94a2ad");a(60,337,211,7)}o(337,91,154,348),a(359,122,106,9);for(let h=0;h<2;h++){const d=263+h*102;r(355,d,118,50,"#4a5a69"),r(363,d+8,102,16,"#adbabe"),s(h?"备用":"电源",396,d-8,17,"#314763")}for(let h=0;h<53;h++)r(346+h*2.4,456,h%3===0?3:1,25,"#354656");s("CSS  /  "+(l+21)+"B",31,485,18,"#536377")}else if(l<14){for(let u=0;u<3;u++){o(2+u*170,2,168,508);for(const h of[41,370])a(20+u*170,h,131,11);r(32+u*170,223,106,56,"#a0acb8"),r(44+u*170,234,82,23,"#4d5e6d"),r(44+u*170,247,82,16,"#dbe3e5")}if(l===13)for(let u=0;u<32;u++)r(0,u*16,512,7,"#72879d70")}else if(l===14){r(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)r(u,0,1,512,"#c9c6ba"),r(0,u,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)r(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const d=h*36+5,f=u*79+24;r(d,f,32,66,"#1d2c3a"),r(d+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(u*14+h)%26),d+7,f+36,18,"white")}}n.restore()}}),t=new It({map:e});return(n,r,s,...a)=>{const o=new mn(r,s),c=o.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,(n%4+.008+.984*c.getX(l))/4,(3-Math.floor(n/4)+.008+.984*c.getY(l))/4);i(o,t,...a)}}function __(){const{box:i,put:e,rod:t,cyl:n,pad:r,end:s}=_i(),a=2118806,o=Bs(14875391),c=Bs(3931608),l=new It({map:on(512,320,x=>{x.fillStyle="#062241",x.fillRect(0,0,512,320),x.fillStyle="#1484c1",x.fillRect(0,0,512,52),x.fillStyle="white",x.font="bold 27px sans-serif",x.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){x.fillStyle=v%2?"#17456a":"#123657",x.fillRect(10,66+40*v,490,36),x.fillStyle="#62ffe3",x.font="23px monospace",x.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let S=0;S<60;S++)x.fillRect(251+3.8*S,82+40*v+9*Math.sin(.26*S+v),3,3)}})}),u=new It({map:on(512,100,x=>{x.fillStyle="#132d54",x.fillRect(0,0,512,100),_h(x,15,12,110),x.fillStyle="white",x.font="bold 42px sans-serif",x.fillText("天和   TIANHE",160,65)})}),h=x_(e),d=14840878,f=5990523,g=14210503,_=new It({map:on(768,480,x=>{x.fillStyle="#092438",x.fillRect(0,0,768,480),x.fillStyle="#17799e",x.fillRect(0,0,768,60),x.font="bold 30px sans-serif",x.fillStyle="#fff",x.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let S=0;S<11;S++)x.fillStyle="#16526c",x.fillRect(22+32*v,80+32*S,30,30);for(let v=0;v<720;v++){const S=240-126*Math.sin(v*.012);x.fillStyle="#ffca60",x.fillRect(22+v,S,4,5),x.fillStyle="#7bdcd0",x.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}x.fillStyle="white",x.fillRect(367,337,19,19),x.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),m=(x,v,...S)=>e(new Os(new Na(S.map(w=>Y(...w))),22,v,6,!1),x,0,0,0);for(const x of[-1,1]){i(f,.08,3.28,18,x*1.74,0,-3),i(f,3.46,.08,18,0,x*1.61,-3);for(const v of[-1,1]){i(We,.52,.54,18,x*1.49,v*1.37,-3,0,0,Math.PI/4);for(let S=0;S<3;S++){const w=x*(1.19+S*.064),b=v*(1.14-S*.054);t([a,Je,f][S],.023,[w,b,6],[w,b,-12])}}for(let v=0;v<10;v++){const S=5-v*1.69,w=v<2?0:v<5?1:2,b=v===1&&x===1||v===3&&x>0||v===6&&x<0||v===9,R=x<0?v===2||v===8:v===4||v===6;for(let M=0;M<3;M++){const E=(M-1)*.76;for(let T=0;T<2;T++){const P=S+(T-.5)*.807;i(Je,.14,.738,.795,x*1.59,E,P),h(4*w+(v+M+2*T+(x===1?1:0))%4,.783,.722,x*1.517,E,P,0,-x*Pt);for(const z of[-1,1])i(We,.084,.037,.035,x*1.476,E+z*.095,P+.29);i(a,.04,.224,.04,x*1.424,E,P+.29)}if(M===1){i(We,.11,.235,.38,x*1.462,E+.095,S-.4),i(Ot,.04,.2,.34,x*1.392,E+.095,S-.4);for(let T=0;T<4;T++)i(T===3?c:d,.033,.029,.043,x*1.363,E+.155,S-.5+T*.068),n(We,.02,.04,x*1.355,E+.058,S-.5+T*.068,0,0,Pt)}}i(13095897,2.16,.07,1.61,0,x*1.535,S),h(x>0?12:13,2.14,1.626,0,x*1.496,S,x*Pt);for(const M of[-1,1]){i(M>0?o:a,.158,.06,1.59,x*1.07,M*1.394,S,0,0,-x*M*.6),i(Je,.115,.1,.065,x*1.19,M*1.15,S-.58),t(a,.023,[x*.88,M*1.356,S-.5],[x*.88,M*1.356,S+.5]);for(const E of[-1,1])t(We,.025,[x*.88,M*1.355,S+E*.49],[x*.88,M*1.5,S+E*.49])}if(b)for(let M=0;M<(v===3?2:1);M++){const E=-.78+M*.625;r(g,.39,.6,.8,.055,x*1.298,E,S),h(14,.63,.44,x*1.1,E,S,0,-x*Pt),h(14,.304,.38,x*1.3,E,S+.401);for(const T of[-1,1])i(Je,.42,.61,.055,x*1.298,E,S+.265*T);i(a,.032,.08,.38,x*1.081,E+.22,S)}if(x<0&&v===3){r(Je,.415,.77,1.18,.044,-1.303,-.23,S),i(1520715,.061,.56,1.03,-1.091,-.21,S),i(o,.23,.034,1.03,-1.015,.065,S);for(const M of[-1,1])i(We,.25,.61,.033,-1.01,-.216,S+M*.517);for(let M=0;M<5;M++){const E=S+(M-2)*.187;n(a,.079,.115,-.976,-.419,E);for(let T=0;T<4;T++){const P=T*1.571+M,z=[-.977+Math.cos(P)*.05,-.175+.067*Math.sin(M*3+T),E+.07*Math.sin(P)];t(7316295,.007,[-.976,-.36,E],z),e(new zn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...z,0,P,.53)}}i(Je,.258,.063,1.08,-1.01,-.51,S),i(a,.026,.039,1.07,-.884,-.356,S)}if(R){const M=-x*.83;i(Ot,.62,.423,.046,x*1.192,.102,S,0,M),e(new mn(.58,.373),x>0?_:l,x*1.173,.105,S+.019,0,M),i(We,.61,.034,.362,x*1.051,-.124,S+.13,0,M),h(15,.551,.22,x*1.042,-.104,S+.131,-Pt,M),m(Ot,.012,[x*1.29,-.12,S+.2],[x*1.305,-.38,S+.42],[x*1.22,-.48,S+.21],[x*1.397,.06,S-.42])}if(v%3!==0)for(let M=0;M<3;M++)m([f,Je,d][M],.014,[x*1.32,1.07,S+.805],[x*(1.21+M*.05),.89-M*.08,S+.29],[x*(1.22+M*.06),.72-M*.084,S-.17],[x*1.45,.906-M*.074,S-.58]);if(v===2&&x>0||v===7&&x<0){r(Je,.19,.63,.88,.028,x*1.395,.2,S);for(let M=0;M<3;M++){const E=S+.235*(M-1);n(f,.085,.17,x*1.276,.26,E,0,0,Pt),n([a,d,We][M],.078,.1,x*1.181,.26,E,0,0,Pt),m(M===1?a:g,.033,[x*1.13,.26,E],[x*1.03,.18,E],[x*1.07,-.33-M*.07,E-.18],[x*1.43,-.57,E-.22])}}if(v===7&&x<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,S),r(Je,.18,.38,.79,.08,-1.17,.467,S);for(let M=0;M<7;M++)r(12964315,.18,.149,.83,.045,-1.15,.169-M*.157,S);for(const M of[-1,1])i(a,.04,1.3,.062,-1.042,-.246,S+M*.313),i(d,.039,.095,.113,-1.02,-.15,S+M*.313)}if(v===4&&x<0||v===7&&x>0){r(Je,.55,.063,.98,.019,x*1.236,-.36,S);for(let M=0;M<4;M++){const E=S+(M-1.5)*.207;n(We,.074,.24,x*1.21,-.2,E),n(M%2?a:d,.078,.039,x*1.21,-.065,E),n(Je,.075,.097,x*1.21,-.195,E)}t(a,.015,[x*1.103,-.17,S-.46],[x*1.103,-.17,S+.46])}}}for(const x of[5.68,-3.2,-11.6]){for(const v of[-1,1])i(Je,.64,3.2,.18,v*1.41,0,x),i(Je,2.42,.57,.18,0,v*1.37,x);for(let v=0;v<4;v++)e(new si(1.05+v*.075,.061,8,56),[a,Je,We,Je][v],0,0,x);for(let v=0;v<24;v++){const S=v*Math.PI/12,w=Math.cos(S),b=Math.sin(S);n(f,.035,.17,1.136*w,1.136*b,x+.063,Pt),n(Je,.019,.025,1.136*w,1.136*b,x+.154,Pt),v%3===1&&(i(We,.095,.139,.151,1.024*w,1.024*b,x+.071,0,0,S),i(d,.058,.109,.074,1.017*w,1.017*b,x+.175,0,0,S))}for(const v of[-1,1]){e(new si(.932,.028,6,19,.66),a,0,0,x+.216,0,0,v===1?-.33:Math.PI-.33);for(const S of[-.297,.297])t(We,.022,[.89*v,S,x+.216],[1.06*v,S,x+.08]);for(let S=0;S<3;S++)i(S===2?c:o,.065,.09,.04,v*(1.07+S*.093),.74,x+.11)}e(new mn(1.13,.219),u,0,1.285,x+.16)}n(We,1.7,.08,0,0,-11.81,Pt),n(a,.7,.09,0,0,-11.7,Pt),n(Ot,.6,.1,0,0,-11.64,Pt),e(new mn(.78,.48),_,0,0,-11.565);for(let x=0;x<2;x++){const v=x?-5.61:.54;for(const S of[-1,1]){const w=S*.24;i(f,.32,.078,.52,w,-1.442,v),m(a,.034,[w-.13,-1.4,v],[w-.12,-1.27,v],[w+.12,-1.27,v],[w+.13,-1.4,v])}}const p=s(),y=new Nt(new zn(.014,8,6),c);return p.add(y),p.userData.tick=x=>{const v=x*.052%1*720;y.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},p}function y_(i,e){const t=new Ht,{put:n,ball:r,rod:s,end:a}=_i(),o=new en({color:14805225,roughness:.32,metalness:.28,side:rn}),c=new en({color:[1787220,4078674,3355992][e],metalness:.27,roughness:.65,side:rn}),l=new en({color:11968888,metalness:.48,roughness:.4}),u=new It({color:i});function h(_,m){n(new Ka(_.map(([p,y])=>new xe(p,y)),48).scale(1,.96,.81),m,0,0,0)}h([[.001,.012],[.12,.016],[.115,.045],[.084,.206],[.067,.271],[.089,.323],[.065,.35],[.033,.355]],c),h([[.042,.335],[.126,.313],[.113,.337],[.063,.369],[.045,.375],[.027,.386]],o);for(const[_,m]of[[.116,.036],[.119,.318],[.074,.349],[.052,.365]])n(new si(_,.0025,6,48).scale(1,.81,1),l,0,m*.96,0,Math.PI/2);for(const _ of[-1,1]){const m=new mn(1,1,8,22),p=m.attributes.position;for(let v=0;v<p.count;v++){const S=p.getY(v)+.5,w=p.getX(v)+.5,b=.079+.046*(1-S)**2+.012*S**4,R=.13+w*1.29+.18*(1-S);p.setXYZ(v,_*b*Math.sin(R),.018+.299*S+.036*w*(1-S),b*.82*Math.cos(R))}m.computeVertexNormals(),n(m,o,0,0,0);const y=[_*.128,.215,.033],x=[_*.065,.236,.145];s(c,.025,[_*.091,.316,0],y),s(o,.019,y,x),r(o,.022,.013,.037,...x,0,-_*.54);for(let v=0;v<3;v++)s(l,.004,[_*(.048+v*.009),.237,.164],[_*(.03+v*.012),.248,.194]);s(l,.003,[_*.028,.042,.098],[_*.012,.29,.069])}r(l,.022,.029,.011,0,.292,.082),r(u,.013,.021,.007,0,.293,.091),t.add(a());const d=_i();d.ball(o,.074,.094,.071,0,0,0),d.ball(660774,.061,.064,.042,0,-.003,.044);for(const _ of[-1,1])d.ball(u,.016,.0035,.004,_*.025,.003,.082,0,0,_*.13),d.ball(l,.008,.039,.023,_*.071,-.002,.002),d.ball(o,.016,.041,.034,_*.063,.006,-.008,0,0,-_*.21);d.ball(l,.009,.031,.009,0,.063,.057),d.ball(u,.0035,.014,.005,0,.059,.066);const f=d.end();f.position.y=.417,t.add(f);const g=new Qe(i);return t.userData.animate=(_,m)=>{const p=_*.73+e*2.1;t.position.y=-.47+.003*Math.sin(p),f.rotation.set(.21-.41*m+.019*Math.sin(p),.08*Math.sin(p*.42),0),u.color.copy(g).multiplyScalar(.8+.12*Math.sin(p)+m*.65)},t}const M_=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let Sa;function Pp(){Sa||(Sa=new Image,Sa.src="./maps/pale-blue-dot.jpg")}function S_(i,e){const t=new Ht;i.add(t);const n=Y();let r=0,s;if(e==="pale"){Pp();const o=on(1584,1568,()=>{}),c=new Nt(new mn(10.1,10),new It({map:o}));t.add(c),c.position.set(0,.64,-11);const l=new Nt(new yr(.13,.142,64),new It({transparent:!0,color:16768926}));l.position.set(.95,.44,-10.97),t.add(l);const u=on(1024,92,f=>{f.fillStyle="white",f.font="500 31px system-ui",f.textAlign="center",f.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new Nt(new mn(6.9,.62),new It({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let d=!1;s=f=>{!d&&Sa.naturalWidth&&(o.image.getContext("2d").drawImage(Sa,0,0,1584,1568),o.needsUpdate=!0,d=!0),l.visible=d&&f<9,l.material.opacity=Math.min(1,Math.max(0,(f-1)*.8),Math.max(0,9-f)),l.scale.setScalar(1+2.2*Math.exp(-f*.85)),t.scale.setScalar(.99)}}else{let u=function(M,E,T,P){const z=new Tt;z.setAttribute("position",new et(M,3)),z.setAttribute("color",new et(E,3));const V=new sc(z,new Za({map:l,size:T,vertexColors:!0,blending:Ls,transparent:!0,depthWrite:!1}));return V.frustumCulled=!1,V.material.onBeforeCompile=H=>{H.uniforms.travel={value:n},H.uniforms.period={value:P},H.uniforms.center={value:V.position},H.vertexShader=`uniform vec3 travel,period,center;
`+H.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(V),V};var a=u;let o=3432;const c=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,l=on(64,64,M=>{const E=M.createRadialGradient(32,32,0,32,32,32);for(const[T,P]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])E.addColorStop(T,"rgba(255,255,255,"+P+")");M.fillStyle=E,M.fillRect(0,0,64,64)}),h=[],d=[],f=[],g=[],_=Array.from({length:382},()=>Y(c()-.5,c()-.5,c()-.5).multiplyScalar(110)).filter(M=>M.length()<55);_.push(Y(0,1,-31),Y(-9,5,-38),Y(7,-5,-40),Y(12,9,-45),Y(-6,-8,-25));for(const M of _){const E=_.slice().sort((T,P)=>T.distanceToSquared(M)-P.distanceToSquared(M));for(const T of E.slice(1,5)){const P=c();for(let z=0;z<54;z++){const V=c(),H=.12+c()**3*2.7,G=M.clone().lerp(T,V);G.y+=Math.sin(Math.PI*V)*.087*M.distanceTo(T),G.addScaledVector(Y(c()-.5,c()-.5,c()-.5),H),h.push(...G),d.push(.25+.57*P,.35+.21*P,1-.46*P)}}f.push(...M),g.push(1,.55,.18)}const m=u(h,d,.43,Y(110,110,110)),p=u(f,g,3.3,Y(110,110,110)),y=[],x=[],v=[],S=[];for(let M=0;M<34e3;M++){const E=M%24,T=c()*Math.PI*2,P=Y(Math.cos(T),Math.sin(T),0).multiplyScalar(8+c()**5*.42);P.applyAxisAngle(Y(0,1,0),E*Math.PI/24).applyAxisAngle(Y(0,0,1),.49),y.push(...P),x.push(.21+.72*Math.abs(Math.cos(T)),.78,.99)}const w=u(y,x,.126,Y(78,78,78)),b=Array.from({length:850},(M,E)=>{const T=c()**1.55*2.2,P=T*3.2+E%2*Math.PI+c()*.53;return Y(T*Math.cos(P),T*Math.sin(P),.14*(c()-.5)).applyAxisAngle(Y(1,0,0),.93)});for(let M=-2;M<=2;M++)for(let E=-1;E<=1;E++)for(let T=-2;T<=1;T++)for(const P of b){v.push(P.x+M*8,P.y+E*6,P.z+T*9);const z=P.length()*.45;S.push(1-.65*z,.64,.34+.66*z)}const R=u(v,S,.16,Y(40,18,36));s=M=>{const E=M%34,T=we.smoothstep(E,11,13)*(1-we.smoothstep(E,21,23)),P=we.smoothstep(E,21,23)*(1-we.smoothstep(E,32,34));for(const z of[m,p])z.position.z=6+Math.sin(M*.1)*9,z.rotation.y=M*.026,z.material.opacity=.19+.81*(1-T-P);w.visible=T>0,w.material.opacity=T,w.position.set(0,.9,-23),w.rotation.set(.14+M*.06,M*.19,M*.04),R.visible=P>0,R.material.opacity=P,R.position.set(0,0,-8+(E-21)*.83),R.rotation.z=.32}}return{mode:e,fly(o,c,l){const u=Math.min(1,o.length())*we.clamp(4*l,.24,31);return u&&n.addScaledVector(o,u*c/o.length()),u/1e3},update(o){r+=o,s(r);const c=r%34;return c<4?-1:c<12?0:c<22?1:2},dispose(){t.removeFromParent(),t.traverse(o=>{o.geometry?.dispose(),o.material?.map?.dispose(),o.material?.dispose()})}}}function b_(){const i=new AudioContext,e=i.createGain(),t=i.createGain(),n=i.createDelay(2),r=i.createGain(),s=i.createBiquadFilter();t.gain.value=0,t.connect(i.destination),e.connect(t),n.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(n).connect(s).connect(r),r.connect(t),r.connect(n);function a(v,S,w,b,R,M="sine",E=v){const T=i.createOscillator(),P=i.createGain();T.type=M,T.frequency.setValueAtTime(v,S),T.frequency.exponentialRampToValueAtTime(E,S+b),P.gain.setValueAtTime(1e-5,S),P.gain.exponentialRampToValueAtTime(R,S+w),P.gain.exponentialRampToValueAtTime(1e-5,S+b),T.connect(P).connect(e),T.start(S),T.stop(S+b+.1)}const o=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],c=v=>110*2**(v/12);let l=0,u=0;function h(){if(!(i.state!=="running"||document.hidden))for(u<i.currentTime&&(u=i.currentTime+.03);u<i.currentTime+1.8;){const v=o[l%4];for(const[S,w]of v.entries())for(const b of[.997,1.003])a(c(w)*b,u,1.9+S*.23,19,.051/(1+S*.63));for(let S=0;S<4;S++){const w=v[2+(S*2+l)%3]+(S===1?12:0),b=u+[.13,2.52,4.2,6.72][S];a(c(w),b,.085,6,.036),a(c(w)*2.005,b,.033,2.2,.008)}u+=8.4,l++}}const d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),f=d.getChannelData(0);for(let v=0;v<f.length;v++)f[v]=Math.random()*2-1;const g=i.createBufferSource(),_=i.createBiquadFilter(),m=i.createGain();g.buffer=d,g.loop=!0,m.gain.value=0,g.connect(_).connect(m).connect(t),g.start();const p=i.createOscillator(),y=i.createGain();p.frequency.value=54.9,y.gain.value=0,p.connect(y).connect(t),p.start(),i.onstatechange=h,setInterval(h,750);let x=-1;return{enable(v){v&&(i.resume().then(h),h()),t.gain.setTargetAtTime(v?.85:0,i.currentTime,.09)},update(v,S){const w=i.currentTime;w-x<.06||(x=w,m.gain.setTargetAtTime(.54*v,w,.18),_.frequency.setTargetAtTime(135+v*1210,w,.2),y.gain.setTargetAtTime(S*.12,w,.32))},cue(v){const S=i.currentTime+.01;if(v==="launch"&&a(72,S,.14,2.35,.15,"sine",303),v==="click"&&a(660,S,.009,.24,.043,"sine",875),v==="touchdown"&&a(125,S,.023,.88,.16,"sine",40),v==="ping")for(const[w,b]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])a(b,S+w,.013,.26,.094);if(v==="arrive")for(const[w,b]of[330,494,660].entries())a(b,S+w*.17,.058,2.3,.066)}}}const Ki=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,e,t,n,r,s,a,o],c)=>({id:i,name:e,kind:t,lat:r,lon:s,year:n,relief:a,info:o,seed:362+c*31,china:i.startsWith("ce"),rover:c>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),lt=Math.PI,ba=we.clamp,zr=we.smoothstep;function dc(i,e){i=ba(i,-90,90),e=ba(e,-180,180);const t=Math.imul(Math.round((i+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:i,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(i).toFixed(3)+"°"+(i<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function yh(i,e){const t=i.lat*lt/180,n=e.lat*lt/180,r=(e.lon-i.lon)*lt/180,s=Math.sin(r)*Math.cos(n),a=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(r),o=1737*Math.atan2(Math.hypot(a,s),Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r)),c=(360+Math.atan2(s,a)*180/lt)%360,u=(zi.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(c/45)%8];return{km:o,deg:c,text:o<.001?it("当前地点"):u+" "+Math.round(c)%360+"° · "+(o<1?Math.round(o*1e3)+" m":o.toFixed(1)+" km")}}const ot=12040377,dt=1645602,kt=15591900,jt=7502211;function E_(i,e){const{box:t,rod:n,ball:r,cyl:s,put:a,end:o}=_i(),c=on(256,256,p=>{p.fillStyle="#cd872a",p.fillRect(0,0,256,256);for(let y=0;y<3100;y++){const x=e()*256,v=e()*256,S=2+e()*28;p.fillStyle=e()<.5?"#ffea8366":"#5e210756",p.beginPath(),p.moveTo(x,v),p.lineTo(x+e()*S,v+e()*S),p.lineTo(x-S,v+3),p.fill()}});c.wrapS=c.wrapT=er,c.repeat.set(3,2);const l=new en({map:c,bumpMap:c,bumpScale:.055,metalness:.24,roughness:.49}),u=new en({map:on(512,256,p=>{p.fillStyle="#bac1cb",p.fillRect(0,0,512,256);for(let y=0;y<512;y+=32)for(let x=0;x<256;x+=32)p.fillStyle=e()<.5?"#152855":"#243970",p.fillRect(y+1,x+1,31,31),p.fillStyle="#779ade",p.fillRect(y+16,x,1,32)}),roughness:.38,side:rn}),h=new It({side:rn,map:on(384,240,p=>{p.fillStyle=i.china?"#eb2020":"#b42131",p.fillRect(0,0,384,240);function y(x,v,S,w=0){p.beginPath();for(let b=0;b<10;b++){const R=b*lt/5+w,M=b%2?S*.39:S;p.lineTo(x+Math.sin(R)*M,v-Math.cos(R)*M)}p.fill()}if(i.china){p.fillStyle="#ffe950",y(64,60,36);for(const[x,v]of[[128,24],[154,48],[154,84],[128,108]])y(x,v,12,Math.atan2(64-x,v-60))}else{p.fillStyle="white";for(let x=1;x<13;x+=2)p.fillRect(0,240*x/13,384,240/13);p.fillStyle="#18386c",p.fillRect(0,0,159,130),p.fillStyle="white";for(let x=0;x<9;x++)for(let v=0;v<6-x%2;v++)y(13+26*v+13*(x%2),7+14.4*x,5.6)}})});function d(p,y,x,v){n(ot,.022,[p,y-.77,x],[p,y,x]),a(new zn(v,24,8,0,2*lt,0,1.25).scale(1,.43,1),kt,p,y,x,-2.36),r(jt,v*.75,v*.08,v*.75,p,y+.09*v,x+.09*v,.79);for(let S=0;S<3;S++){const w=S*2*lt/3;n(dt,.009,[p+v*.79*Math.cos(w),y+v*.6*Math.sin(w),x-v*.6*Math.sin(w)],[p,y+v*.64,x+v*.64])}r(l,.055,.05,.055,p,y+v*.64,x+v*.64)}const f=i.china,g=f?1.05:2.08,_=f?1.32:2.35;a(new Kt(g,g,f?1.04:1.72,8),l,0,_,0,0,lt/8);for(const p of[-1,1])for(const y of[-1,1]){const x=p*g*1.5,v=y*g*1.5;s(l,f?.24:.46,.1,x,.068,v),s(jt,f?.13:.31,.07,x,.15,v),a(new Kt(f?.105:.18,f?.24:.46,.09,22),l,x,.124,v);for(const S of[.165,.29,.63,.72]){const w=b=>[x*(1-.58*b),.18+b*(_+.1),v*(1-.58*b)];n(S>.5?dt:ot,f?.089:.118,w(S),w(S+.039))}for(const S of[-1,1])n(ot,.025,[x,.16,v],[x*.48+S*.16,_*.71,v*.48-S*.16]),n(dt,.019,[x*.75,.52*_,v*.75],[x*.39+S*.34,_*.86,v*.39-S*.34]);n(ot,.068,[x,.18,v],[x*.42,_+.28,v*.42]),n(l,.105,[x*.8,_*.32,v*.8],[x*.5,_,v*.5]);for(const S of[0,1])n(dt,.045,[x,.19,v],[S?0:x*.55,_*.68,S?v*.55:0]);t(dt,.13,_*.67,.13,p*.65*g,_,y*.65*g)}if(a(new Kt(.21*g,.43*g,_*.41,24),jt,0,_*.49,0),f){t(ot,1.92,.12,1.92,0,1.89,0);for(const p of[-1,1]){t(dt,1.56,.055,1.39,1.83*p,1.89,0,.25),t(u,1.49,.059,1.34,1.83*p,1.9,0,.25);for(const y of[-.55,.55])n(ot,.026,[.8*p,1.21,y],[2*p,1.83,y]);n(ot,.022,[.79*p,1.89,-.68],[.79*p,2.83,-.68]),t(ot,.28,.075,3.82,.44*p,.73,2.64,.395);for(let y=0;y<21;y++)t(jt,.31,.05,.035,.44*p,1.48-y*.068,1.02+y*.164,.395)}for(const p of[-1,1]){for(let y=0;y<4;y++)t(ot,.052,.055,1.41,p*(1.059+y*.513),1.912,0,.25),t(dt,.043,.09,.07,p*.44,1.43-y*.48,1.12+y*1.15,.395);t(kt,.39,.51,.14,p*.61,1.45,.818);for(let y=0;y<7;y++)t(jt,.304,.023,.057,p*.61,1.265+y*.057,.894);t(l,.21,.146,.264,p*.81,2.01,.624),s(dt,.058,.102,p*.81,2.01,.778,lt/2);for(const y of[0,1,2])n(kt,.011,[p*.79,2.74-y*.08,-.68],[p*(1.09-y*.06),2.74-y*.08,-.68])}for(let p=0;p<19;p++)t(ot,.029,.028,.25,-.86+p*.095,1.971,.816);t(kt,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),t(h,.53,.32,.01,0,1.64,.975)}else{a(new Kt(1.85,2.17,.26,8),dt,0,3.26,0,0,lt/8),t(jt,2.3,2.1,2.6,0,4.48,-.36);const p=on(512,512,b=>{b.fillStyle="#b8b9b2",b.fillRect(0,0,512,512);for(let R=0;R<512;R+=128)for(let M=0;M<512;M+=86){b.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",b.fillRect(M+1,R+1,84,126),b.strokeStyle="#676965",b.strokeRect(M+1,R+1,84,126);for(let E=0;E<8;E++)b.fillStyle="#565752",b.fillRect(M+4+E*11,R+4,2,2),b.fillRect(M+4+E*11,R+122,2,2)}}),y=new en({map:p,bumpMap:p,bumpScale:.014,metalness:.19,roughness:.51});a(new Kt(1.43,1.43,1.75,8),y,0,4.64,.74,lt/2,0,lt/8);for(const b of[-1,1]){t(dt,.99,1.53,1.75,1.37*b,4.46,-.69),r(b<0?l:ot,.53,.74,.69,1.54*b,4.8,.35),t(jt,.62,.9,.66,b*.93,5.48,-.48);for(const R of[-.95,.56])s(dt,.11,.37,b*1.91,4.27,R);n(ot,.021,[b*.72,5.43,0],[b*.72,6.98,0]),n(kt,.025,[b*.52,6.83,0],[b*.92,6.83,0]),n(ot,.037,[b*.27,3.38,2.11],[b*.27,.28,3.58])}for(let b=0;b<6;b++)t(dt,.033,1.57,.045,-1.36+b*.54,2.38,1.93),t(ot,.28,.114,.12,-.74+b*.296,5.56,1.42);for(const b of[-1,1]){for(let R=0;R<4;R++)t(ot,.024,.91,.04,b*(1.2+R*.11),4.41,.96);n(kt,.024,[b*.54,3.51,2.39],[b*.54,4.06,2.39]),n(kt,.024,[b*.54,4.06,2.39],[b*.54,4.28,1.61]),n(ot,.039,[b*.6,3.51,2.39],[b*.6,3.02,1.91])}t(dt,1.01,1.14,.14,0,4.05,1.675),t(kt,.93,1.06,.14,0,4.05,1.68),t(h,.56,.32,.025,0,4.17,1.77),t(ot,1.34,.12,1.06,0,3.46,2.01);for(let b=0;b<10;b++)t(ot,.53,.044,.095,0,.43+b*.305,3.5-b*.145);d(-.75,6.35,-.48,.57),d(-1.43,6.76,.41,.53),n(ot,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),n(dt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(dt,.71,.143,.17,.27,5.86,1.527);for(let b=0;b<6;b++)t(ot,.043,.14,.038,.012+.099*b,5.86,1.621);for(const b of[-1,1]){t(dt,1.09,.072,.41,b*.7,5.412,1.778,0,0,-b*.149),t(ot,1.113,.026,.408,b*.7,5.461,1.775,0,0,-b*.149),t(dt,.16,.78,.26,b*1.228,4.976,1.55,0,0,b*.21),t(l,.225,.62,.25,b*1.183,4.12,1.41);for(let R=0;R<7;R++)t(R%2===0?jt:dt,.031,.55,.33,b*(.46+.132*R),5.691,.787);n(ot,.021,[b*.18,5.56,1.652],[b*.14,4.68,1.659]),t(dt,.36,.22,.1,b*.69,4.303,1.68);for(let R=0;R<4;R++)t(ot,.31,.017,.028,b*.69,4.227+R*.05,1.74)}const x=new en({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const b of[-1,1]){const M=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([E,T])=>new xe(b*E,T));a(new cc(new hh(M)),x,0,0,1.686);for(let E=0;E<4;E++){const T=M[E],P=M[(E+1)%4];n(dt,.055,[T.x,T.y,1.68],[P.x,P.y,1.68]),n(jt,.016,[T.x,T.y,1.734],[P.x,P.y,1.734])}for(let E=0;E<4;E++)t(jt,.035,.31,.043,b*(.71+.095*E),4.24,1.646);n(kt,.024,[b*.46,4.59,1.78],[b*1.21,4.53,1.68]),t(jt,.13,.44,.06,b*.49,4.04,1.764);for(const E of[3.69,4.39])t(ot,.21,.09,.065,b*.45,E,1.8);n(dt,.045,[b*.44,3.34,2.42],[b*.44,.32,3.76]);for(const E of[-1.12,.86]){t(l,.43,.4,.52,b*1.91,4.55,E);for(const T of[-1,1])a(new Kt(.079,.145,.24,12),jt,b*2.15,4.55+T*.11,E,0,0,b*lt/2),s(dt,.14,.01,b*2.276,4.55+T*.11,E,0,0,lt/2),a(new Kt(.065,.133,.24,12),dt,b*1.89,4.55+.31*T,E,0,0,T>0?lt:0)}for(let E=0;E<3;E++)t(E===1?dt:l,.49,.51,.19,b*1.26,1.77+E*.55,1.62),t(jt,.54,.03,.22,b*1.26,1.54+E*.55,1.62)}for(let b=0;b<11;b++)t(jt,.7,.021,.018,0,3.535,1.65+.084*b);t(dt,.34,.107,.049,0,3.782,1.77),n(ot,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),a(new Kt(.55,.71,.31,24),dt,0,6.01,.74),s(ot,.56,.065,0,6.195,.74),s(dt,.41,.067,0,6.206,.74);for(let b=0;b<24;b++){const R=b*lt/12;s(kt,.021,.048,.497*Math.cos(R),6.24,.74+.497*Math.sin(R))}const v=[];for(let b=0;b<30;b++)v.push(Y(-3.76-.097*b,.016,5+.36*Math.sin(b*.41)));a(new Os(new Na(v),54,.014,5),dt,0,0,0),a(new Kt(.28,.56,.17,12),kt,-6.64,.11,4.78),s(l,.24,.34,-6.64,.36,4.78),s(ot,.26,.057,-6.64,.55,4.78);for(let b=0;b<3;b++){const R=b*lt*2/3;n(dt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(R),.015,4.78+.63*Math.cos(R)])}const S=new mn(1.52,.94,32,6),w=S.attributes.position;for(let b=0;b<w.count;b++)w.setZ(b,.067*Math.sin(14*w.getX(b)+w.getY(b)*3)+.04*Math.cos(w.getX(b)*8));a(S,h,5.49,1.91,3),s(ot,.022,2.48,4.72,1.24,3),t(ot,1.57,.025,.025,5.49,2.39,3),t(kt,.85,.08,.63,-3.8,.41,5,.7);for(let b=0;b<10;b++)for(let R=0;R<6;R++)t(11720427,.06,.04,.062,-4.16+.08*b,.61-.062*R,4.85+.074*R,.7);for(const b of[-1,1])n(ot,.026,[-3.8+b*.34,0,5.29],[-3.8+b*.34,.46,4.93])}if(i.id==="a12"){for(let x=0;x<3;x++){const v=x*lt*2/3,S=Math.cos(v),w=Math.sin(v);s(kt,.28,.09,8+S*1.9,.05,-7+w*1.9),n(kt,.05,[8+1.9*S,.1,-7+1.9*w],[8,1.48,-7]),n(kt,.038,[8+1.9*S,.1,-7+1.9*w],[8,.71,-7])}t(kt,1.05,.58,.92,8,1.04,-7),s(kt,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const p of[-1,1])s(dt,.26,.134,6.4+.48*p,.263,5,0,0,lt/2),s(ot,.17,.14,6.4+.48*p,.263,5,0,0,lt/2),n(ot,.022,[6.4+.41*p,.34,5],[6.4+.28*p,.89,6.28]);t(ot,.58,.04,.04,6.4,.89,6.28),t(kt,.94,.26,1.16,6.4,.52,5);for(let p=0;p<4;p++)s(jt,.07,.72,6.08+p*.17,.91,4.57);t(l,.61,.34,.51,6.48,.79,5.11)}if(f||i.rover){const p=f?4:6.7,y=f?5.4:6.5,x=f?.58:.92,v=f?3:2;for(const S of[-1,1])for(let w=0;w<v;w++){const b=(w/(v-1)-.5)*(f?1.03:2.26),R=f?.165:.39;s(dt,R,.19,p+x*S,R,y+b,0,0,lt/2),s(f?l:jt,R*.65,.2,p+x*S,R,y+b,0,0,lt/2);for(let M=0;M<18;M++){const E=M*lt/9;t(ot,.205,.02,.024,p+x*S,R+R*Math.cos(E),y+b+R*Math.sin(E),E)}n(ot,.032,[p+x*S,R,y+b],[p,.48,y+b*.61])}if(t(l,x*1.58,.36,f?1.38:2.65,p,.5,y),f){for(const w of[-1,1])t(u,.71,.038,1.28,p+.86*w,.72,y,0,0,.12*w),t(dt,.71,.025,1.29,p+.86*w,.687,y,0,0,.12*w);t(kt,.85,.055,1.29,p,.71,y),t(h,.39,.23,.01,p,.5,y+.695),s(ot,.038,.72,p,1.03,y+.38),t(kt,.4,.16,.18,p,1.41,y+.38),t(dt,.47,.18,.123,p,1.416,y+.45);for(const w of[-1,1]){const b=p+.134*w;for(const[R,M,E]of[[.087,.53,ot],[.073,.55,dt],[.047,.564,2707820],[.029,.57,dt]])s(E,R,.02,b,1.414,y+M,lt/2);t(jt,.045,.39,1.42,p+.454*w,.51,y),t(kt,.146,.104,.092,p+.332*w,.606,y+.713),s(dt,.035,.056,p+.332*w,.606,y+.78,lt/2);for(const R of[-.64,0,.64])t(ot,.697,.046,.019,p+.86*w,.723,y+R,0,0,.12*w);for(const R of[.51,1.21])t(ot,.017,.052,1.303,p+R*w,.718+(R-.86)*.12,y);for(let R=0;R<3;R++){const M=p+x*w,E=(R-1)*.515;n(kt,.036,[M,.17,y+E],[p+.51*w,.42,y+E*.54]),n(jt,.022,[M,.184,y+E],[p+.51*w,.39,y+E*.54-.18]),s(ot,.062,.253,M,.165,y+E,0,0,lt/2);for(let T=0;T<8;T++){const P=T*lt/4;n(jt,.009,[M+w*.106,.165,y+E],[M+w*.106,.165+.136*Math.sin(P),y+E+.136*Math.cos(P)])}}}for(let w=0;w<9;w++)s(w%3?ot:dt,.048,.027,p,.784+w*.063,y+.38);const S=[Y(p-.13,.75,y+.25),Y(p-.059,.86,y+.42),Y(p-.071,1.2,y+.42),Y(p,1.376,y+.39)];a(new Os(new Na(S),14,.013,6),dt,0,0,0),s(kt,.155,.079,p,.77,y+.38),t(jt,.42,.095,.31,p+.18,.781,y-.27);for(let w=0;w<8;w++)t(dt,.022,.021,.265,p+.028+w*.044,.836,y-.27);s(ot,.011,.643,p+.326,1.053,y-.49),r(kt,.03,.03,.03,p+.326,1.37,y-.49),d(p-.2,1.12,y-.37,.24)}else{for(const S of[-1,1])t(kt,.55,.64,.1,p+S*.39,1,y-.34,-.21);d(p+.58,1.71,y+.9,.42),s(jt,.023,2,p-.62,1.37,y+.94)}}const m=o();for(const p of m.children)p.castShadow=p.receiveShadow=!0;return m}function w_(i){const e=_i();if(!i.china)for(let t=0;t<39;t++){const n=t/38,r=n<.47?n*10:4.7+(n-.47)*5,s=3.84+Math.sin(n*lt)*1.65+(t%2?.11:-.11)+Math.max(n-.48,0)*11,a=n<.47?-.33:-1.12;for(let o=0;o<9;o++)e.box(4802372,.023,.006,.119,r+(o-4)*.032*Math.cos(a),.006,s-(o-4)*.032*Math.sin(a),0,a)}if(i.rover||i.china){const t=i.china?4:6.7,n=i.china?5.4:6.5;if(i.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,a=s*lt,o=t*.5;for(const c of[-1,1]){const l=o+c*(i.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,o-l*Math.cos(a),.0045,n-.4+l*Math.sin(a),0,a)}}}return e.end()}function T_(i,e,t){const n=Array.from({length:37},()=>{const m=t()*lt*2,p=2+t()**2*28,y=22+p+t()*114;return[y*Math.sin(m),y*Math.cos(m),p]});if(e.custom){n.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let m=0;m<22;m++){const p=t()*2*lt,y=1.9+5*t(),x=13+y+t()*47;n.push([Math.sin(p)*x,Math.cos(p)*x,y])}}function r(m,p){const y=Math.hypot(m,p);if(!e.custom&&y<14)return 0;let x=.28*Math.sin(m*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(m*1.18-p*1.31);x+=e.relief*.47*Math.sin(m*.082)*Math.cos(p*.046);for(const[b,R,M]of n){const E=((m-b)**2+(p-R)**2)/(M*M);E<2.25&&(x+=M*(.075*Math.exp(-12*(E-1)**2)-.24*(1-zr(E,0,1))))}const v=Math.atan2(m,p),S=e.seed,w=1.7+.58*Math.sin(7*v+S)+.32*Math.cos(v*21)+.13*Math.cos(v*49+S)+.06*Math.cos(133*v);return x*(e.custom?zr(y,2,6):zr(y,14,32))+e.relief*w*3.7*zr(y,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const s=new mn(520,520,244,244).rotateX(-lt/2),a=s.attributes.position,o=[];for(let m=0;m<a.count;m++){const p=a.getX(m),y=a.getZ(m),x=r(p,y);a.setY(m,x),s.attributes.uv.setXY(m,p/8,y/8);const v=e.custom?0:Math.exp(-.087*(p*p+y*y)),S=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*y));o.push(S,S*.968,S*.95)}s.setAttribute("color",new et(o,3)),s.computeVertexNormals();const c=on(768,768,(m,p,y)=>{const x=m.createImageData(p,y);for(let v=0;v<x.data.length;v+=4){const S=132+68*t()+31*t();x.data.set([S,S,S,255],v)}m.putImageData(x,0,0);for(let v=0;v<480;v++){const S=t()*p,w=t()*y,b=t()*74+7,R=m.createRadialGradient(S,w,0,S,w,b);R.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),R.addColorStop(1,"#88888800"),m.fillStyle=R,m.fillRect(S-b,w-b,2*b,2*b)}for(let v=0;v<14e3;v++){const S=t()*p,w=t()*y,b=.4+t()**8*5;m.fillStyle="#25252859",m.beginPath(),m.ellipse(S+b*.61,w,b*1.24,b*.68,-.3,0,2*lt),m.fill(),m.fillStyle="#e3dfda6b",m.beginPath(),m.arc(S,w,b*.71,0,2*lt),m.fill()}});c.wrapT=c.wrapS=er,c.anisotropy=4;const l=new en({vertexColors:!0,map:c,bumpMap:c,bumpScale:.026,roughness:1});if(e.id==="a17"){const m=new Nt(new Ja(1.2,29),new en({map:c,color:11626561}));m.rotation.x=-lt/2,m.position.set(-5.6,.003,2.7),m.scale.y=.57,m.receiveShadow=!0,i.add(m)}const u=new Nt(s,l);u.receiveShadow=!0,i.add(u);const h=new Jr(1,2),d=h.attributes.position;for(let m=0;m<d.count;m++){const p=d.getX(m),y=d.getY(m),x=d.getZ(m),v=.86+.15*Math.sin(5*p+3*x)*Math.cos(7*y)+.084*Math.cos(11*x-3*y);d.setXYZ(m,p*v+.21*y,Math.min(.61,y*v),x*v)}h.computeVertexNormals();const f=new tr(h,new en({map:c,bumpMap:c,bumpScale:.067,roughness:1}),2700),g=new Ft,_=new Qe;for(let m=0;m<f.count;m++){const p=t()*lt*2,y=1+t()**2*103,x=Math.cos(p)*y,v=Math.sin(p)*y,S=.018+t()**7*(y<11?.14:y<21?.42:1.56);g.position.set(x,r(x,v)-S*.18,v),g.scale.set(S*(1+t()*.88),S*.77,S),g.rotation.set(t(),t()*6,t()*.7),g.updateMatrix(),f.setMatrixAt(m,g.matrix),f.setColorAt(m,_.setScalar(.18+t()*.49))}return f.castShadow=f.receiveShadow=!0,i.add(f),r}function A_(i,e,t,n){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new Ht;i.add(a);const o=T_(a,t,s);t.custom||a.add(E_(t,s),w_(t));const c=new Bl(16774631,3.48);c.position.set(-33,17,13),c.castShadow=!0;const l=c.shadow;l.mapSize.setScalar(n?1024:2048),Object.assign(l.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),l.camera.updateProjectionMatrix(),l.bias=-15e-5,l.normalBias=.023,l.autoUpdate=!1,l.needsUpdate=!0,e.shadowMap.enabled=!0,a.add(c,c.target,new ph(10859222,12893618,.39));const u=new Ht;i.add(u);const h=[];for(let w=0;w<3e3;w++)h.push(...Y().setFromSphericalCoords(2700,Math.acos(s()),s()*lt*2));const d=new Tt;d.setAttribute("position",new et(h,3)),u.add(new sc(d,new Za({color:8489121,size:1.1,sizeAttenuation:!1})));const f=Math.asin(Math.cos(t.lat*lt/180)*Math.cos(t.lon*lt/180));let g;if(f>0){const w=new fh().load("./maps/2k_earth_daymap.jpg");w.colorSpace=bn,g=new Nt(new zn(28,48,32),new en({map:w,emissiveMap:w,emissive:7638718})),g.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580),g.rotation.set(.46,-.74,-.3),u.add(g)}const _=Y(),m=Y(),p=t.custom?0:t.china?10.9:t.rover?17:14,y={site:t,group:a,sky:u,location:t,altitude:0,speed:0,descent:0,eye:_,reset:x,update:v,dispose:S};y.earthrise=w=>{if(!g)return;const b=-.04+.32*zr(w,0,9);g.position.set(-.24,Math.sin(b),-Math.cos(b)).setLength(1580),g.scale.setScalar(1.52)};function x(){g&&(g.scale.setScalar(1),g.position.set(.35*Math.cos(f),Math.sin(f),-.94*Math.cos(f)).setLength(1580)),y.descent=4,_.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,p+14),v(0,Y(),1)}function v(w,b,R){if(m.copy(_),b.lengthSq()&&(y.descent=0),y.descent){y.descent=Math.max(0,y.descent-w);const V=zr(y.descent,0,4);_.z=p+14*V,_.y=1.64+(t.custom?22:6.36)*V}else{if(y.guided&&b.lengthSq()===0){const G=zr(y.guided,4,10);_.z=p-(t.china?2.25:5.7)*G,_.x=t.china?1.8+1.06*G:1.74-1.96*G}_.addScaledVector(b,w*ba(R*1.9,.06,18)/Math.max(1,b.length()));const V=Math.hypot(_.x,_.z);V>108&&(_.x*=108/V,_.z*=108/V);const H=t.china?1.46:2.41;if(!t.custom&&_.y<(t.china?3.2:6.6)&&Math.hypot(_.x,_.z)<H){const G=Math.atan2(_.z,_.x);_.x=Math.cos(G)*H,_.z=Math.sin(G)*H}_.y=ba(_.y,o(_.x,_.z)+1.64,52)}const M=t.lat*lt/180,E=Math.hypot(_.x,_.z-p)/1737e3,T=Math.atan2(_.x,p-_.z),P=Math.asin(ba(Math.sin(M)*Math.cos(E)+Math.cos(M)*Math.sin(E)*Math.cos(T),-1,1)),z=t.lon+Math.atan2(Math.sin(T)*Math.sin(E)*Math.cos(M),Math.cos(E)-Math.sin(M)*Math.sin(P))*180/lt;y.location={lat:P*180/lt,lon:(z+540)%360-180},y.altitude=_.y-o(_.x,_.z),y.speed=w?m.distanceTo(_)/w/1e3:0,a.position.copy(_).negate(),a.updateMatrixWorld(),l.updateMatrices(c)}function S(){const w=new Set;for(const b of[a,u])b.removeFromParent(),b.traverse(R=>{R.geometry?.dispose(),R.material&&w.add(R.material)});for(const b of w)b.map?.dispose(),b.dispose();l.dispose(),e.shadowMap.enabled=!1}return x(),y}const pn={rate:1,time:0};let eu=1;const Un={get value(){return pn.rate||eu},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(i){pn.rate=eu=10**(Math.max(0,Math.min(1,i))*4-2)},nudge(i){this.set(this.fraction+i/400)},pause(){pn.rate=pn.rate?0:eu}},ka=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],Hf=Y(0,1,0),Lp=[];function pc(i,e,t){for(const[n,r]of i.entries()){const s=ie[r],a=ie[e].p,o=s.p.clone().sub(a);s.orbit={center:a,offset:o,angle:0,omega:2*Math.PI/t[n]},Lp.push(s)}}pc(ka,"sun",[45,67,98,130,178,242,311,402]);pc(["station","moon"],"earth",[1/0,32]);pc(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);pc(["titan"],"saturn",[65]);const Dp=["alpha","beta","proxima"].map(i=>ie[i]),Up=Dp.reduce((i,e)=>i.add(e.p),Y()).divideScalar(3),R_=ie.tris.p.clone().sub(Up),C_=ie.tri.p.clone().sub(ie.tris.p),aa=[Y(-.88,.24,-.15),Y(.76,-.35,.29),Y(.21,.61,-.06)],zo=[Y(-.12,-.62,.04),Y(.43,.43,-.11),Y(-.82,.32,.14)],Gf=[1,.81,.48],Oo=Y();function Ip(i){const e=Math.ceil(i*49),t=i*.83/(e||1);for(let n=0;n<e;n++){for(let r=0;r<3;r++){zo[r].addScaledVector(aa[r],-.32*t);for(let s=0;s<r;s++){Oo.subVectors(aa[s],aa[r]);const a=t*.61/(.087+Oo.lengthSq())**1.5;zo[r].addScaledVector(Oo,a*Gf[s]),zo[s].addScaledVector(Oo,-a*Gf[r])}}for(let r=0;r<3;r++)aa[r].addScaledVector(zo[r],t)}for(let n=0;n<3;n++){const r=aa[n],s=[136e5,129e5,46e5][n];Dp[n].p.set(.52*Math.tanh(r.x),.369+.178*Math.tanh(r.y),-1+.13*Math.tanh(r.z)).multiplyScalar(s).add(ie.tris.p)}}Ip(0);function P_(i){const e=pn.time+=i*pn.rate;for(const t of Lp){const n=t.orbit;n.angle=e*n.omega,t.p.copy(n.offset).applyAxisAngle(Hf,n.angle).add(n.center)}ie.tris.p.copy(R_).multiplyScalar(.93+.07*Math.cos(e*.05)).applyAxisAngle(Hf,e*.008).add(Up),ie.tri.p.copy(ie.tris.p).add(C_),Ip(i*pn.rate)}const ks=new On().setFromEuler(new An(.4,-.51,.3,"ZYX")),Hl=Y(0,0,1).applyQuaternion(ks),Gl={m31:new An(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new An(-Math.acos(.127),0,-.1,"ZYX")},es={blueRing:["进入蓝色星环","m31",()=>Y(.19,-.57,.114).applyEuler(Gl.m31).multiplyScalar(ie.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>Y(-.25,-.71,.066).applyEuler(Gl.opo0328a).multiplyScalar(ie.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>Y(0,0,ie.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>Y(0,0,ie.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>Y(0,0,ie.earth.r*1.36)],aurora:["极地极光","earth",()=>Y(0,0,ie.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>Hl.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>Y(0,7.5,3.6).multiplyScalar(wn)],earthMoon:["地月公转","earth",()=>Y(0,89500,24e3)],rings:["穿入土星环","saturn",()=>Y(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*ie.saturn.r).applyAxisAngle(Y(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>Y(-.21,.046,.085).multiplyScalar(ie.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>Y(0,0,ie.tris.r*9.5)],pale:["回望暗淡蓝点","voyager",()=>Y(0,0,.008)],rise:["月面地出","moon",()=>Y(0,0,ie.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>Y(0,0,ie.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>Y(0,4.3,6.3).multiplyScalar(ie.hole.r)],home:["返回舱外","station"]};for(const i of Ki)es[i.id]=[i.name,"moon",()=>Y(0,0,ie.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])es[i]=["近看"+ie[i].name,i,()=>Y(0,0,ie[i].r*1.055)];function da(i,e=t=>t.d){const t=(s,a,o)=>{const c=Math.max(0,Math.min(1,(s-a)/(o-a)));return 1-c*c*(3-2*c)};if(i===ie.earth||i===ie.moon){const s=i===ie.earth,a=s?ie.moon:ie.earth;return 1-(s?.922:.72)*t(e(a),a.r*3.2,a.r*3.2+12500)}if(i!==ie.sun)return 1;let n=0,r=1;for(const s of ka){const a=ie[s],o=t(e(a),Math.max(76e3,a.r*6),Math.max(76e4,a.r*18));o>n&&(n=o,r=Math.min(1,.015*Math.sqrt(wn*e(i))/i.r))}return 1-(1-r)*n}const Np=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings"],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。先停在远处，看看三颗恒星如何相互牵引。","它们交替靠近、分离。试着追踪其中一颗，猜猜它下一次转向。","suns",15],["tris","三体星","向下靠近三体星，寻找极地上空的实验场。","光网沿山脊延伸，观测者正在同步磁环。"],["tri","智子实验场","前方是质子展开实验。请留意中央的发光球。","抬头看，光网正在越过天顶，包裹整颗三体星。","lab",13],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。"],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm"],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],qt=Np.map(([i,,,e,t=!1,n=7],r)=>[i,id(r,e),t,n]),Kr=Np.map(([,i,e])=>[it(i),zi.startsWith("zh")?it(e):it("下一站 · ")+it(i)]);function Fp(i){return i>zt?Number((i/zt).toPrecision(3))+" 光年/s":i>Ba?Number((i/Ba).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":ri(i)+"/s"}const oa=Y(),L_=new On;function zp(i,e){return oa.copy(i).normalize().applyQuaternion(L_.copy(e).invert()),{angle:Math.atan2(oa.x,oa.y),behind:oa.z>0,aligned:oa.z<-.988}}function Op(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}function D_(i){const e=on(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=Ln;const t=e.image.getContext("2d"),n=new Ht;i.add(n);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Nt(new mn(1.12,.254),new It({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=-.365,s.renderOrder=8090;const a=new Nt(new ac(.023,.07,4),new It({...r,color:16761451}));a.renderOrder=8091,n.add(s,a);let o="",c=0;return function(u,h,d,f,g,_,m,p,y){if(n.visible=h.active&&!h.menu&&(!!y||g>=0||!!p||h.source!=="controller"&&!!d.route),!n.visible)return;n.position.copy(h.head),n.quaternion.copy(h.orientation);const{angle:x,behind:v,aligned:S}=zp(d.route?.sight||f.delta,h.orientation),b=f.id==="voyager"&&g>=0&&qt[g][2]===!0?we.clamp(-f.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(b/1.62),s.scale.setScalar((g>=0?1.22:1)*b/1.62),a.visible=!y&&!S&&g<0&&!p,a.rotation.z=-x,a.position.set(.53*Math.sin(x),.37*Math.cos(x),-1.35),u<c)return;c=u+.16;const R=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,M=y?y.title:p?"星际漫游  ·  旅程已中断":g>=0?"星际漫游   "+String(g+1).padStart(2,"0")+" / "+qt.length+"     "+Kr[g][0]+"   ·   "+(_?"已暂停":d.route?"前往途中":"到站观景"):f.name+(v?" · 身后":"")+"    "+R+"°   "+(_?"暂停":Op(d))+"  "+Fp(_?0:d.speed),E=y?.hint||p||(g>=0?_?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":m:d.route?"距目标 "+ri(f.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),T=it(M),P=m===E?E:it(E),z=T+P;if(z===o)return;o=z,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const V=t.measureText(P).width>944,H=V?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,H,1024,232-2*H,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(T,512,H+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",V){let G=Math.ceil(P.length/2);for(let j=G-3;j<=G+3;j++)if("。！？，、 ".includes(P[j])){G=j+1;break}"。！？，、".includes(P[G])&&G++,t.fillText(P.slice(0,G),512,127,952),t.fillText(P.slice(G),512,188,952)}else t.fillText(P,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,e.needsUpdate=!0}}function U_(i){const e=2*Math.min(i,1-i);return e<=0?0:.5*Math.exp(2-2/e)}const Rs=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),I_=Hl.clone().multiplyScalar(.00902),tu=ks.clone().invert();function Wf(i,e,t,n,r){const s=e.x*e.x+e.y*e.y,a=i.x*e.x+i.y*e.y,o=i.x*i.x+i.y*i.y-t*t,c=a*a-s*o;if(c<0||s<1e-12&&o>0)return 1/0;let l=s<1e-12?-1/0:(-a-Math.sqrt(c))/s,u=s<1e-12?1/0:(-a+Math.sqrt(c))/s;if(Math.abs(e.z)<1e-9){if(i.z<n||i.z>r)return 1/0}else{const h=(n-i.z)/e.z,d=(r-i.z)/e.z;l=Math.max(l,Math.min(h,d)),u=Math.min(u,Math.max(h,d))}return l>=0&&l<=u?Math.max(0,l-5e-5):1/0}const N_=ie.voyager.p.clone().sub(ie.sun.p).setLength(17);class F_{stationLocal=Y();anchor=ie.station;offset=Y(0,0,this.anchor.r*this.anchor.view);heading=Y(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(e){ie.voyager.p.addScaledVector(N_,e),this.route||P_(e),this.locate()}locate(){let e=1/0;for(const n of Qt){n.delta.subVectors(n.p,this.anchor.p).sub(this.offset),n.d=n.delta.length();let r=Rs(n)?n.d-n.r:n.d;n.id==="milky"&&n.d<n.r*.75||r<e&&(e=r,this.nearest=n)}const t=this.stationLocal.copy(ie.station.delta).negate().applyQuaternion(tu);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==ie.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===ie.saturn){const n=ie.saturn,r=Math.abs(n.delta.x*-.188+n.delta.y*.927+n.delta.z*.325)/n.r,s=Math.hypot(n.delta.x,n.delta.y,n.delta.z)/n.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*we.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const n=t?.custom?Y(0,0,e.r*1.008):es[t]?.[2]?.()??(t===!0?Y(0,5e-5,.00169):Y(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&n.applyAxisAngle(Y(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const M=t==="undock";M&&n.copy(Hl).multiplyScalar(.022);const E=this.stationLocal.clone(),T=E.distanceTo(Y(0,0,M?.022:.003));this.route={target:e,detail:t,end:n,from:E,dock:!0,yaw:Math.atan2(n.x,n.z),p:0,duration:we.clamp(T*92+2.5,3,7),length:T};return}const s=e.d,a=M=>Rs(M)||M===ie.station&&e===M&&s>.026&&t!=="cabin",o=Math.max(s,n.length()),c=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),l=e.delta.clone().add(n),u=l.clone().multiplyScalar(.5),h=Y(),d=(M,E)=>{const T=M.clone().normalize(),P=M.length();for(const z of Qt){if(!a(z))continue;const V=E?Y().subVectors(z.p,e.p).sub(n):z.delta.clone(),H=z.r*(z.id==="haumea"?1.4:1.002);if(V.addScaledVector(T,-we.clamp(V.dot(T),0,P)).length()<H*.999999)return!1}return!0},f=l.clone().normalize(),g=Y().crossVectors(f,Math.abs(f.y)<.9?Y(0,1,0):Y(1,0,0)).normalize();for(let M=0;M<256&&(h.subVectors(u,l),!(d(u,!1)&&d(h,!0)));M++){const E=o*.035*1.77**Math.floor(M/32);u.copy(l).multiplyScalar(.5).addScaledVector(g.clone().applyAxisAngle(f,M*2.4),E)}h.subVectors(u,l);const _=u.length(),m=h.length(),p=u.normalize(),y=h.normalize().negate();let x=Math.min(_,m)*.91;for(const M of Qt)if(a(M)){const E=M.delta.clone().addScaledVector(p,-_).length()-M.r*(M.id==="haumea"?1.4:1.002);x=Math.min(x,Math.max(0,E*.97))}const v=[0];for(let M=0;M<80;M++){const E=(M+.5)/80;v.push(v[M]+2*x/80*Y().lerpVectors(p,y,E).length())}const S=_-x,w=m-x,b=S+v[80]+w,R=Math.log10(1+b/Math.min(c,n.length()));this.route={detail:t,yaw:r,target:e,end:n,origin:this.anchor,from:this.offset.clone(),u:p,v:y,arc:v,cut:x,first:S,last:w,length:b,duration:we.clamp(3.1+R*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const n=U_(t.p),r=(t.p<.5?n:1-n)*t.length,s=(t.p>=.5?n:1-n)*t.length;if(t.dock){this.anchor=t.target;const o=we.smoothstep(t.p,0,1),c=t.detail==="undock",l=we.smoothstep(t.p,0,c?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!c,h=we.lerp(t.from.z,c?.022:.003,o),d=u?we.lerp(we.lerp(t.from.z,Math.min(.013,t.from.z),l),.003,we.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-l),t.from.y*(1-l),d).applyQuaternion(ks),this.heading.copy(Hl).multiplyScalar(c?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const o=r-t.first;let c=0;for(;c<79&&t.arc[c+1]<o;)c++;const l=(c+(o-t.arc[c])/(t.arc[c+1]-t.arc[c]||1))/80;this.offset.addScaledVector(t.u,t.cut*l*(2-l)).addScaledVector(t.v,t.cut*l*l),this.heading.lerp(t.v,l).normalize()}const a=2*Math.min(t.p,1-t.p);if(this.speed=a>0?4*n*t.length/(t.duration*a*a):0,this.locate(),t.p===1)return this.route=null,this.speed=0,t.target}move(e,t,n){if(e.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?12:1)*Math.min(1,e.length()),s=e.normalize();this.heading.copy(s);let a=Math.min(r*t,zt*2e7);for(const o of Qt){if(!Rs(o))continue;const c=o.delta.dot(s);if(c<=0)continue;const l=o.r*(o.id==="hole"?1.18:o.id==="haumea"?1.4:1.002),u=o.delta.lengthSq()-c*c;u<l*l&&(a=Math.min(a,Math.max(0,c-Math.sqrt(l*l-u))))}if(!this.cabin&&this.anchor===ie.station){const o=I_.clone().sub(this.offset),c=o.dot(s);if(c>0&&this.stationLocal.z>.00902&&o.addScaledVector(s,-Math.min(a,c)).length()<75e-5)return this.offset.addScaledVector(s,Math.min(a,Math.max(0,c-75e-5))),this.speed=0,this.locate(),"board";const l=s.clone().applyQuaternion(tu);a=Math.min(a,Wf(this.stationLocal,l,.0022,-.0137,.0058),Wf(this.stationLocal,l,.00118,.0057,.00902))}if(this.offset.addScaledVector(s,a),this.cabin&&this.anchor===ie.station){this.offset.applyQuaternion(tu),this.offset.x=we.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=we.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const o=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),l=(this.offset.z>.0054?62e-5:75e-5+6e-4*we.smoothstep(o,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);l<1&&(this.offset.x*=l,this.offset.y*=l),this.offset.applyQuaternion(ks)}this.speed=a/(t||1),this.locate()}}const z_=Math.sqrt(27)/2;function O_(i=768,e=512){const t=new Uint16Array(i*e*4),n=Zd.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let o=0;o<i;o++){const c=2*o/(i-1)-1,l=z_*Math.exp(4*c*Math.abs(c));let u=0,h=1,d=4*Math.PI,f=0,g=0;for(let _=0;_<e;_++){const m=_*r;if(t[(_*i+o)*4]=n(u),!(m>=d))for(let p=0;p<4;p++){const y=1.5*u*u/l-u,x=u+s*h/2,v=h+s*y/2,S=1.5*x*x/l-x,w=u+s*v/2,b=h+s*S/2,R=1.5*w*w/l-w,M=u+s*b,E=h+s*R,T=1.5*M*M/l-M,P=u;u+=s*(h+2*v+2*b+E)/6,h+=s*(y+2*S+2*R+T)/6;const z=Math.atan2(u*Math.sqrt(Math.max(0,1-u/l)),h);for(;g<e&&g*Math.PI/2/(e-1)<=z;){const V=(g*Math.PI/2/(e-1)-f)/Math.max(1e-10,z-f);t[(g*i+o)*4+1]=n(m+s*(p+V)),g++}if(f=z,u<0||u>l){u=u<0?0:l,d=m+s*(p+(u-P)/Math.max(1e-10,Math.abs(h*s))*Math.sign(h));break}}}for(let _=0;_<e;_++)t[(_*i+o)*4+2]=n(d)}const a=new ja(t,i,e,Yn,$r);return a.minFilter=a.magFilter=Ln,a.needsUpdate=!0,a}const B_=`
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
  }`,k_=`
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
`,Bp={transparent:!0,depthWrite:!1,blending:Ls},V_=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function H_(i,e){return new Dn({...Bp,side:rn,forceSinglePass:!0,uniforms:{time:i},vertexShader:V_+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function G_(i,e){const t=H_(e,`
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
    `),n=new Tt,r=[],s=[];for(const o of[-2,-1,1,2])for(let c=0;c<=800;c++){const l=r.length/3;for(let u=0;u<=3;u++){const h=l+u;c&&u&&s.push(h-5,h-4,h-1,h-1,h-4,h),r.push(c*Math.PI/400,u/3,o)}}n.setAttribute("position",new et(r,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(s);const a=new Nt(n,t);return a.frustumCulled=!1,i.add(a),a}function W_(i,e){const t=new Uint8Array(262144);let n=295;for(let o=0;o<t.length;o++)t[o]=(n=Math.imul(n,1664525)+1013904223)>>>24;const r=new ja(t,256,256);r.wrapS=r.wrapT=er,r.magFilter=r.minFilter=Ln,r.needsUpdate=!0;const s=new Dn({...Bp,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
    }`}),a=new tr(new rr(1,1,1),s,16);return a.frustumCulled=!1,i.add(a),a}function Tu(i){const e={value:1};return i.traverse(t=>{const n=t.material;!n||!n.depthTest||(n.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const di=we.smoothstep,nu=Y(),Li=Y(),la=new Ft,Xf=new Qe;function Mh(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const iu=new Map;function X_(i,e){const t=i*13+e;if(iu.has(t))return iu.get(t);const n=new Jr(1,i),r=n.attributes.position,s=Y(),a=Mh(71+e),o=[];for(let u=0;u<12;u++)o.push([Y().setFromSphericalCoords(1,Math.acos(2*a()-1),a()*6.283),.08+a()*.32]);const c=[];for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);const{x:h,y:d,z:f}=s;let g=1+.097*Math.sin(4*h+3*f+e)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*f);g+=.028*Math.sin(12*h+4*f)*Math.cos(7*d+e)+.014*Math.cos(24*f+13*h);for(const[m,p]of o){const y=s.distanceTo(m)/p;y<1.28&&(g+=p*(.07*(1-di(Math.abs(y-1),0,.29))-.24*(1-di(y,.26,1))))}const _=Math.max(.26,.76+(g-1)*1.82+.08*Math.sin(22*d+10*f));c.push(_,_,_),r.setXYZ(u,...s.multiplyScalar(g))}n.setAttribute("color",new et(c,3)),n.deleteAttribute("normal");const l=f_(n,1e-4);return l.computeVertexNormals(),iu.set(t,l),l}function kp(i,e,t,n){const r=[],s=new en({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:n,bumpScale:t?.12:.18});for(const a of[3,10])for(let o=0;o<3;o++){const c=new tr(X_(a,o),s,a===3?e:56);c.frustumCulled=!1,c.instanceMatrix.setUsage(jr),i.add(c),r.push(c)}return{clear(){for(const a of r)a.count=0},draw(a,o,c,l,u,h,d){const f=r[a%3+(u>h*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const g=a*.75487766%1;la.position.set(o,c,l),la.quaternion.copy(d),la.scale.set(u*(.76+.36*g),u*(.55+.45*(a*.317%1)),u*.92),la.updateMatrix(),f.setMatrixAt(f.count,la.matrix),Xf.setHex(t?[13753314,9149356,16771788,12506079][a%4]:[11835261,9538438,7628385,13678237][a%4]),f.setColorAt(f.count++,Xf.multiplyScalar(.66+.38*g))},flush(){for(const a of r)(a.visible=a.count>0)&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}}}function Vp(i){return new On().setFromEuler(new An(i()*6,i()*6,i()*6))}function q_(i,e,t,n){const r=Mh(129),s=new Ht,a=[],o=[],c=[],l=kp(s,590,!0,n);for(let h=0;h<41e3;h++){const d=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const g=Y(f*Math.cos(d),f*Math.sin(d),(r()+r()-1)*.055);a.push(...g),o.push(.94,.87,.75),h<19200&&c.push({p:g,size:.0014+.013*r()**6,q:Vp(r)})}const u=t(s,a,o,2.7);return i.add(s),()=>{Li.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(nu.set(0,0,1),-.2).applyAxisAngle(nu.set(1,0,0),1.24);const h=Math.hypot(Li.x,Li.y),d=Math.hypot(Li.z,Math.max(0,1.18-h,h-2.3)),f=1-di(d,.035,.45);if(s.visible=f>0,i.material.uniforms.strength.value=1-f*.98,!!s.visible){u.material.opacity=.84*f,s.rotation.z=pn.time*.006,Li.applyAxisAngle(nu.set(0,0,1),-s.rotation.z),l.clear();for(let g=0;g<c.length;g++){const{p:_,size:m,q:p}=c[g],y=_.distanceToSquared(Li);if(y>.48||y>m*m*42e3)continue;const x=Math.sqrt(y),v=f*(1-di(x,.36,.69))*di(x/m,1.05,2.6);v>.01&&l.draw(g,_.x,_.y,_.z,m*v,x,p)}l.flush()}}}const Au=xh(2.1),Hp=xh(3.28);function Y_(i){const e=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,Au-e,e-Hp))}function j_(i,e,t){const n=Mh(837),r=[],s=[],a=new Ht;i.add(a);for(let f=0;f<16200;f++){const g=6.283*n(),_=(Au+n()*(Hp-Au))/wn;r.push(Math.cos(g)*_,(n()+n()-1)*.103,Math.sin(g)*_),s.push(.83,.68,.53)}const o=e(a,r,s,2.85),c=Tu(a),l=[];function u(f,g){const _=new Ht,m=[],p=kp(_,240,!1,t);for(let x=0;x<520;x++){const v=Y(n()*2-1,n()*2-1,n()*2-1);m.push({p:v,q:Vp(n),r:.002+.039*n()**5})}i.add(_);const y=Math.min(1e3,1060/f);_.scale.setScalar(f*y),Tu(_).value=1/y,l[g]={group:_,field:p,seeds:m,radius:f}}const h=[18e5,9e4,4200,210,11],d=f=>f-2*Math.floor((f+1)*.5);return(f,g)=>{const _=ie.sun,m=_.d/wn;if(a.visible=m<32,!a.visible){for(const x of l)x&&(x.group.visible=!1);return}const p=1260/Math.max(3,m);a.scale.setScalar(p),a.position.copy(_.delta).multiplyScalar(p/wn),c.value=wn/p;const y=Y_(_.delta);o.material.opacity=(.14+.57*f+.66*(1-di(y,13e4,19e5)))*(1-di(m,17,32));for(let x=0;x<h.length;x++){const v=h[x],S=(1-di(y,1e5+v*.09,32e4+v*.47))*(1-di(g/v,.35,2.5))*(1-f);if(S<=0){l[x]&&(l[x].group.visible=!1);continue}l[x]||u(v,x);const{field:w,group:b,seeds:R}=l[x];b.visible=!0,Li.copy(_.delta).divideScalar(v),w.clear();for(let M=0;M<R.length;M++){const{p:E,r:T,q:P}=R[M],z=d(Li.x+E.x),V=d(Li.y+E.y),H=d(Li.z+E.z),G=z*z+V*V+H*H;if(G>1)continue;const j=Math.sqrt(G),X=(1-di(j,.63,1))*di(j/T,1.2,3.6),fe=x===h.length-1?1:.48;X>.02&&w.draw(M,z,V,H,T*X*S*fe,j,P)}w.flush()}}}const Z_=new fh,ru=new Map,J_={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},Ru=new Map;function qf(i){for(const e of i||[])Ru.get(e)?.()}function mi(i){if(!ru.has(i)){const e=J_[i],t="./maps/"+i,n=e?new ln:Z_.load(t);if(e){let r=!1,s=!1;const a=l=>{n.image&&n.dispose(),n.image=l,n.needsUpdate=!0},o=()=>{if(r=!0,!s)return;Ru.delete(n);const l=new Image;l.fetchPriority="low",l.onload=()=>a(l),l.src=t};Ru.set(n,o);const c=new Image;c.fetchPriority="high",c.onload=()=>{a(c),s=!0,r&&o()},c.onerror=()=>{s=!0,o()},c.src="./maps/preview/"+e+".webp"}n.colorSpace=bn,n.wrapS=er,n.anisotropy=4,ru.set(i,n)}return ru.get(i)}const ti=i=>mi("2k_"+i+".jpg"),Vs=new zn(1,112,72),eo=new mn(2,2),Fn={transparent:!0,depthWrite:!1,blending:Ls},Va={value:0};function $t(i,e,t){const n=new Nt(e,t);return i.add(n),n}const K_=`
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
}`;function $i(i,e,t={}){return new Dn({uniforms:{time:Va,...i},vertexShader:K_,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const Gp=on(256,256,i=>{const e=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,n])=>e.addColorStop(t,"rgba(255,255,255,"+n+")")),i.fillStyle=e,i.fillRect(0,0,256,256)});function gr(i,e,t,n=1){const r=new th(new nc({...Fn,map:Gp,color:e,opacity:n}));return r.scale.setScalar(t),i.add(r),r}function to(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function ii(i,e,t,n){const r=new Tt;r.setAttribute("position",new et(e,3)),r.setAttribute("color",new et(t,3));const s=new sc(r,new Za({...Fn,vertexColors:!0,map:Gp,size:n,sizeAttenuation:!1}));return i.add(s),s}function $_(i){i.background=new Qe(132368);const e=new Ht;i.add(e);const t=$t(e,Vs,new It({map:ti("stars_milky_way"),side:Yt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const n=to(),r=[],s=[];for(let a=0;a<17500;a++){r.push(...Y().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let o=.15+Math.pow(n(),6)*1.8;s.push(o*(.55+n()*.55),o*.85,o*(.65+n()*.8))}ii(e,r,s,3.25),ii(e,r.slice(0,651),s.slice(0,651),7);for(const[a,o,c,l,u,h,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=$t(e,eo,$i({pic:{value:mi(a+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Fn));f.position.set(o,c,l).setLength(3e3),f.lookAt(0,0,0),f.scale.set(u*3e3,h*3e3,1),f.renderOrder=-4}return e.renderOrder=-100,e.traverse(a=>{a.material&&(a.material.transparent=!1,a.material.depthTest=!1,a.material.depthWrite=!1)}),e}const Wp=`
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
`;function Q_(i){const e=[];for(const a of ka){const o=ie[a].orbit,c=Math.hypot(o.offset.x,o.offset.z)/wn;for(let l=0;l<192;l++)for(const u of[l,l+1]){const h=u*Math.PI/96;e.push(c*Math.cos(h),o.offset.y/wn,c*Math.sin(h))}}const t=new Tt;t.setAttribute("position",new et(e,3));const n=new rc(t,new Xs({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const r=new yr(.991,1.01,128),s=new Nt(r,new It({side:rn,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,i.add(s),s}function ey(i,e,t){const{id:n}=e,r=n==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let a;n==="tris"?a=ti("mercury"):n==="jupiter"?a=mi("jupiter-opal.jpg"):r?a=t?ti("earth_daymap"):mi("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?a=mi(n+".webp"):a=ti({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const o=$i({polarNight:{value:!1},nearby:{value:0},moon:{value:n==="moon"},tris:{value:n==="tris"},day:{value:a},night:{value:r?ti("earth_nightmap"):null},clouds:{value:r?t?ti("earth_clouds"):mi("clouds.webp"):null},tint:{value:new Qe(s[n]||16777215)},earth:{value:r},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${Wp}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${k_}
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
    }`);o.transparent=!1,o.depthTest=!0,o.depthWrite=!0,o.blending=Ii,i.userData.maps=[a,o.uniforms.night.value,o.uniforms.clouds.value].filter(Boolean);const c=$t(i,Vs,o);c.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(c.rotation.x=-.205,c.scale.y=.935),n==="haumea"&&c.scale.set(1.38,.65,.84),r&&(c.rotation.x=1.03,$t(i,Vs,$i({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Fn,side:Yt})).scale.setScalar(1.021));let l;if(["saturn","uranus","haumea"].includes(n)){const _=n==="saturn",m=_?1.18:1.72,p=_?2.3:1.86,y=new yr(m,p,240,1),x=y.attributes.position;for(let S=0;S<x.count;S++)y.attributes.uv.setXY(S,(Math.hypot(x.getX(S),x.getY(S))-m)/(p-m),.5);const v=$t(i,y,$i({rings:{value:mi("2k_saturn_ring_alpha.png")},strength:{value:_?1:.42}},`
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
      }`,{transparent:!0,side:rn,depthWrite:!1}));v.rotation.x=-1.24,_&&(l=q_(v,e,ii,ti("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const u=n==="tris"?oy(i):null,h=r?G_(c,Va):null,d=n==="jupiter"?.022:r?.014:n==="moon"?.003:.011;let f=c.rotation.x,g=c.rotation.y;i.userData.tick=()=>{if(o.uniforms.nearby.value=1-we.smoothstep(e.d/e.r,1.035,1.68),c.rotation.y=g+pn.time*d,c.rotation.x=f,h&&(h.visible=e.d/e.r<7,o.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[_,m]=i.userData.focus;if(c.rotation.set(Math.atan(Math.tan((m-.5)*Math.PI)*c.scale.y),(.25-_)*Math.PI*2,0),i.userData.approachFrom){const{rotation:p,path:y}=i.userData.approachFrom;y.p>=.43?i.userData.approachFrom=null:c.quaternion.slerp(p,1-we.smootherstep(y.p,0,.43))}(n==="mars"||n==="jupiter")&&(f=c.rotation.x,g=c.rotation.y-pn.time*d,i.userData.holdFocus||(i.userData.focus=null))}l?.(),u?.(Va.value)}}let Ei;function ty(){if(Ei)return Ei;const i=to(412),e=Float32Array.from({length:2048},()=>.09+.82*i()),t=new Uint8Array(256*256);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let s=5,a=5;for(let o=(n>>3)-1;o<=(n>>3)+1;o++)for(let c=(r>>3)-1;c<=(r>>3)+1;c++){const l=((o&31)*32+(c&31))*2,u=(c+e[l]-r/8)**2+(o+e[l+1]-n/8)**2;a=Math.min(a,Math.max(s,u)),s=Math.min(s,u)}t[n*256+r]=255*Math.min(1,(Math.sqrt(a)-Math.sqrt(s))*2.8)}return Ei=new ja(t,256,256,Ya),Ei.generateMipmaps=!0,Ei.wrapS=Ei.wrapT=er,Ei.minFilter=ji,Ei.magFilter=Ln,Ei.needsUpdate=!0,Ei}function ny(i,e){const t=e.id==="sun",n={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;gr(i,n,6.8,1);const r=gr(i,16768940,19,.59),s=t?mi("sun-detail.jpg"):ti("sun");t&&(s.anisotropy=1,s.wrapT=Ra,i.userData.maps=[s]);const a=Array.from({length:11},()=>new Vt),o=$t(i,Vs,$i({spots:{value:a},cells:{value:t?ty():null},closeUp:{value:0},pic:{value:s},tint:{value:new Qe(n)},solar:{value:t}},`
    uniform sampler2D pic;
    ${Wp}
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
    }`));if(!t){i.userData.tick=u=>{o.rotation.y=u*.005,r.visible=e.d>38*e.r};return}const c=$t(i,eo,$i({pic:{value:ti("sun")}},`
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
    }`,Fn)),l=W_(i,Va);i.userData.tick=u=>{for(let d=0;d<a.length;d++){const f=u*(.041+.025*(.37*d%1))+d*.287,g=Math.floor(f),_=d*5+g;a[d].set(d?(.15+d*.141+g*.381)%1:.25+.003*Math.sin(_),d?.49+.131*Math.sin(_):.503+.001*Math.cos(_),_,f-g)}const h=i.position.length()<i.scale.x*19;r.visible=!h,o.material.uniforms.closeUp.value=1-we.smoothstep(e.d/e.r,1.05,1.7),o.rotation.y=.14*Math.sin(pn.time*.026)+pn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-(e.r*da(e)/e.d)**2))),l.material.uniforms.samples.value=e.d/e.r<1.65?5:9,l.visible=h,l.rotation.y=o.rotation.y}}function iy(i){const e={value:1},t=$t(i,Vs,$i({paths:{value:O_()},noise:{value:ti("sun")},sky:{value:ti("stars_milky_way")},origin:{value:i.position},unit:e},B_,{transparent:!0,side:Yt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,i.userData.tick=()=>{e.value=i.scale.x;const n=Math.min(12.1*e.value,3200);t.scale.setScalar(n/e.value),t.position.copy(i.position).multiplyScalar((n/(12.1*e.value)-1)/e.value)}}function ry(i){const e=new Ht,t=Y(),n={value:0},r=to(97241),s=new Ft;i.add(e);function a(){for(const[o,c]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const l={pic:{value:mi(o+".jpg")},eye:{value:t},fade:n,tilt:{value:o==="m31"}},u=new Dn({...Fn,side:Yt,uniforms:l,vertexShader:`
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
        }`}),h=new tr(eo,u,128);h.frustumCulled=!1;for(let d=0;d<h.count;d++){const f=d<25?320:d<65?880:2400,g=(d<25?.055:d<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(g,g*c*(.38+.62*r()),f),s.updateMatrix(),h.setMatrixAt(d,s.matrix),h.setColorAt(d,new Qe().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(h)}}return o=>{const c=ie.sun,l=Math.log1p(c.d/2e9),u=we.smoothstep(l,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||a(),t.copy(c.delta).multiplyScalar(-l*1.14/c.d),n.value=u*(.59+.14*o))}}function Xp(i,e,t,n){const r=Math.min(1350,e.length/3),s=new vp().copy(eo);s.instanceCount=r;const a=(c,l,u)=>s.setAttribute(c,new Fl(new Float32Array(l),u));a("center",e.slice(0,r*3),3),a("tint",t.slice(0,r*3),3),a("radius",Array.from({length:r},()=>24e-5+.001*n()**6),1);const o=$t(i,s,new Dn({...Fn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return o.frustumCulled=!1,o}function sy(i,e,t,n){const r=e.id==="m31",s=new Ht;s.rotation.copy(Gl[e.id]),i.add(s);const a=$t(s,new zn(1.38,36,22),new Dn({transparent:!0,depthWrite:!1,side:Yt,uniforms:{survey:{value:t},blue:{value:r}},vertexShader:`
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
      }`,blending:Nu,blendSrc:Fu,blendDst:Ta}));a.renderOrder=-2;const o=[],c=[],l=new Qe;for(let f=0;f<56e3;f++){const g=n()<(r?.13:.39),_=n()*Math.PI*2,m=n()+n()+n()-1.5,p=g?n()**1.6*(r?.29:.54):r?(n()<.63?.59:.85)+m*.118-.035*Math.sin(2*_+m+7.7):.24+n()*.73,y=(n()+n()+n()-1.5)*(g?.045+.69*p:r?.048:.027);o.push(Math.cos(_)*p,Math.sin(_)*p,y),l.setHex(g||!r?n()<.35?16764050:16774122:n()<.13?16169983:n()<.46?11919103:4750846),c.push(...l.multiplyScalar(.14+.85*n()**4))}const u=ii(s,o,c,3.1),h=ii(s,o.slice(0,11250),c.slice(0,11250),16),d=Xp(s,o,c,n);i.userData.tick=()=>{const f=i.position.length()/i.scale.x,g=1-we.smoothstep(f,.56,2.9),_=we.smoothstep(1/f,.035,.36);u.material.opacity=(r?.43:.17)*_+.98*g,h.material.opacity=(r?.11:.028)*_+.125*g,h.material.size=15+36*g,d.visible=g>.01,d.material.uniforms.gain.value=g}}function ay(i,e){const t=to(369),n=[],r=[];if(e.id==="milky"){for(let f=0;f<54e3;f++){const g=t()**.84,_=f%4*Math.PI/2+(g-.52)*5.6+(t()+t()-1)*(.57+.22/g)+.085*Math.sin(48*g+f%4),m=(t()+t()-1)*(.046+.2*Math.exp(-12*g));n.push(g*Math.cos(_),g*Math.sin(_),m);const p=new Qe(g<.21?16768933:t()<.09?16742297:t()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+t()*.8))}ii(i,n,r,3.3),ii(i,n.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,gr(i,16766626,.79,1.45),gr(i,16772520,.24,1.3);const l=gr(i,16757061,.092,2);l.position.x=.52;const u=$t(i,new si(.026,.0024,6,36),new It({color:16760131}));u.position.x=.52;const h=on(512,88,f=>{f.fillStyle="#ffdc88",f.font="bold 54px system-ui",f.textAlign="center",f.fillText(it("太阳 · 猎户臂"),256,64,478)}),d=new th(new nc({map:h,transparent:!0,depthWrite:!1}));i.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const f=ie.sun.d/zt,g=Math.max(i.userData.approach||0,we.smoothstep(Math.log10(1+f),1.1,4.63));l.visible=u.visible=g>.34,d.visible=g>.52&&!i.userData.quiet;for(const _ of i.children)_.isPoints&&(_.material.opacity=(_.material.size>5?.19:1.7)*g);for(const _ of i.children)_.isSprite&&_!==d&&_!==l&&(_.visible=g>.12)};return}const s=mi(e.id+".jpg");if(Gl[e.id])return sy(i,e,s,t);const a=$t(i,eo,$i({mixPhoto:{value:1},pic:{value:s}},`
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
    }`,{...Fn,side:rn})),o={heic0506a:.694,heic0602a:.782}[e.id];a.scale.set(1.32,1.32*o,1);const c=()=>{const l=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});l.canvas.width=l.canvas.height=256,l.drawImage(s.image,0,0,256,256);const u=l.getImageData(0,0,256,256).data;for(let _=0;_<196e3;_++){const m=t(),p=t(),y=4*((m*256|0)+(p*256|0)*256),x=Math.hypot(m-.5,p-.5);x>.47||t()<Math.max(0,(x-.3)*5.9)||u[y+1]<t()*265+15||(n.push((m-.5)*2.64,(.5-p)*2.64*o,(t()+t()-1)*.14),r.push(u[y]/255,u[y+1]/255,u[y+2]/220))}const h=ii(i,n,r,3.2),d=ii(i,n.slice(0,18e3),r.slice(0,18e3),20),f=ii(i,n.slice(0,4200),r.slice(0,4200),7),g=Xp(i,n,r,t);i.userData.tick=()=>{const _=1-we.smoothstep(i.position.length()/i.scale.x,.82,2.21);a.material.uniforms.mixPhoto.value=1-_,a.visible=_<1,h.material.opacity=.68+_*1.7,d.material.opacity=.045+.23*_,d.material.size=18+65*_,f.material.opacity=_*1.65,g.visible=_>.01,g.material.uniforms.gain.value=_}};s.image?c():s.onUpdate=()=>{s.onUpdate=null,c()}}function oy(i){const e={value:0},t={value:0},n=$t(i,Vs,$i({amount:e,exterior:t},`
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
    }`,{...Fn,side:rn}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),r=>{const s=ie.tri.obj?.userData.start;n.visible=s!=null&&r>s+1.1,t.value=we.smoothstep(ie.tris.d/ie.tris.r,1.1,1.7),n.visible&&(e.value=Math.min(1,(r-s-1.1)/5.6))}}function ly(i){const e=to(417),t=gr(i,2581724,3,.46);t.position.z=-.9;const n=new tr(new Kt(.04,.115,1,5),new en({color:2373208,metalness:.5}),320),r=new Ft,s=[],a=[];for(let S=0;S<320;S++){const w=(e()-.5)*9,b=-.85-e()*4,R=.24+e()**2*1.1;r.position.set(w,R*.5-.69,b),r.scale.set(.47,R,.47),r.updateMatrix(),n.setMatrixAt(S,r.matrix);for(let M=0;M<6;M++)s.push(w,R-.67-M*.031,b+.024),a.push(.05,.72,.98)}i.add(n),ii(i,s,a,4);const o=new en({color:1848393,metalness:.56,roughness:.31}),c=new It({color:4517604}),l=new It({color:16759654}),u=$t(i,new Kt(1.51,1.68,.14,48),o);u.position.y=-.53;const h=[];for(let S=0;S<3;S++){const w=y_([6291444,16757856,12295679][S],S);w.position.set((S-1)*.79,-.46,S===1?-.68:.36),w.scale.setScalar(S===1?1.83:1.64),i.add(w),h.push(w)}for(let S=0;S<9;S++){const w=$t(i,new si(.22+.144*S,.003,5,88),S%4?c:l);w.rotation.x=1.571,w.position.y=-.454}const d=$t(i,new Kt(.213,.34,.21,12),o);d.position.y=-.36;const f=$t(i,new Kt(.018,.107,.51,32,1,!0),new It({...Fn,color:3604479,opacity:.19}));f.position.y=.003;const g=new Ht;i.add(g),g.position.set(0,.19,.26);for(let S=0;S<4;S++){const w=$t(g,new si(.19+S*.035,.004,6,72),S%2?c:l);w.rotation.set(S*1.18,.8+S*.66,0),$t(w,new zn(.018,10,8),l).position.x=.19+S*.035}const _=$t(i,new Jr(.081,2),l);_.position.copy(g.position),gr(_,16748604,.85,1.5);const m=$t(_,new Jr(.133,1),new It({...Fn,color:5700844,wireframe:!0})),p=[],y=[];for(let S=0;S<64;S++){const w=S*2.4;for(let b=0;b<32;b++)for(const R of[b,b+1]){const M=R/32,E=.018+M*M*(1.4+Math.sin(w)*.84);p.push(E*Math.cos(w+M*2),M*4.6,E*Math.sin(w+M*2)),y.push(.31+M*.29,.81,1)}}const x=new Tt;x.setAttribute("position",new et(p,3)),x.setAttribute("color",new et(y,3));const v=new rc(x,new Xs({...Fn,vertexColors:!0}));i.add(v),v.position.set(0,.19,.26),i.userData.tick=S=>{const w=S-(i.userData.start??1/0),b=we.smoothstep(w,0,2.2);h.forEach((R,M)=>{R.rotation.y=(1-M)*.74+.018*Math.sin(S*.38+M),R.userData.animate(S,b)}),g.rotation.set(S*.51,S*.62,S*.19),g.scale.setScalar(1+Math.sin(b*Math.PI)*.69-b*.77),_.rotation.y=S*.5,m.rotation.x=S,_.position.y=.19+2*b*b,_.scale.setScalar(1-b*.975),v.visible=b>0,v.scale.setScalar(.02+.98*b),v.rotation.y=S*.42,v.material.opacity=(.16+.7*Math.sin(b*Math.PI))*b}}function cy(i){const e=["alpha","beta","proxima"].map((r,s)=>{const o=new Tt,c=new Qe([16768141,16750675,16731447][s]),l=new Tn(new Float32Array(276),3).setUsage(jr),u=[];for(let d=0;d<92;d++)u.push(...c.clone().multiplyScalar((1-d/92)**1.5));o.setAttribute("color",new et(u,3)),o.setAttribute("position",l);const h=new nh(o,new Xs({...Fn,vertexColors:!0,opacity:.87}));return h.frustumCulled=!1,i.add(h),{star:ie[r],line:h,vertices:l,past:Array.from({length:92},()=>Y()),count:0}});let t=-1/0;const n=Y();return()=>{const r=ie.tris,s=r.d<2e6,a=s&&pn.time-t>=.035;for(const o of e){const{star:c,line:l,past:u,vertices:h}=o;if(l.visible=s,!s){o.count=0;continue}a&&(u.unshift(u.pop().subVectors(c.p,r.p)),o.count=Math.min(o.count+1,u.length-1));for(let d=0;d<=o.count;d++)n.copy(d?u[d-1]:c.delta),d&&n.add(r.delta),n.setLength(1250+14*Math.log1p(n.length())),h.setXYZ(d,n.x,n.y,n.z);h.needsUpdate=!0,l.geometry.setDrawRange(0,o.count+1)}a&&(t=pn.time)}}function uy(i,e,t,n=i){const r=$_(i),s=ry(i),a=cy(i),o=new Bl(16773852,3.45);o.position.set(-4,6,4);const c=new Bl(8960767,2);c.position.set(3,-4,-1),i.add(new ph(13492223,6257579,1.17),o,c,e);const l=v_(),u=Y();n.add(l);const h=m_(),d=Y(),f=new On;let g=0;e.add(h),h.scale.setScalar(.39);const _=[-1,1].map(W=>{const te=gr(h,4574975,.5,1);return te.position.set(W*.3,-.34,.26),te}),m=new Tt,p=new Float32Array(1080);m.setAttribute("position",new Tn(p,3).setUsage(jr));const y=new rc(m,new Xs({...Fn,color:10079999,opacity:.4}));y.frustumCulled=!1,i.add(y);const x=Y(0,0,-1),v=new Ht;i.add(v);const S=Q_(v),w=S.clone();i.add(w);let b=0,R=0,M=null;const E=Y(),T=Y(),P=j_(i,ii,ti("moon"));function z(W){const te=new Ht;if(W.id==="station"){const _e=p_(),Pe=__();_e.quaternion.copy(ks),Pe.quaternion.setFromRotationMatrix(new wt().lookAt(Y(0,0,1).applyQuaternion(ks),Y(),Y(0,1,0))),te.add(_e,Pe),te.userData.tick=de=>{Pe.visible=W.d<.11,Pe.visible&&Pe.userData.tick(de)}}else W.id==="voyager"?te.add(g_(mi("record.jpg"))):W.id==="tri"?ly(te):W.id==="hole"?iy(te):W.id==="horizon"?te.name="Observable horizon":W.id==="belt"?te.name="Main belt waypoint":W.section===4?ay(te,W):W.kind==="恒星"?ny(te,W):ey(te,W,t);W.section<3&&(te.userData.kmPerUnit=Tu(te)),W.obj=te,i.add(te)}const V=new Map;let H=!1;function G(W,te){let{d:_e,r:Pe,id:de}=W;const q=b>0&&(ka.includes(de)||de==="moon"||de==="sun"),$=M?.presentation&&M.target===ie.tris&&(de==="alpha"||de==="beta"||de==="proxima"),oe=$||M?.target===W||!(b>.02&&!q&&W.section<3)&&!(de==="milky"&&ie.sun.d<zt*12)&&(q||(Pe/_e>.0012||W.kind==="恒星"&&Pe/_e>14e-5)&&!(de==="milky"&&_e<Pe*.06));if(W.section===4&&de!=="hole"&&Pe/_e<.074&&M?.target!==W||!oe){W.obj&&(W.obj.visible=!1);return}W.obj||z(W);const me=W.obj;if(me.visible=!0,Pe/_e>.06&&qf(me.userData.maps),me.userData.maps)for(const Ye of me.userData.maps)V.set(Ye,te);const Le=Math.min(1e3,(1250+14*Math.log1p(_e))/Math.max(_e,Pe));me.position.copy(W.delta).multiplyScalar(Le);const tt=W.section<3?da(W):1;if(me.scale.setScalar(Le*(de==="station"||de==="voyager"?.001:Pe*tt)),de==="moon"&&me.scale.multiplyScalar(1+.7*R),q){const Ye={sun:.21,jupiter:.16,saturn:.105,earth:.076,moon:.03,venus:.074,mercury:.047,mars:.059,neptune:.109,uranus:.111}[de];me.scale.lerp(E.setScalar(Ye*v.scale.x),b),me.position.lerp(T.copy(W.delta).multiplyScalar(v.scale.x/wn),b),de==="moon"&&(T.subVectors(W.p,ie.earth.p),T.y=0,me.position.addScaledVector(T.normalize(),.177*v.scale.x*b))}if($){const Ye=we.smoothstep(M.p,.14,1),D=T.subVectors(W.p,ie.tris.p);D.z-=M.end.length();const st=1250+14*Math.log1p(D.length());me.position.copy(D).setLength(st),me.scale.setScalar(st*Pe*Ye/D.length()),me.visible=Ye>0}else if(M?.target===W&&M.presentation){const{direction:Ye,start:D,end:st}=M.presentation,Ue=we.smoothstep(M.p,0,1),he=we.lerp(D,st,Ue*(.26+.74*Ue)),ge=Math.min(_e,Math.max(Pe,Pe/he)),nt=Math.min(1e3*ge,1250+14*Math.log1p(ge));me.position.copy(Ye).multiplyScalar(nt),me.scale.setScalar(nt*he*(de==="station"||de==="voyager"?.001/Pe:1))}else if(M?.target===W&&M.disc){const Ye=M.disc,D=we.smoothstep(M.p,0,1),st=Math.log(Ye.initial/_e)/Ye.logDistance,Ue=Number.isFinite(st)&&Math.abs(Ye.logDistance)>.2?we.clamp(st,0,1):D;Ye.last=Math.max(Ye.last,.72*Ue+.28*D),me.scale.setScalar(me.position.length()*Ye.start*Math.exp(Ye.logAngle*Ye.last))}if(M?.target===W&&M.sight&&!M.presentation&&!b){const Ye=me.position.length();me.position.copy(M.sight).multiplyScalar(Ye)}$&&!me.visible||(me.userData.kmPerUnit&&(me.userData.kmPerUnit.value=_e/Math.max(1e-9,me.position.length()),W.angularRadius=me.scale.x*(de==="station"?Pe*1e3:1)/me.position.length()),me.userData.approach=M?.target===W&&M.presentation?we.smoothstep(M.p,.08,.46):0,me.userData.quiet=H,me.userData.tick?.(te))}let j=0,X;function fe(W,te,_e){if(_e){if(_e.diagram=b,_e.moonBoost=R,!_e.dock&&te!=="system"&&W.id!=="belt"&&W.id!=="horizon"&&W.d>_e.end.length()*5){const Pe=q=>Y().subVectors(q.p,W.p).sub(_e.end).length(),de=W.r*da(W,Pe)/_e.end.length();_e.presentation={direction:_e.sight||_e.end.clone().normalize().negate(),start:Math.min(de,W.r/W.d),end:de}}if(W.section<3&&(ka.includes(W.id)||W.id==="moon"||W.id==="sun")&&te!=="system"){const Pe=$=>Y().subVectors($.p,W.p).sub(_e.end).length(),de=W.obj?.visible&&W.angularRadius||da(W)*W.r/W.d,q=da(W,Pe)*W.r/_e.end.length();_e.disc={initial:W.d,start:de,logAngle:Math.log(q/de),logDistance:Math.log(W.d/_e.end.length()),last:0}}}X&&(X.userData.focus=null),W.obj||z(W),X=W.obj,W.id==="moon"&&(X.userData.approachFrom=_e?.landing?{rotation:W.obj.children[0].quaternion.clone(),path:_e}:null),X.userData.holdFocus=_e?.guided||!!te,X.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[te]??{jupiter:[.647,.373],mars:[.284,.45]}[W.id],qf(W.obj.userData.maps)}function Me(W,te,_e,Pe,de){l.visible=!e.userData.hideBody&&!W.menu&&(W.active||!e.userData.suit),l.visible&&l.userData.pose(W.active?W.head:e.position,W.active?W.look:e.getWorldDirection(u),W.active?te:null,_e,W.active?W.suitRotation:null,Pe,de)}return{draw:G,prepare:fe,pose:Me,update(W,te,_e,Pe,de,q,$,oe=0,me=null){M=me,H=te.active&&te.source==="controller";const Le=me?d.set(0,0,-1).applyQuaternion(te.active?te.suitRotation:e.quaternion):$;if(Me(te,_e,de,Pe,Le),y.visible=q>.012,y.visible){j=(j+Pe*(.14+q*1.46))%1,y.quaternion.setFromUnitVectors(x,me?.sight||$),y.material.opacity=q*(te.active?.37:.68);for(let he=0;he<180;he++){const ge=he*2.4,nt=(he*.61803+j)%1,Se=1.4+he*.3781%1*4.5;for(let Xe=0;Xe<2;Xe++){const At=he*6+Xe*3;p[At]=Math.cos(ge)*Se,p[At+1]=Math.sin(ge)*Se,p[At+2]=nt*19-15+Xe*(.04+q*1.85)}}m.attributes.position.needsUpdate=!0}for(const[he,ge]of V)W-ge>(t?4:12)&&(he.dispose(),V.delete(he));Va.value=W;const tt=ie.sun.d/wn;a(),s(q),r.visible=!0;const Ye=ie.sun.d>zt*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*we.smoothstep(ie.sun.d/zt,1e3,38e3)),r.userData.far!==Ye){r.userData.far=Ye,r.children[0].visible=!Ye;for(const he of r.children.slice(1))he.isPoints?he.material.opacity=Ye?.32:1:he.visible=!Ye}if(b=we.smoothstep(Math.abs(ie.sun.delta.y)/wn,.32,2.9)*(1-we.smoothstep(tt,16,38)),b>0)for(const he of Qt)he.section===2&&(b*=we.smoothstep(he.d/he.r,10,90));const D=ie.earth,st=ie.moon.orbit.offset;if(R=we.smoothstep(D.d,48e3,79e3)*(1-we.smoothstep(D.d,25e4,42e4))*we.smoothstep(Math.abs(D.delta.y),29e3,7e4),M){const he=we.smoothstep(M.p,0,1);b=M.diagram*(1-he)+(M.detail==="system"?he:0),R=M.moonBoost*(1-he)+(M.detail==="earthMoon"?he:0)}if(w.visible=R>.01,w.visible){const he=(1250+14*Math.log1p(D.d))/D.d;w.position.copy(D.delta),w.position.y+=st.y,w.position.multiplyScalar(he),w.scale.setScalar(Math.hypot(st.x,st.z)*he)}P(b,oe),v.visible=b>.01,v.visible&&(v.scale.setScalar(1260/Math.max(tt,3)),S.position.subVectors(ie.earth.p,ie.sun.p).divideScalar(wn),S.position.y+=ie.moon.orbit.offset.y/wn,S.scale.setScalar(.186),v.position.copy(ie.sun.delta).multiplyScalar(v.scale.x/wn));const Ue=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(W*1.4),-3.6),h.scale.setScalar(.39*Ue*(M?.landing?1-we.smoothstep(M.p,.28,.56):1)),h.visible=!te.active&&e.userData.suit&&!e.userData.cabin&&!M?.landing?.transfer,h.visible){g=we.damp(g,de,6,Pe),d.copy(Le).applyQuaternion(f.copy(e.quaternion).invert());const he=de*d.x;h.rotation.x=we.damp(h.rotation.x,-.35-g*.46+de*d.y*.49,6,Pe),h.rotation.y=we.damp(h.rotation.y,.6-.9*he,6,Pe),h.rotation.z=we.damp(h.rotation.z,-.32-.38*he+.045*Math.sin(W*.97),6,Pe),_.forEach(ge=>{ge.scale.set(.38,.52+g*.82,1),ge.material.opacity=.72+g*.95})}}}}const hy=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>i+"-"+t));function fy(){const i=new Ht,e=new zn(1,10,8),t=new en({roughness:.68}),n=[0,1].map(()=>{const f=new tr(e,t,32);return f.frustumCulled=!1,f.userData.wrist=new U,f.userData.toward=new U,f.instanceMatrix.setUsage(jr),i.add(f),f}),r=new Qe,s=new Ft,a=new U(0,1,0),o=new U,c=o.clone(),l=o.clone(),u=o.clone(),h=o.clone();function d(f,g,_,m,p){for(const x of n)x.visible=!1;for(const x of m||_){let b=function(R,M,E,T){s.scale.set(M,E,T),s.updateMatrix(),S.setMatrixAt(w,s.matrix),S.setColorAt(w++,r.setHex(R))};var y=b;const v=m?x.s:x;if(!m&&!v.hand)continue;const S=n[v.handedness==="left"?0:1];let w=0;if(v.hand){const R=T=>{const P=v.hand.get(T);return P&&f.getJointPose(P,g)?.transform.position},M=R("wrist"),E=R("middle-finger-phalanx-proximal");if(!M||!E)continue;u.copy(M),h.subVectors(E,u).normalize();for(const T of hy){o.copy(u);for(let P=0;P<T.length;P++){const z=R(T[P]);if(!z)break;c.copy(z);const V=P<2?.019:.0115;s.position.lerpVectors(o,c,.5),s.quaternion.setFromUnitVectors(a,l.subVectors(c,o).normalize()),b(P===T.length-1?6385798:14936559,V,o.distanceTo(c)*.5+.009,V),o.copy(c)}}}else{const R=v.gripSpace&&f.getPose(v.gripSpace,g)?.transform;if(!R)continue;s.position.copy(R.position),s.quaternion.copy(R.orientation),b(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(s.quaternion),u.copy(s.position).addScaledVector(h,-.066);const M=v.handedness==="left"?-1:1;for(let E=0;E<4;E++)s.position.set(.009*M,.045-E*.027,-.039+.004*E).applyQuaternion(s.quaternion).add(R.position),b(15134453,.041,.014,.025);s.position.set(-.036*M,.034,-.011).applyQuaternion(s.quaternion).add(R.position),b(13029853,.023,.032,.044)}p&&u.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(a,h),s.position.copy(u).addScaledVector(h,.019),b(15265268,.047,.048,.047),s.position.copy(u),b(6583948,.052,.021,.052),S.userData.wrist.copy(u),S.userData.toward.copy(h),S.count=w,S.visible=!0,S.instanceMatrix.needsUpdate=S.instanceColor.needsUpdate=!0)}}return{group:i,draw:d}}const Bo=new U,Es=new U,su=new On;function dy(i,e,t,n=0){if(su.copy(i.quaternion).invert(),Es.subVectors(e,i.position).applyQuaternion(su),Bo.copy(t).applyQuaternion(su),Bo.z>=-.001||Es.z<=0)return 1/0;const r=-Es.z/Bo.z;return Es.addScaledVector(Bo,r),Math.abs(Es.x)<=i.scale.x/2+n&&Math.abs(Es.y)<=i.scale.y/2+n?r:1/0}function py(i){const e=new i.Vector3,t=new i.Vector3;let n=null,r=null;function s(){n=r=null}function a(o,c,l,u,h){let d=!1,f=!1;for(const g of u){if(!g.hand)continue;const _=S=>{const w=g.hand.get(S);return w&&c.getJointPose(w,l)?.transform.position},m=_("wrist"),p=_("index-finger-phalanx-proximal"),y=_("index-finger-tip");if(!m||!p||!y)continue;const x=g.handedness==="right"?n:r;if(!(p.y>h.y-(x==null?.32:.39))||Math.hypot(p.x-h.x,p.z-h.z)<.16)continue;if(g.handedness==="left"){f=!0;continue}if(g.handedness!=="right")continue;const v=Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z);e.subVectors(y,p),v>.03&&v<.16&&e.length()>v*(x==null?.56:.45)&&(e.normalize(),n==null?t.copy(e):t.lerp(e,.48).normalize(),d=!0)}return d?(n??=o,f?r??=o:r=null,o-n<180?null:{direction:t,boost:r!=null&&o-r>=180}):(s(),null)}return{sample:a,reset:s}}function qp(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function my(){const i=new Map;let e=null;function t(){i.clear(),e=null}function n(r,s,a,o,c=null,l=null){const u=[];for(const f of i.keys())o.includes(f)||i.delete(f);for(const f of o){if(!qp(f))continue;const g=s.getPose(f.targetRaySpace,a)?.transform;if(!g){i.delete(f);continue}const _=f.gripSpace&&s.getPose(f.gripSpace,a)?.transform||g,{position:m,orientation:p}=_;let y=i.get(f);y||(y={p:m,q:p,last:-1/0},i.set(f,y));const x=Math.hypot(m.x-y.p.x,m.y-y.p.y,m.z-y.p.z),v=Math.abs(p.x*y.q.x+p.y*y.q.y+p.z*y.q.z+p.w*y.q.w),S=l&&m.y>l.y-.49&&Math.hypot(m.x-l.x,m.z-l.z)>.12,w=r-y.last<2800||f===e&&S,b=w?x>.008||v<.9998:x>.035||v<.996,R=f.gamepad?.buttons||[],M=f.gamepad?.axes||[],E=f===c||R.some(P=>P.pressed||P.value>.15),T=E||R.some(P=>P.touched)||M.some(P=>Math.abs(P)>.18);if((b||T)&&(y.last=r,y.p=m,y.q=p),w||b||T){const P=R[0]?.pressed||f===c?5:R[5]?.pressed?4:f===e?3:E?2:1;u.push({s:f,ray:g,buttons:R,axes:M,priority:P})}}let h=null;for(const f of u)(!h||f.priority>h.priority||f.priority===h.priority&&f.s===e)&&(h=f);const d=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:d}}return{sample:n,reset:t}}const gy=1e3,vy=.73,xy=.075,_y=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],yy=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function My(i,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let n;try{n=_y.map(R=>{const M=e.hand.get(R);return M?i.getJointPose?.(M,t)?.transform.position:null})}catch{return null}if(!n.every(yy))return null;const[r,s,a,o,c,l]=n,u=a.x-o.x,h=a.y-o.y,d=a.z-o.z,f=s.x-r.x,g=s.y-r.y,_=s.z-r.z,m=Math.hypot(u,h,d),p=Math.hypot(f,g,_);if(m<.025||m>.16||p<.025||p>.19)return null;const y=h*_-d*g,x=d*f-u*_,v=u*g-h*f,S=Math.hypot(y,x,v);if(S<m*p*.45)return null;const w=x/S*(e.handedness==="left"?-1:1),b=(R,M)=>{const E=R.x-M.x,T=R.y-M.y,P=R.z-M.z;return(E*f+T*g+P*_)/p>=p*.37};return{normalY:w,openFingers:b(c,s)&&b(l,a),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function Sy(){let i=null,e=null,t=0,n=null;const r=()=>{i=null,e=null,n=null,t=0};function s(a,o,c,l,u){let h=null,d=null,f=!1;const g=u.position,_=u.matrix,m=-(_?.[8]??0),p=-(_?.[10]??1),y=Math.hypot(m,p);for(const v of l){const S=My(o,v,c);if(!S)continue;f=!0;const{point:w,normalY:b,openFingers:R}=S,M=w.x-g.x,E=w.z-g.z,T=w.y-g.y,P=y<.2||(M*m+E*p)/y>.1,z=R&&b>=vy&&T>=-.67&&T<=.24&&P&&Math.hypot(M,E)<1.05;v.handedness===n&&!z&&(n=null),!(v.handedness===n||!z)&&(!h||v===i)&&(h=v,d=w)}if(!h)return i=null,e=null,{tracked:f,progress:0,anchor:null,open:!1};(i!==h||!e||a<t||Math.hypot(d.x-e.x,d.y-e.y,d.z-e.z)>xy)&&(i=h,e=d,t=a);const x=Math.max(0,Math.min(1,(a-t)/gy));return x===1?(n=h.handedness,i=null,e=null,{tracked:f,progress:x,anchor:d,open:!0}):{tracked:f,progress:x,anchor:d,open:!1}}return{reset:r,sample:s}}function Yf(){let i=null,e=0,t=!1;return(n,r,s=!1)=>{(i!==n||r<e)&&(i=n,e=r,t=!1);const a=i==null?0:Math.min(1,(r-e)/1e3),o=i!=null&&!t&&(s||a===1);return o&&(t=!0),{progress:a,fire:o}}}function au(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function by(i,e,t,n){const r=d=>{const f=e.hand.get(d);return f&&i.getJointPose(f,t)?.transform.position},s=r("thumb-tip"),a=r("index-finger-tip"),o=r("index-finger-metacarpal"),c=r("pinky-finger-metacarpal"),l=r("wrist"),u=r("middle-finger-phalanx-proximal"),h=l&&u?au(l,u):o&&c?au(o,c):0;return!!(s&&a&&h>.025&&au(s,a)/h<(n?.46:.28))}const wi=i=>it(i.split("|")[0]),Ti=Math.PI*2,jf=i=>Math.abs(i)>.18?i:0;function Ey(i,e,t,n,r){const[s,a,o]=r.colors,c=new i.Group,l=new i.PerspectiveCamera(60,1,.045,n.far);l.layers.mask=n.layers.mask,c.add(l),r.gloves&&c.add(r.gloves.group),c.renderOrder=1e4;const u=()=>new i.Vector3,h=u(),d=u(),f=u(),g=u(),_=u();let m;const p=new i.Quaternion,y=new i.Vector3(0,1,0),x=new i.Quaternion,v=u().set(1,0,0),S=Sy(),w=Yf(),b=Yf(),R=new Map,M=my();let E=null;const T={head:u(),look:u(),suitRotation:new i.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new i.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:is,draw:ro};T.openMenu=()=>{m&&Bi(m)};let P,z=!1,V=0,H=!0,G=!1,j=!1,X=!1,fe=!1,Me=!1,W=-1,te=-1/0,_e,Pe,de,q=null,$;const oe=document.createElement("button");oe.type="button",oe.className="pico-enter";const me=wi("进入全空间|Enter VR");oe.textContent=me,oe.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${a};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${o};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,oe.title=wi("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),oe.setAttribute("aria-label",me+" · "+oe.title),oe.onpointerdown=Re=>Re.stopPropagation(),oe.onclick=async Re=>{if(Re.stopPropagation(),z||P)return;z=!0,oe.textContent=wi("连接中…|Connecting…");let De;try{if(De=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),P=De,P.supportedFrameRates?.includes(90)&&P.updateTargetFrameRate?.(90).catch(()=>{}),_e=e.xr.enabled,Pe=e.autoClear,P.addEventListener("end",D,{once:!0}),P.addEventListener("visibilitychange",Ye),P.addEventListener("selectstart",st),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.resolution??.72),await e.xr.setSession(P),e.xr.setFoveation?.(.65),P!==De)return;de=e.xr.getReferenceSpace(),de.addEventListener?.("reset",Ye),H=!0,T.roomYaw=T.turn=T.pitch=0,V=0,t.add(c),T.active=!0,oe.style.display="none",r.enter?.()}catch(ze){console.warn("PICO XR",ze),De&&await De.end().catch(()=>{}),oe.style.display="block",oe.textContent=wi("重试全空间|Retry VR")}finally{z=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(Re=>{Re&&document.body.append(oe)}).catch(()=>{});const Le=py(i);function tt(){Le.reset(),R.clear(),T.x=T.y=T.drive=T.steer=T.thrust=0,T.action=T.pressed=T.grip=!1,j=!0,T.primaryHeld=G=Me=fe=!1,q=null,w(null,0),b(null,0),S.reset()}function Ye(){M.reset(),E=null,tt(),H=!0,T.menu=!1,T.source="head",r.release?.()}function D(){P.removeEventListener("visibilitychange",Ye),P.removeEventListener("selectstart",st),de?.removeEventListener?.("reset",Ye),de=P=null,T.active=!1,Ye(),c.removeFromParent(),e.xr.enabled=_e,e.autoClear=Pe,oe.textContent=me,oe.style.display="block",r.leave?.()}function st(Re){const De=Re.inputSource;if(!(!T.active||!de||P.visibilityState!=="visible")){if(qp(De)){E=De;return}De.hand||T.source==="controller"||(q=Re.frame.getPose(De.targetRaySpace,de)?.transform,fe=!0)}}function Ue(Re,De,ze){const K=new i.Mesh(Re,new i.MeshBasicMaterial({color:De,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return K.frustumCulled=!1,K.renderOrder=1e4+ze,c.add(K),K}function he(Re,De,ze,K,qe){const vt=document.createElement("canvas");vt.width=Re,vt.height=De;const ki=Ue(new i.PlaneGeometry(ze,K),16777215,qe),C=new i.CanvasTexture(vt);return C.colorSpace=i.SRGBColorSpace,C.generateMipmaps=!1,C.minFilter=i.LinearFilter,ki.material.map=C,{m:ki,c:vt.getContext("2d"),map:C}}function ge(Re,De,ze,K,qe){Re.add(De),De.position.set(ze,K,qe)}const nt=new i.Group,Se=new i.Group;c.add(nt,Se),nt.renderOrder=Se.renderOrder=1e4;const Xe=Ue(new i.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);Xe.rotation.x=Math.PI/2,ge(nt,Xe,0,0,0);const At=Ue(new i.TorusGeometry(.083,.004,6,48),a,2);ge(nt,At,0,0,.024);const Lt=he(256,256,.145,.145,3);ge(nt,Lt.m,0,0,.027);const L=!!r.atlas,A=L?912:640,k=L?560:0,Z=1152+k,re=Z*1.08/1152,J=A*1.08/1152,Be=he(Z,A,re,J,1);ge(Se,Be.m,0,0,0);const ue=he(192,192,.058,.058,9),Fe=new i.Line(new i.BufferGeometry().setFromPoints([u(),u()]),new i.LineBasicMaterial({color:a,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Fe.frustumCulled=!1,Fe.renderOrder=10008,c.add(Fe);const Oe=u(),ce=u();T.placeCursor=Re=>{if(ue.m.position.copy(Oe).addScaledVector(ce,Re),ue.m.scale.setScalar(Math.max(.55,Re*.53)),Fe.visible){const De=Fe.geometry.attributes.position;De.setXYZ(0,...Oe),De.setXYZ(1,...ue.m.position),De.needsUpdate=!0}};const ye=he(192,192,.14,.14,10),Ge=he(192,192,.068,.068,8);nt.visible=Se.visible=ue.m.visible=ye.m.visible=Ge.m.visible=!1;function ke(Re,De){const ze=Re.c;ze.translate(De/2,De/2),ze.scale(De/100,De/100),ze.lineJoin=ze.lineCap="round",ze.lineWidth=4,ze.strokeStyle=o,ze.shadowColor=a,ze.shadowBlur=14,ze.stroke(new Path2D(r.icon)),Re.map.needsUpdate=!0}ke(Lt,256),ke(Ge,192);function be(Re,De){const ze=Math.round(De*60);if(Re.last===ze)return;Re.last=ze;const K=Re.c;K.clearRect(0,0,192,192),K.beginPath(),K.arc(96,96,76,0,Ti),K.strokeStyle=s,K.lineWidth=18,K.stroke(),K.strokeStyle=o,K.lineWidth=5,K.stroke(),K.beginPath(),K.arc(96,96,76,-Math.PI/2,Ti*De-Math.PI/2),K.strokeStyle=a,K.lineWidth=14,K.stroke(),Re===ue&&(K.beginPath(),K.arc(96,96,14,0,Ti),K.fillStyle=o,K.fill(),K.strokeStyle=s,K.lineWidth=5,K.stroke()),Re.map.needsUpdate=!0}const rt=L?9:3,se=[...r.actions,...Array(rt-3).fill(["",()=>{}]),["回正|Recenter",()=>{T.roomYaw=T.turn=T.pitch=0,H=!0,oi()}],["收起|Close",oi],["退出全空间|Exit VR",()=>P?.end()]].map(([Re,De],ze)=>({text:wi(Re),run:De,x:k+36+ze%3*364,y:L?[106,246,520,660][Math.floor(ze/3)]:ze<3?116:372,w:352,h:L?122:136})),ve=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:rt+2,x:626,y:741,w:460,h:106}];let Ne="",ae=!1,ee=!1,Ie=!1;const Ke=k+212,Mt=728,gt=k+176,Bn=91;function kn(Re){const De=r.page?.();if(De)for(const[I,[O,B]]of De.actions.entries())se[I].text=O,se[I].run=B;ae=!!De?.chart,ee=De?.slider!=null,Ge.m.visible=!ae;const ze=String(De?.chart?.image.naturalWidth)+Re+T.source+(De?.object?.id??"")+(De?.range??"")+(De?.title??"")+(De?.hint??"")+se.map(I=>I.text).join();if(Ne===ze)return;Ne=ze;const K=Be.c;K.clearRect(0,0,Z,A);function qe(I,O,B,N,ne,le,Te){K.beginPath(),K.roundRect(I,O,B,N,ne),K.fillStyle=le,K.fill(),K.lineWidth=4,K.strokeStyle=Te,K.stroke()}function vt(I,O,B,N,ne,le){K.fillStyle=ne,K.font="600 "+N+"px system-ui,sans-serif",K.textAlign="center",K.textBaseline="middle",K.fillText(it(I),O,B,le)}if(qe(6,6,Z-12,A-12,r.sides===4?12:58,s,a),De?.choice){vt(De.title,Z/2,102,62,o,1310);const I=T.source==="controller";vt(I?"指向选项，按扳机确认":"注视选项一秒，或捏合确认",Z/2,171,34,a,1320);for(const[O,B]of ve.entries()){const N=B.x+B.w/2,ne=Re===B.id;if(qe(B.x,B.y,B.w,B.h,38,ne?"#123f50":"#0b2438",ne?o:"#2e7885"),O===2){vt("退出全空间",N,794,37,ne?o:a,400);continue}const le=361,Te=K.createRadialGradient(N-29,le-34,0,N,le,69);if(Te.addColorStop(0,"#e4fffa"),Te.addColorStop(.34,O?"#7aa5ff":a),Te.addColorStop(1,"#08152e"),K.fillStyle=Te,K.beginPath(),K.arc(N,le,65,0,Ti),K.fill(),K.strokeStyle=O?"#93bdff":a,K.lineWidth=4,K.beginPath(),K.ellipse(N,le,135,38,-.31,0,Ti),K.stroke(),O)K.beginPath(),K.moveTo(N-5,le+13),K.lineTo(N+37,le-33),K.lineTo(N+19,le+28),K.lineTo(N+10,le+8),K.fillStyle=o,K.fill();else for(const Ae of[.2,2.4,4.2])K.beginPath(),K.arc(N+128*Math.cos(Ae)+12*Math.sin(Ae),le-41*Math.cos(Ae)+36*Math.sin(Ae),10,0,Ti),K.fillStyle=o,K.fill();vt(se[O].text,N,504,59,o,606),vt(De.choice[O],N,595,36,a,608)}Be.map.needsUpdate=!0;return}if(vt(De?.title||wi(r.title),k+576,61,46,o,1e3),L){qe(28,28,525,A-56,34,"#102d40","#245062");const I=De.object;vt(De.article?"目标档案":"当前位置",290,87,32,a,438);const O=De.color,B=K.createRadialGradient(256,173,7,293,224,109);B.addColorStop(0,"#ffffff"),B.addColorStop(.33,O),B.addColorStop(1,"#061522"),K.fillStyle=B,K.beginPath(),K.arc(290,219,90,0,Ti),K.fill(),K.strokeStyle=a,K.lineWidth=3,K.beginPath(),K.ellipse(290,219,163,47,-.34,0,Ti),K.stroke(),vt(I.name,290,366,55,o,468),vt(I.kind+"   ·   "+De.range,290,429,32,a,466),K.textAlign="left",K.textBaseline="middle",K.fillStyle=o,K.font="34px system-ui,sans-serif";let N="",ne=508;for(const le of it(I.info))K.measureText(N+le).width>446&&(K.fillText(N,70,ne),N="",ne+=49),N+=le;K.fillText(N,70,ne),vt(T.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,a,452)}if(De?.chart){const{image:I,sites:O,point:B}=De.chart;I.naturalWidth&&K.drawImage(I,gt,Bn,800,400);for(const N of[...O,B])K.beginPath(),K.arc(gt+400+N.lon*800/360,Bn+200-N.lat*400/180,N===B?15:6,0,Ti),K.fillStyle=a,K.strokeStyle="#ffcc68",K.lineWidth=5,N===B?K.stroke():K.fill()}if(ee){for(const[O,B]of[[0,k+36],[2,k+980]])qe(B,106,136,122,28,O===Re?a:s,a),vt(se[O].text,B+68,167,55,O===Re?s:o,110);qe(Ke,146,Mt,9,5,"#244d61","#244d61");const I=De.slider*Mt;K.fillStyle=a,K.fillRect(Ke,146,I,9),K.beginPath(),K.arc(Ke+I,150,Re===1?21:16,0,Ti),K.fill();for(const[O,B]of["0.01×","0.1×","1×","10×","100×"].entries())vt(B,Ke+O*Mt/4,205,27,o,105)}for(const[I,O]of se.entries()){if(ee&&I<3||ae&&I<6||!O.text)continue;qe(O.x,O.y,O.w,O.h,r.sides===4?8:36,I===Re?a:s,I===Re?o:a);const B=O.text.split(`
`);vt(B[0],O.x+O.w/2,O.y+O.h/2-(B[1]?21:0),41,I===Re?s:o,320),B[1]&&vt(B[1],O.x+O.w/2,O.y+O.h/2+25,28,I===Re?s:a,329)}const ki={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[T.source];ae||vt(wi(ki)+"  ·  "+wi(T.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),k+543,A/2,33,a,300),ae||vt(wi("移出 1 秒收起|Aim away 1 s to hide"),k+901,A/2,29,a,358);const C=it(De?.hint)||wi(T.source==="controller"&&r.controllerHint||r.hint);if(De?.article)vt("选择「飞往目标」启航   ·   从星图选择其他目的地",k+576,A-72,31,a,1030);else if(C.length<=34)vt(C,k+576,A-72,31,o,1050);else{const I=Math.ceil(C.length/2);vt(C.slice(0,I),k+576,A-92,29,o,1050),vt(C.slice(I),k+576,A-52,29,o,1050)}Be.map.needsUpdate=!0}const ts=new i.Quaternion,Kn=u(),sr=u();function io(Re,De){if(ts.copy(Re.quaternion).invert(),Kn.copy(De.position).sub(Re.position).applyQuaternion(ts),sr.set(0,0,-1).applyQuaternion(De.orientation).applyQuaternion(ts),sr.z>=-.001||Kn.z<=0)return-2;if(f.copy(Kn).addScaledVector(sr,-Kn.z/sr.z),Re===nt)return f.lengthSq()<.0225?6:-2;const ze=(f.x/re+.5)*Z,K=(.5-f.y/J)*A;return ze<0||K<0||ze>Z||K>A?-2:r.choosing?.()?ve.find(qe=>ze>=qe.x&&ze<=qe.x+qe.w&&K>=qe.y&&K<=qe.y+qe.h)?.id??-1:ee&&(Ie||K>=106&&K<=228)?(T.fraction=Math.max(0,Math.min(1,(ze-Ke)/Mt)),Ie||ze>=Ke-32&&ze<=Ke+Mt+32?1:ze>=k+36&&ze<=k+172?0:ze>=k+980&&ze<=k+1116?2:-1):ae&&K<512?(T.mapX=(ze-gt)/800,T.mapY=(K-Bn)/400,T.mapX>=0&&T.mapX<=1&&T.mapY>=0&&T.mapY<=1?0:-1):se.findIndex(qe=>qe.text&&ze>=qe.x&&ze<=qe.x+qe.w&&K>=qe.y&&K<=qe.y+qe.h)}function ns(Re,De,ze,K,qe){Re.quaternion.copy(De.orientation),Re.position.set(ze,K,qe).applyQuaternion(Re.quaternion).add(h)}function oi(){T.menu=!1,Ie=!1,j=!0,w(null,0),b(null,0),W=-1}function Bi(Re){oi(),T.menu=!0,r.menuOpen?.(),ns(Se,Re,0,0,-1.25),r.release?.()}function is(Re,De=e.xr.getFrame()){if(!T.active||!De||!de)return!1;const ze=De.getViewerPose(de)?.transform;if(!ze||P.visibilityState!=="visible")return Ye(),!1;h.copy(ze.position),T.roomLook.set(0,0,-1).applyQuaternion(ze.orientation),m=ze,T.dt=V?Math.min(.05,Math.max(0,(Re-V)/1e3)):0,(Re-V>550||V>Re)&&(tt(),r.release?.()),V=Re,H&&(g.copy(h),ns(nt,ze,.87,-.56,-1.26),nt.quaternion.setFromUnitVectors(d.set(0,0,1),f.subVectors(h,nt.position).normalize()),H=!1);const K=Array.from(P.inputSources),{pointer:qe,active:vt,changed:ki}=M.sample(Re,De,de,K,E,h);r.gloves?.draw(De,de,K,qe?vt:null,h);const C=!!qe&&E===qe.s;E=null,ki&&(tt(),j=!qe,r.release?.());let I={},O,B=!1,N=!1,ne=!1,le=!1,Te=!1,Ae=!1,je=!1,$e=0,Ve=0,ft=0,St=0;const Dt=r.choosing?.();Dt&&!T.menu&&(Bi(ze),kn(-1));const Et=T.menu?Se:nt;if(qe){le=!!qe.buttons[0]?.pressed||C,Te=!!qe.buttons[5]?.pressed;for(const{s:vn,buttons:Er,axes:js}of vt)if(je||=!!Er[3]?.pressed,ne||=!!Er[4]?.pressed,Ae||=!!Er[1]?.pressed,js.length>=2){const Uh=jf(js[js.length-2]),Ih=-jf(js[js.length-1]);vn.handedness==="right"?(ft=Uh,St=Ih):($e=Uh,Ve=Ih)}}else for(const vn of K)if(vn.hand){const Er=by(De,vn,de,R.get(vn));R.set(vn,Er),vn.handedness==="left"?N||=Er:B||=Er}else vn.targetRayMode==="gaze"&&(O=De.getPose(vn.targetRaySpace,de)?.transform);N||B?S.reset():qe||(I=S.sample(Re,De,de,K,ze));const _t=N||B||Te||le||fe,Ze=_t&&!G,Bt=(N||Te)&&!T.primaryHeld;T.primaryHeld=N||Te,G=_t,!_t&&!Ae&&!$e&&!Ve&&(j=!1);const mt=ne&&!Me;Me=ne;const sn=qe?.ray||q||O||ze;T.source=qe?"controller":q?"select":O?"gaze":"head",_t||(Ie=!1);const _n=qe&&!T.menu?-2:io(Et,sn),hn=_n!==-2,ar=(Ze||fe)&&(!j||ki&&!!qe);q=null,fe=!1;const Ut=w(!qe&&_n>=0?T.source+_n:null,Re,ar);Dt&&(mt||I.open)?Bi(ze):mt&&!Dt?T.menu?oi():Bi(ze):T.menu?!Dt&&b(hn?null:"away",Re).fire?oi():Ie&&_n===1?se[1].run():_n>=0&&(qe?ar:Ut.fire)&&(Ie=ee&&_n===1&&_t,r.feedback?.(),te=Re,se[_n].run(),_n<rt&&r.dismiss?.()&&oi(),j=!0):I.open?Bi(ze):Ut.fire&&Bi(sn);const gn=Et===(T.menu?Se:nt)&&hn;if(W=gn?_n:-1,nt.visible=!T.menu&&!qe,Se.visible=T.menu,At.scale.setScalar(1+.05*Math.sin(Re*.003)),Lt.m.position.z=.031+.006*Math.sin(Re*.003),Ge.m.visible=T.menu,T.menu&&(kn(W),ns(Ge.m,ze,0,0,-1.16),Ge.m.rotateZ(.14*Math.sin(Re*.004)),Ge.m.scale.setScalar(1+.1*Math.sin(Re*.005)+(Re-te<230?.2:0))),T.trackingLabel=!T.menu&&!hn&&!I.anchor&&!mt,Fe.visible=!!qe,Oe.copy(sn.position),ce.set(0,0,-1).applyQuaternion(sn.orientation),ue.m.visible=gn||T.menu||!!qe,ue.m.visible){const vn=gn?f.applyQuaternion(Et.quaternion).add(Et.position).distanceTo(sn.position):T.menu?1.24:3;T.placeCursor(vn),ue.m.quaternion.copy(ze.orientation),be(ue,gn?Ut.progress:0)}ye.m.visible=!T.menu&&!!I.anchor,ye.m.visible&&(ye.m.position.copy(I.anchor),ye.m.position.y+=.055,ye.m.quaternion.copy(ze.orientation),be(ye,I.progress));const Xt=!T.menu&&!j&&!hn&&!I.anchor&&!mt;T.quick=Xt&&je&&!X,X=je;const fn=vn=>Math.sign(vn)*Math.pow(Math.max(0,(Math.abs(vn)-.18)/.82),1.45);if(Xt&&qe){const vn=Math.min(T.dt,.03333333333333333);T.turn-=fn(ft)*vn*.79,T.pitch=i.MathUtils.clamp(T.pitch+fn(St)*vn*.62,-1.48,1.48)}n.getWorldDirection(_);const yn=Math.atan2(-_.x,-_.z)+T.turn;p.setFromAxisAngle(y,yn).multiply(x.setFromAxisAngle(v,T.pitch)),T.suitRotation.copy(p),p.multiply(x.setFromAxisAngle(y,-T.roomYaw)),c.quaternion.copy(p),c.position.copy(n.position).sub(f.copy(g).applyQuaternion(p)),T.orientation.copy(ze.orientation).premultiply(p),T.head.copy(h).applyQuaternion(p).add(c.position),T.look.set(0,0,-1).applyQuaternion(T.orientation),T.rayOrigin.copy(Oe).applyQuaternion(p).add(c.position),T.rayDirection.copy(ce).applyQuaternion(p),d.copy(ce),T.aim=Math.atan2(d.x,-d.z)-T.turn,T.aim=Math.atan2(Math.sin(T.aim),Math.cos(T.aim)),T.elevation=d.y,T.action=Xt&&(N||Te||T.source==="select"),T.pressed=!le&&Xt&&(Bt||T.source==="select");const rs=Xt&&!qe&&!B&&!N&&!r.guided?.()&&T.source!=="select";rs||Le.reset();const $n=rs&&Le.sample(Re,De,de,K,h);$n&&T.rayDirection.copy($n.direction).applyQuaternion(p),T.grip=Xt&&(Ae||!!$n?.boost),T.stickFlight=Xt&&!!qe&&!le,T.steer=Xt&&!le?$e:0,T.thrust=Xt?le||$n?1:Ve:0;const Lh=Math.cos(T.aim),Dh=Math.sin(T.aim);return T.x=T.steer*Lh+T.thrust*Dh,T.y=T.thrust*Lh-T.steer*Dh,T.drive=T.steer||(T.thrust?Math.sign(T.aim)*Math.min(1,Math.max(0,Math.abs(T.aim)-.09)*1.6):0),$=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(T),!0}function ro(){if(!T.active)return;if(c.updateMatrixWorld(!0),e.getRenderTarget()!==$&&e.setRenderTarget($),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,l);return}const Re=e.xr,De=Re.cameraAutoUpdate;Re.updateCamera(l);for(const ze of Re.getCamera().cameras){const{near:K,far:qe,projectionMatrix:vt}=ze;vt.elements[10]=K/(qe-K),vt.elements[14]=K*qe/(qe-K),ze.projectionMatrixInverse.copy(vt).invert()}Re.cameraAutoUpdate=!1;try{e.render(t,l)}finally{Re.cameraAutoUpdate=De}}return T}const Q=i=>document.getElementById(i);document.documentElement.lang=zi;document.title=it(document.title);ql(Q("hud"));ql(Q("panel"));ql(Q("startup"));if(!zi.startsWith("zh")){for(const i of Qt){const e=qt.findIndex(([t])=>t===i.id);i.info=Nh[i.id]||qt[e][1]}for(const i of Ki)i.info=Nh[i.id]||qt.find(e=>e[2]===i.id)[1]}const Ce=new F_,mc=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Fi=new wp({logarithmicDepthBuffer:!0,antialias:!mc,powerPreference:"high-performance",alpha:!1});document.body.prepend(Fi.domElement);const Ha=Fi.domElement,In=new ep,pt=new Xn(60,1,.036,6e3);pt.rotation.order="YXZ";pt.userData.suit=!0;let jo=Math.min(devicePixelRatio,mc?1:1.6);function gc(){Fi.xr.isPresenting||(Fi.setPixelRatio(jo),Fi.setSize(innerWidth,innerHeight),pt.aspect=innerWidth/innerHeight,pt.fov=pt.aspect<1?82:60,pt.updateProjectionMatrix())}gc();window.addEventListener("resize",gc);const Mr=new Ht;In.add(Mr);const Zo=uy(Mr,pt,mc,In);In.background=Mr.background;let He=null,Gt=null,Cu=-1;const wy=D_(In);let Hr=!0,Or=null,vc=!1,Ui,Wl=!1,at=ie.station,hi=0;const Ty={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},xc=i=>Ty[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],Ci=new Set;function Hs(){Ci.clear(),Or=null,vc=!1}window.addEventListener("blur",Hs);document.addEventListener("visibilitychange",Hs);function Gr(i){const e=Q("power");e.value=String(i),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Ce.throttle=10**e.value,Ce.locate(),Q("factor").textContent="×"+Number(Ce.throttle.toPrecision(2))}Q("less").onclick=()=>Gr(Number(Q("power").value)-.5);Q("more").onclick=()=>Gr(Number(Q("power").value)+.5);Q("power").oninput=i=>Gr(i.target.value);Ha.onwheel=i=>Gr(Number(Q("power").value)-Math.sign(i.deltaY)*.18);Ha.onpointerdown=i=>{if(!Q("panel").hidden){Oi();return}Or=[i.clientX,i.clientY],Ha.setPointerCapture(i.pointerId)};Ha.onpointermove=i=>{Or&&(pt.rotation.y-=(i.clientX-Or[0])*.004,pt.rotation.x=we.clamp(pt.rotation.x-(i.clientY-Or[1])*.004,-1.57079,1.57079),Or=[i.clientX,i.clientY])};Ha.onlostpointercapture=()=>Or=null;Q("fly").onpointerdown=i=>{vc=!0,i.currentTarget.setPointerCapture(i.pointerId)};Q("fly").onlostpointercapture=()=>vc=!1;window.onkeydown=i=>{if(i.code==="Escape"){Oi(),yi();return}i.target.id==="orbitRate"||i.repeat||(i.code==="KeyR"&&Q("panel").hidden&&$p(),i.code==="KeyM"&&(Q("panel").hidden?no():Oi()),i.code==="KeyH"&&(Q("hud").hidden=!Q("hud").hidden),i.code==="KeyF"&&(Wl=!Wl,nm()),i.code==="KeyV"&&Yp(),i.code==="Space"&&(yi(),i.preventDefault()),i.code==="Home"&&ai(ie.station),Q("panel").hidden&&Ci.add(i.code))};window.onkeyup=i=>Ci.delete(i.code);const Sh=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",bh={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function Ys(i,e,t,n=!1){const r=document.createElement("button");r.id=i,r.title=it(e),r.setAttribute("aria-label",it(e)),r.innerHTML=Sh(bh[i]),r.onclick=t,r.classList.toggle("active",n),Q("tools").append(r)}function Yp(){pt.userData.suit=!pt.userData.suit,Q("suit").classList.toggle("active",pt.userData.suit)}function jp(){Hr=!Hr,Q("labels").classList.toggle("active",Hr)}Ys("labels","天体标注",jp,!0);Ys("suit","切换第一 / 第三人称 (V)",Yp,!0);Ys("sound","背景音乐与音效",Zp,!0);Ys("settings","飞行设置",()=>{nr(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const i=document.createElement("select");i.id="languages",i.setAttribute("aria-label","Language");for(const[n,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())i.add(new Option(r,Uu[n]));i.value=zi,i.onchange=()=>{try{localStorage.setItem("picopako.language",i.value)}catch{}const n=new URL(location.href);n.searchParams.set("lang",i.value),location.replace(n)},Q("content").prepend(i);const e=Q("orbitRate");function t(){e.value=Un.fraction,e.style.setProperty("--level",e.value*100+"%"),Q("rateValue").value=(pn.rate?"":it("暂停")+" · ")+Un.label,e.setAttribute("aria-valuetext",Q("rateValue").value),Q("freeze").textContent=it(pn.rate?"暂停运转":"继续运转")}e.oninput=()=>{Un.set(+e.value),t()},Q("freeze").onclick=()=>{Un.pause(),t()},Q("normalRate").onclick=()=>{Un.set(.5),t()},Q("slower").onclick=()=>{Un.nudge(-1),t()},Q("faster").onclick=()=>{Un.nudge(1),t()},t(),Q("body").onclick=()=>{pt.userData.hideBody=!pt.userData.hideBody,Oi()}});Ys("help","操作指南",Py);Ys("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Cs("当前浏览器不支持全屏")));Q("atlas").innerHTML=Sh(bh.map)+it("星图导航");Q("atlas").onclick=no;Q("here").onclick=()=>He?nr("<small>"+He.site.coords+"</small><h2>"+He.site.name+"</h2><p>"+He.site.info+"</p>"+Eh(Xa(at))):Th(at);Q("stop").onclick=yi;Q("close").onclick=Oi;let jn,Br=!0;function _c(){!Br||!window.AudioContext||(jn||(jn=b_()),jn.enable(!0))}function Zp(){Br=!Br,Br?_c():jn?.enable(!1),Q("sound").classList.toggle("active",Br)}window.addEventListener("pointerdown",i=>{i.target.closest("#sound")||_c()},{capture:!0,once:!0});window.addEventListener("keydown",_c,{once:!0});document.addEventListener("visibilitychange",()=>jn?.enable(!document.hidden&&Br));document.addEventListener("click",i=>{i.target.closest("button")&&jn?.cue("click")});function nr(i){Hs(),Q("panel").hidden=!1,Q("content").innerHTML=i,ql(Q("content")),Q("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>Ga(e.dataset.stop)}function Oi(){Q("panel").hidden=!0}function Ga(i){if(i==="landing")return Ry();if(i==="rise"&&He?.site.id==="ce3"){xi(qt.findIndex(n=>n[2]==="rise"));return}if(i==="reset"){Oi(),He.reset(),pt.rotation.set(0,0,0),pe.roomYaw=pe.turn=pe.pitch=0;return}const[,e,t]=es[i];ai(ie[e],t?i:!1)}function Eh(i){return'<div class="quick">'+i.map(e=>'<button data-stop="'+e+'">'+es[e][0]+"</button>").join("")+"</div>"}let Di=dc(14,36);const ou=new Image;function Ay(){return ou.src||(ou.src="./maps/2k_moon.jpg"),{image:ou,point:Di,sites:Ki}}function Jp(){Di=dc(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function Ry(){nr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+Ki.map((t,n)=>'<button data-pin="'+n+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(He?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+Ki.map((t,n)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(He?yh(He.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=no;const i=document.querySelector(".lunarMap");function e(){i.style.setProperty("--u",50+Di.lon/3.6+"%"),i.style.setProperty("--v",50-Di.lat/1.8+"%"),Q("coordinates").textContent=it("选址　"+Di.coords)}e(),i.onclick=t=>{if(t.target!==i)return;const n=i.getBoundingClientRect();Di=dc(90-180*(t.clientY-n.top)/n.height,360*(t.clientX-n.left)/n.width-180),e()},Q("randomPoint").onclick=()=>{Jp(),e()},Q("choosePoint").onclick=()=>Ea(Di),Ki.forEach((t,n)=>{document.querySelector('[data-pin="'+n+'"]').onclick=()=>Ea(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Ea(t)})}function Ea(i){ai(ie.moon,i.custom?i:i.id)}let ni=null,lu=!1;const Wn=new Nt(new zn(460,32,20),new It({color:66317,transparent:!0,side:Yt,depthWrite:!1}));Wn.renderOrder=92;function Cy(i,e,t){const n=new Ht;In.add(n,Wn);const r=i?A_(n,Fi,i,mc):S_(n,e),s=e==="pale"?140:680,a=Mr.children.filter(g=>g.isLight).map(g=>[g,g.intensity]);function o(g){const _=new Set;return g.traverse(m=>{m.isGroup&&(m.renderOrder=100),m.material&&(m.material.transparent=!0,_.add(m.material))}),_}const c=i&&o(n);if(!i)for(const g of n.children)g.renderOrder=100;let l,u;t&&(l=new Ht,l.add(t.group,t.sky),In.add(l),u=o(l));function h(){t&&(t.dispose(),l.removeFromParent(),t=u=l=null,Fi.shadowMap.enabled=!0)}function d(g){if(i){const m=t?1-we.smootherstep(g,.13,.35):0;if(t){const w=we.smoothstep(g,0,.41);l.position.set(0,-44*w,-82*w);for(const b of u)b.opacity=m;m||h()}const p=we.smootherstep(g,.47,.74);n.visible=p>0;const y=1-we.smoothstep(g,.42,1),x=-44*y**2,v=-110*y**2,S=Ce.route;if(S?.landing){const w=S.duration*(g-S.landing.last);if(w>0){const b=Math.hypot(x-n.position.y,v-n.position.z)/w/1e3;Ce.speed=we.lerp(Ce.speed,b,p)}S.landing.last=g,S.landing.altitude=r.altitude-x}n.position.set(0,x,v);for(const[w,b]of a)w.intensity=b*(1-p-m);for(const w of c)w.opacity=p;Wn.material.opacity=m+we.smoothstep(g,.53,.74),Wn.visible=p+m>0,Wn.scale.setScalar(11),Wn.material.depthFunc=Aa,Wn.material.depthWrite=!0;return}const _=we.smoothstep(g,.37,1);n.visible=_>0,n.position.z=-s*(1-_)**2,Wn.material.opacity=we.smoothstep(g,.43,.82),r.update(0),e==="pale"&&(Q("aim").hidden=!0)}function f(g){if(h(),i){Wn.visible=!0,Wn.scale.setScalar(1),Wn.material.depthFunc=vr,Wn.material.depthWrite=!1;for(const _ of c)_.transparent=!1,_.opacity=1;n.traverse(_=>{_.isGroup&&(_.renderOrder=0)})}for(const[_,m]of a)_.intensity=m;return g?r.dispose():In.add(...n.children.slice()),In.remove(n,Wn),ni=null,Q("aim").hidden=!1,r}return d(0),{approach:d,finish:f,site:i}}function wh(i=!1){ni?.finish(!0),!(!He&&!Gt)&&(Gt?.dispose(),Gt=null,Cu=-1,Q("aim").hidden=!1,i||He?.dispose(),He=null,Mr.visible=!0,In.background=Mr.background,Ws="")}function no(){let i='<small>STAR ATLAS</small><h2>星图导航</h2><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+Eh(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[e,t]of kl.entries()){i+="<h3>"+t+"</h3>";for(const n of Qt.filter(r=>r.section===e))i+='<button class="row" data-id="'+n.id+'"><i class="orb" style="--dot:'+xc(n)+'"></i>'+n.name+"<span>"+ri(n.d)+"</span> ›</button>"}nr(i),Q("guidebook").onclick=Kp;for(const e of document.querySelectorAll(".row"))e.onclick=()=>Th(ie[e.dataset.id])}function Th(i){nr('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+Eh(Xa(i))+"<h3>距目标中心</h3>"+ri(i.d)+(Rs(i)?"<h3>参考半径</h3>"+ri(i.r):"")+'<button id="go" class="primary">'+Sh(bh.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=no,Q("go").onclick=()=>ai(i),Q("look").onclick=()=>{yi(),wh(),Oi(),Ui=i,pt.lookAt(i.delta),Hr=!0,Q("labels").classList.add("active")}}function Py(){if(!zi.startsWith("zh")){nr('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看</p><h3>手势</h3><p>翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),Q("home").onclick=()=>ai(ie.station);return}nr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」、按下摇杆或空手左捏可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),Q("home").onclick=()=>ai(ie.station)}let Zf;function Cs(i){Q("message").textContent=it(i),Q("message").hidden=!1,clearTimeout(Zf),Zf=setTimeout(()=>Q("message").hidden=!0,4e3)}let xt=-1,Zn=!1,Ps=0,nn=0,Lr=0,Si=!1,Wa=0;const ko=Math.ceil(qt.length/5);try{const i=localStorage.getItem("starflight.route8");nn=Number(i)||0,Si=i!=null&&!!qt[nn]}catch{}(!Number.isInteger(nn)||!qt[nn])&&(nn=0);function Ly(i){nn=i;try{localStorage.setItem("starflight.route8",String(i))}catch{}}function xi(i){Oi(),xt=i-1,yc()}function Kp(){nr("<small>STARFLIGHT   /   "+qt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(nn+1)+" 站 · "+Kr[nn][0]+"</button>"+Kr.map(([i],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+i+"<span>›</span></button>").join("")),Q("resumeTour").onclick=()=>xi(nn);for(const i of document.querySelectorAll("[data-leg]"))i.onclick=()=>xi(+i.dataset.leg)}function Ah(){Q("tour").textContent=it(Si?"继续漫游 · "+(nn+1):"自动漫游")}function $p(){if(xt>=0){Gs();return}if(Si){xi(nn);return}at===ie.station&&!Ce.cabin&&!Ce.route&&Ga("cabin")}Ah();function Qp(){xt>=0&&(Si=!0,Wa=hi+6,He&&(He.guided=0)),Ah(),xt=-1,Zn=!1,Ps=0,Q("journey").hidden=!0,Q("tour").hidden=!1}function Gs(){Zn=!Zn,Q("pause").textContent=it(Zn?"继续":"暂停")}function yc(){if(xt+1===qt.length){yi(),Si=!1,nn=0,Wa=0,Ah(),Gt?.mode==="horizon"&&(Ch=hi+5);try{localStorage.removeItem("starflight.route8")}catch{}return}Zn&&Gs();const[i,e,t]=qt[++xt];Ly(xt),Si=!1,Wa=0;const n=ie[i];Q("journey").hidden=!1,Q("tour").hidden=!0,Q("stage").textContent=xt+1+" / "+qt.length+"　"+Kr[xt][0],Q("caption").textContent=Kr[xt][1],Q("skip").textContent=it(xt===qt.length-1?"完成":"下一站"),Q("pause").textContent=it("暂停"),Ps=0,t==="rise"&&He?.site.id==="ce3"&&!Ce.route?(Q("caption").textContent=e,He.guided=0,He.rise=0,He.earthrise(0),Ps=qt[xt][3],Q("special").replaceChildren(),Ws=""):xt===0&&at===n&&n.d<.08&&!Ce.route&&!Ce.cabin?(Q("special").replaceChildren(),Ws="",Ui=n,Ps=6,Q("caption").textContent=e):ai(n,t,!0)}Q("tour").onclick=()=>xi(Si?nn:0);Q("legs").onclick=Kp;Q("pause").onclick=Gs;Q("leaveTour").onclick=yi;Q("skip").onclick=yc;function yi(){ni?.finish(!0),Qp(),Ce.route=null,Ce.speed=0,Q("path").hidden=!0}const Vo=i=>Math.atan2(Math.sin(i),Math.cos(i)),cu=i=>Math.atan2(-i.x,-i.z),uu=i=>Math.atan2(i.y,Math.hypot(i.x,i.z));function Dy(i){const e=i.end.clone().normalize().negate(),t=i.dock||!i.target.d?e:i.target.delta,n=pe.active?pe.roomYaw:0,r=pe.active?Vo(cu(pe.roomLook)-n):0,s=pe.active?uu(pe.roomLook):0,a=pt.rotation.y+(pe.active?pe.turn:0),o=pe.active?pe.pitch:pt.rotation.x,c=cu(t),l=uu(t),u=cu(e),h=uu(e),d=Vo(u-a-r),f=h-s-o,g=Vo(c-a-r-d*.5);i.turn={yaw:a,pitch:o,room:n,recenter:r,tilt:s,dy:d,dp:f,start:c,lift:l,bend:g,sweep:Vo(u-c),rise:h-l},i.dock||(i.sight=t.clone().normalize()),i.duration=Math.max(i.duration,3.3+Math.abs(d)*1.37),pe.active&&(pt.rotation.y=a,pe.turn=0)}function Uy(i){const e=i.turn,t=we.smootherstep(i.p,0,.46),n=e.start+e.sweep*t,r=e.lift+e.rise*t;i.sight?.set(-Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r));const s=.38*t*(1-t),a=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let o=e.pitch+(e.dp+(i.target===ie.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(i.landing){const c=we.smoothstep(i.p,.34,.64),l=we.smoothstep(i.p,.64,1);o+=c*we.lerp(-.26,i.landing.pitch,l)}pt.rotation.set(pe.active?0:o,a,0),pe.active&&(pe.roomYaw=e.room+e.recenter*t,pe.pitch=o)}function ai(i,e=!1,t=!1){t||Qp(),i===ie.voyager&&Pp();const n=e?.custom?e:Ki.find(u=>u.id===(e==="rise"?"ce3":e)),r=n&&He;wh(!!r),Oi(),Hs(),Ui=i,jn?.cue("launch");const s=Ce.cabin&&e!=="cabin",a=e==="cabin"&&(i.d>=.15||Ce.stationLocal.z<.00902&&!Ce.cabin),o=s||a?[i,e,t]:null;o&&(i=ie.station,e=s?"undock":!1),Ce.goto(i,e);const c=Ce.route;c.next=o,c.guided=t,Ce.speed=0,Dy(c);const l=o?null:n;(l||e==="pale"||i===ie.horizon)&&(ni=Cy(l,e==="pale"?"pale":"horizon",r),c.duration=Math.max(l?8.4:5.8,c.duration),l&&(c.landing={pitch:e==="rise"?.08:l.custom?-.31:l.china?-.063:.045,start:r?.9:Math.min(.99,i.r/i.d),last:0,transfer:r?yh(r.location,l).km:0})),Zo.prepare(i,e,Ce.route),l&&(i.obj.userData.focus=[.5+l.lon/360,.5+l.lat/180]),Q("path").hidden=t,Q("target").textContent=it("飞往 "+(l?.name||i.name)),Q("special").replaceChildren(),Ws=""}function Pu(i){if(i.id==="tri"){const e=i.obj.userData;e.start=e.start==null?hi:null,Cs(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(pe.active){ai(i,!0);return}nr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),Q("zoom").onclick=()=>ai(i,!0),Q("ping").onclick=()=>tm(Q("answer"))}}let em="";function tm(i){const e=n=>{em=n,i?i.textContent=it(n):Cs(n)};e("上行信号已发送 · 等待模拟回波…");const t=ri(ie.voyager.d);jn?.cue("ping"),setTimeout(()=>e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),1450)}let Lu="",Ws="";function nm(){const i=at,e=He?.site;if(Ce.route?.landing&&Ce.route.p>=.65?(Q("region").textContent=it(ie.moon.name),Q("place").textContent=it(ni.site.name),Q("meta").textContent=it("高度 "+Ce.route.landing.altitude.toFixed(1)+" m")):e?(Q("region").textContent=it(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),Q("place").textContent=it(e.name),Q("meta").textContent=it(e.coords+" · 高度 "+He.altitude.toFixed(1)+" m"+(Wl?" · "+Lu:""))):(Q("region").textContent=it(kl[i.section]+"  /  "+i.kind),Q("place").textContent=it(Ce.cabin?"天和核心舱":i.name),Q("meta").textContent=it((i.id==="station"?"轨道高度 "+ri(ie.earth.d-ie.earth.r):Rs(i)?"距表面 "+ri(Math.max(0,i.d-i.r)):"距中心 "+ri(i.d))+(Wl?" · "+Lu:""))),!Ce.route){const n=xt<0&&!Ce.speed?e?.id||(Ce.cabin?"home":i.id):"";if(Ws!==n){if(Ws=n,Q("special").replaceChildren(),n)for(const r of Xa(i)){const s=document.createElement("button");s.textContent=it(e&&r==="landing"?"月面路标":es[r][0]),s.onclick=()=>Ga(r),Q("special").append(s)}if(n==="voyager"||n==="tri"){const r=document.createElement("button");if(r.textContent=it(n==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>Pu(i),Q("special").append(r),n==="tri"){const s=document.createElement("button");s.textContent=it("从轨道看"),s.onclick=()=>Ga("outside"),Q("special").append(s)}}}}}let Jt="main",Rh=0,Du=!1,Pi=null,hu=0,Dr=0;const Ai=i=>()=>{Jt=i},Jf=i=>()=>{Rh=Qt.indexOf(i),Jt="info"},Zt=i=>()=>{Du=!0,i()},an=i=>i==="landing"?["月面着陆",Ai("landing")]:[es[i][0],Zt(()=>Ga(i))],Xa=i=>({station:[Ce.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:He?["landing","reset","orbit",...He.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[i.id]||[];let wa=!1,xn=-1,kr=0,Ch=0;function Kf(i){wa=!1,i?xt<0?xi(0):Zn&&Gs():(yi(),Wa=0,xn=0,kr=0)}function Iy(i){if(xn<0||xn>=2||pe.menu)return;kr=pe.thrust>0&&(pe.source!=="controller"||!pe.stickFlight)&&(!xn||pe.grip)?kr+i:0,kr>=.45&&(xn++,kr=0,jn?.cue("arrive"))}const Ph="这里可以循环飞行。要离开，请从星图选择目的地。";function im(){if(xn<0)return Gt?.mode==="horizon"&&hi<Ch?{title:at.name,hint:Ph}:null;const e=pe.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["抬起右手，伸直食指指向前方。放下手悬停。","右手继续指向前方，同时抬起左手加速。","放下右手，摊开手掌朝上保持一秒，打开控制面板。"];return{title:"飞行教学  "+(xn+1)+" / 3",hint:e[xn]}}function Ny(){const i=Qt[Rh],e=f=>Array.from({length:9},(g,_)=>f[_]||["",()=>{}]),t=["主菜单",Ai("main")],n=["星图导航",Ai("groups")],r=["操作帮助",Ai("help")],s=["飞行设置",Ai("settings")],a=He?an("orbit"):["本站介绍",Jf(at)],o=at.id==="tri"?[["展开 / 收回",Zt(()=>Pu(at))],an("outside")]:at.id==="voyager"?[["近看唱片",Zt(()=>Pu(at))],["模拟通信",()=>tm()],an("pale")]:Xa(at).map(an),c=pe.source==="controller",l=c?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看":"翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取",u=(f,g,_,m=!1)=>{const p=m?i:He?.site||at;return{title:f,hint:g,actions:e(_),article:m,object:p,color:xc(p.coords?ie.moon:p),range:p.coords||ri(p.d)}};if(wa)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",Zt(()=>Kf(!0))],["自由活动",Zt(()=>Kf(!1))]])};if(Jt==="practice"||Jt==="graduated"){const f=Jt==="graduated",g=()=>{xn=-1,kr=0};return u(f?"教学完成":"飞行教学",f?"从星图选择目的地，点「飞往目标」即可出发。":im().hint,[[f?"开始探索":"继续练习",Zt(()=>{f&&g()})],f?["星图导航",()=>{g(),Jt="groups"}]:["跳过教学",Zt(g)],["重新练习",Zt(()=>{xn=0,kr=0})]])}const h=["自动漫游",()=>{Lr=Math.floor(nn/5),Jt="journey"}],d=Si?["继续漫游 · "+(nn+1),Zt(()=>xi(nn))]:h;if(Jt==="journey"){const f=Lr*5,_=Kr.slice(f,f+5).map(([m],p)=>[f+p+1+" · "+m,Zt(()=>xi(f+p))]);for(;_.length<5;)_.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(Lr+1)+" / "+ko,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[Si||nn?"继续第 "+(nn+1)+" 站":"从天宫出发",Zt(()=>xi(nn))],..._,["上一页",()=>Lr=(Lr+ko-1)%ko],t,["下一页",()=>Lr=(Lr+1)%ko]])}if(Jt==="chart"){const f=Ay();return{...u("自由选址  /  "+Di.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Di=dc(90-pe.mapY*180,pe.mapX*360-180)}],null,null,null,null,null,["在此着陆",Zt(()=>Ea(Di))],["随机选址",Jp],["月面路标",Ai("landing")]]),chart:f}}if(Jt==="landing")return u(He?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...Ki.map(f=>[f.name+(He?`
`+yh(He.location,f).text:""),Zt(()=>Ea(f))]),["自由选址",Ai("chart")]]);if(Jt==="groups")return u("星图导航   /   "+Qt.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...kl.map((f,g)=>[f,()=>{hu=g,Dr=0,Jt="catalog"}]),an("system"),an("galaxy"),an("core"),t]);if(Jt==="catalog"){const f=Qt.filter(g=>g.section===hu);return u(kl[hu]+"  /  "+(1+Dr/6)+" · "+Math.ceil(f.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(f.slice(Dr,Dr+6).map(g=>[g.name,Jf(g)])).slice(0,6),n,f.length>6?[Dr?"上一页":"下一页",()=>{Dr=Dr?0:6}]:r,t])}return Jt==="info"?u(i.name+"  /  "+i.kind+"  ·  "+ri(i.d),i.info,[["飞往目标",Zt(()=>ai(i))],n,t,...i===at?o:Xa(i).map(an)],!0):Jt==="settings"?{...u("自转与公转   "+(pn.rate?"":"暂停 · ")+Un.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Un.nudge(-1)],["滑杆",()=>Un.set(pe.fraction)],["+",()=>Un.nudge(1)],[pn.rate?"暂停运转":"继续运转",()=>Un.pause()],["恢复 1×",()=>Un.set(.5)],t,["推力 ÷ 10",()=>Gr(Number(Q("power").value)-1)],["背包 ×"+Number(Ce.throttle.toPrecision(2))+`
重置为 1×`,()=>Gr(0)],["推力 × 10",()=>Gr(Number(Q("power").value)+1)]]),slider:Un.fraction}:Jt==="help"?u("操作帮助  /  "+(c?"手柄":"手势"),l+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,h,s,[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody],[Hr?"关闭标注":"开启标注",jp],t,[Br?"关闭声音":"开启声音",Zp],an("rings"),an("lab")]):Gt?.mode==="horizon"?u(at.name,Ph,[n,h,s,a,r,xt>=0?[Zn?"继续":"暂停",Zt(Gs)]:[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody]]):Jt==="leave"&&xt>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Ai("main")],null,null,null,null,null,["自由飞行",Zt(yi)]]):xt>=0?u("自动漫游  "+(xt+1)+" / "+qt.length,qt[xt][1],[[Zn?"继续":"暂停",Zt(Gs)],[xt===qt.length-1?"完成":"下一站",Zt(yc)],["自由飞行",c?Zt(yi):Ai("leave")],["行程目录",h[1]],["重游本站",Zt(()=>xi(xt))],s,n,a,r]):He?u("月面漫游  /  "+He.site.kind+" · "+(He.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+l,[n,["月面路标",Ai("landing")],an("orbit"),an("reset"),r,s,d,h,He.site.id==="ce3"?an("rise"):an("system")]):u("星图导航  /  "+(Ce.cabin?"天和核心舱":at.name),at.id==="voyager"&&em||l,[n,a,r,o[0]||an("system"),o[1]||an("galaxy"),at.id==="milky"?an("arm"):at.id==="moon"?an("earthMoon"):an("landing"),Ce.route?["停止航行",Zt(yi)]:d,s,[pt.userData.hideBody?"显示身体":"隐藏身体",()=>pt.userData.hideBody=!pt.userData.hideBody]])}const Jo=fy(),pe=Ey(u_,Fi,In,pt,{title:"星海漫游",atlas:!0,gloves:Jo,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",no],["速度",()=>{}],["互动",()=>{}]],choosing:()=>wa,guided:()=>xt>=0&&Gt?.mode!=="horizon",page:Ny,feedback:()=>jn?.cue("click"),menuOpen:()=>{Jt=xn===2?"graduated":xn>=0?"practice":"main",xn===2&&(xn=-1)},dismiss:()=>{const i=Du;return Du=!1,i},enter:()=>{_c(),Oi(),Hs(),wa=!0,Jt="main",Q("hud").hidden=!0},leave:()=>{wa=!1,xn=-1,Q("hud").hidden=!1,gc()},release:Hs,resolution:.81}),rm=[];for(let i=-12;i<=12;i++){const e=document.createElement("i");i%3===0&&(e.className="major"),Q("ticks").append(e),rm.push(e)}for(const i of Qt){const e=document.createElement("button");e.style.setProperty("--dot",xc(i)),e.innerHTML="<i></i>"+it(i.name)+"<small></small>",e.onclick=()=>Th(i),e.hidden=!0,i.tag=e,Q("markers").append(e)}function Fy(i){const e=on(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=xc(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(it(i.name),84,52,411)}),t=new Nt(new mn(1,1),new It({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,In.add(t),i.sprite=t}const ca=Y(),Gn=Y(),Ur=[],$f=new On;function Qf(){const i=Pi;Ur.length=0,Pi=null;let e=1/0,t=1/0;for(const r of Qt)r.wasShown=r.show,r.show=!1;const n=pe.active&&pe.source==="controller";if(!Gt&&!He&&n&&pe.trackingLabel&&!Ce.cabin){for(const r of Qt){if(!r.obj?.visible||r.id==="milky"&&ie.sun.d<zt*18e3)continue;Gn.subVectors(r.obj.position,pe.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),a=Gn.dot(pe.rayDirection),o=Gn.lengthSq()-a*a;if(a<=0||o>s*s)continue;const c=a-Math.sqrt(s*s-o),l=c*r.d/r.obj.position.length();c>0&&l<t&&(Pi=r,e=c,t=l)}Pi&&(e=Math.min(3,e))}if(xt<0&&!Gt&&!He&&!n&&Hr&&!Ce.cabin&&!Ce.speed&&!Ce.route&&ie.voyager.d>.0025){const r=ie.sun.d>zt*14e3,s=r?[Ui,at,ie.hole,...Qt]:[Ui,at,ie.moon,ie.sun,ie.earth,...Qt];$f.copy(pt.quaternion).invert();for(const a of s)if(!(!a||a.show||!a.d||Ur.length>=3)&&!(r&&a.id==="sun")&&!(a===at&&a.d/a.r<1.45)&&!(at===ie.station&&a!==at&&a.r/a.d<.04)&&!((at.id==="tri"||at.id==="voyager")&&a!==at)&&!(a===at&&at.id==="tri")&&!(Math.abs(ie.sun.delta.y)>14e5&&ie.sun.d<8e7&&a!==ie.sun)&&!(a!==at&&a!==Ui&&(r&&a.section<4&&a.id!=="sun"||a.id==="milky"&&a.d<a.r*.7||a.d>zt*1e3&&at.section<4&&!r||a.section===3&&a.id!=="voyager"&&ie.sun.d<Yo*60||a.section===2&&a.kind==="卫星"&&a.d>Yo*.3||a.d>Yo*6&&a.r/a.d<1e-6&&at.section<3&&a.id!=="voyager"||a.id==="station"&&a.d>1e4))&&(Gn.copy(a.delta).normalize(),!Qt.some(o=>o!==a&&Rs(o)&&o.obj?.visible&&o.d<a.d&&o.delta.dot(Gn)>o.d*Math.sqrt(Math.max(0,1-(o.angularRadius??o.r/o.d)**2)))))if(pe.active){if(a!==Ui&&a!==at&&Gn.dot(pe.look)<.98||(a===at&&(Gn.y+=.37),Gn.normalize(),pe.menu||Gn.dot(pe.look)<(a.wasShown?.28:.37))||Ur.some(l=>l.dot(Gn)>(a.wasShown?.976:.97)))continue;a.sprite||Fy(a);const o=a.sprite;o.position.copy(Gn).multiplyScalar(3).add(pe.head),o.lookAt(pe.head);const c=dy(o,pe.rayOrigin,pe.rayDirection,a===i?.009:0);pe.trackingLabel&&c<e&&(Pi=a,e=c),a.show=!0,Ur.push(Gn.clone())}else{if(ca.copy(Gn).applyQuaternion($f),ca.z>=0)continue;ca.applyMatrix4(pt.projectionMatrix);let o=innerWidth*(.5+ca.x*.5)+21,c=innerHeight*(.5-ca.y*.5)-48;(a===at||a.d<a.r*5)&&(o+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*a.r/a.d*.45));const l=innerWidth<690?113:184;if(o<26||c<88||o>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(o=Math.min(o,innerWidth-l),Ur.some(d=>Math.abs(d.x-o)<202&&Math.abs(d.y-c)<55))||Ur.length>=(innerWidth<690?3:6))continue;Ur.push({x:o,y:c}),a.show=!0,a.tag.style.transform="translate("+o.toFixed(1)+"px,"+c.toFixed(1)+"px)";const u=a.tag.lastChild,h=it(ri(a.d));u.textContent!==h&&(u.textContent=h)}}Pi&&pe.placeCursor(e);for(const r of Qt)r.sprite&&(r.sprite.visible=pe.active&&r.show,r.sprite.material.color.setHex(r===Pi?8781789:16777215)),pe.active||(r.tag.hidden=!r.show)}let ed=0,td=0,nd=0,fu=0,Ho=0,du=0;const Cn=Y(),zy=Y(1,0,0);function sm(){const i=Ce.speed;Q("speed").textContent=it(Fp(Zn?0:i));const e=Ui||at,{angle:t,behind:n,aligned:r}=zp(Ce.route?.sight||e.delta,pt.quaternion),s=Q("pointer");s.hidden=!!ni||!!Gt||!!He||r||!Hr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=it(e.name+(n?" · 身后":""))),Q("state").textContent=it(He?.descent?"着陆中":Zn?"暂停":!Ce.route&&!i&&at.id==="voyager"?"跟飞":Op(Ce));const a=(-pt.rotation.y*180/Math.PI%360+360)%360;Q("bearing").textContent=String(Math.round(a)%360).padStart(3,"0")+"°",rm.forEach((o,c)=>o.style.left=50+(c-12-a%15/5)*5+"%"),Ce.route&&(document.querySelector("progress").value=Ce.route.p),nm()}function am(i,e){if(pe.active&&!pe.begin(i,e))return;const t=Math.min(.05,Math.max(0,(i-ed)/1e3));if(ed=i,hi+=t,Ho++,i-fu>=1200){const l=Ho*1e3/(i-fu);Lu=Math.round(l)+" FPS",!pe.active&&l<49&&Ho>10&&jo>.8&&!document.hidden?++du>=2&&(jo=Math.max(.8,jo*.85),gc(),du=0):du=0,fu=i,Ho=0}if(pe.active)pe.stickFlight?Cn.set(pe.steer,0,-pe.thrust).applyQuaternion(pe.suitRotation):Cn.copy(pe.rayDirection).multiplyScalar(pe.thrust),Qf(),xt>=0&&Gt?.mode!=="horizon"&&pe.source!=="controller"&&Cn.setScalar(0),Iy(t),xn>=0?(pe.pressed&&pe.openMenu(),xn===2||pe.menu?Cn.setScalar(0):Cn.multiplyScalar(.16)):pe.quick||pe.pressed&&pe.source!=="controller"&&Si&&!Pi?($p(),Cn.setScalar(0)):pe.pressed&&(Pi||pe.source==="controller")&&(Rh=Qt.indexOf(Pi||at),Cn.setScalar(0),pe.openMenu(),Jt=He?"main":"info");else{const l=u=>Number(Ci.has("Key"+u));Cn.set(l("D")-l("A"),0,l("S")-l("W")-Number(vc)).applyQuaternion(pt.quaternion),Cn.y+=l("E")-l("Q")}lu&&(Cn.lengthSq()?Cn.setScalar(0):lu=!1);const n=Gt?.mode==="horizon";Cn.lengthSq()&&!n&&((Ce.route||xt>=0)&&yi(),Gt&&wh());const r=!pe.menu&&!Zn&&Q("panel").hidden&&(pe.active||!document.hidden),s=pe.active?pe.menu&&Jt==="settings":!Q("panel").hidden&&!!Q("orbitRate");if(!He&&!Gt&&(r||s&&!Zn&&!Ce.route)&&Ce.tick(t),r&&xt>=0&&!Ce.route&&(Ps-=t)<=0&&yc(),Ce.route&&r){const l=Ce.route,u=l.detail,h=Ce.cruise(t);if(l.landing?.transfer&&(Ce.speed=l.landing.transfer*6*l.p*(1-l.p)/l.duration),Uy(l),ni?.approach(l.p),h&&l.next){ai(...l.next),pe.active&&pe.draw();return}if(h){jn?.cue("arrive"),at=h,Ui=h,xt>=0&&(Q("caption").textContent=qt[xt][1],Ps=qt[xt][3],h===ie.tri&&(h.obj.userData.start=hi)),Q("path").hidden=!0,(u==="pale"||h===ie.horizon)&&(Gt=ni.finish(!1),Q("aim").hidden=!0,Mr.visible=!1,In.background=new Qe(66317));const d=u?.custom?u:Ki.find(f=>f.id===(u==="rise"?"ce3":u));d&&(He=ni.finish(!1),Mr.visible=!1,In.background=new Qe(66054),u==="rise"&&(He.descent=0,He.eye.set(2.86,1.64,8.65),He.rise=0,He.earthrise(0)),!pe.active&&xt<0&&Cs(d.custom?"自由着陆 · 选择月面路标前往历史任务现场":d.kind+" · "+d.year+" 年任务现场"))}}else if(He){const l=He.descent;r&&xt>=0&&He.rise==null&&(He.guided=(He.guided||0)+t),r&&He.rise!=null&&He.earthrise(He.rise+=t),r&&He.update(t,Cn,Ce.throttle*(pe.grip||Ci.has("ShiftLeft")||Ci.has("ShiftRight")?4:1)),l&&!He.descent&&He.altitude<1.7&&jn?.cue("touchdown"),Ce.speed=He.speed}else if(n){const l=pe.grip||Ci.has("ShiftLeft")||Ci.has("ShiftRight");Ce.speed=r?Gt.fly(Cn,t,Ce.throttle*(l?4:1)):0}else r&&Ce.move(Cn,t,pe.grip||Ci.has("ShiftLeft")||Ci.has("ShiftRight"))==="board"&&(lu=!0,ai(ie.station,"cabin"));if(Gt){const l=Gt.update(r?t:0);if(Gt.mode==="horizon"&&l!==Cu){Cu=l;const u=l<0?qt.at(-1)[1]:id(qt.length+l,M_[l]);xt>=0?Q("caption").textContent=u:l<0&&!Gt.helpShown?(Gt.helpShown=!0,Ch=hi+5,pe.active||Cs(Ph)):l>=0&&!pe.active&&Cs(u)}}!He&&!Gt&&!Ce.route&&Ce.speed>0&&at.d>at.r*5&&at!==Ce.nearest&&(at=Ce.nearest);const a=Number(r&&Ce.speed>0),o=!r||Ce.route?.dock?0:Ce.route?Math.sin(Ce.route.p*Math.PI)**2*(ni?1-we.smoothstep(Ce.route.p,.32,.67):1):a*(.26+.74*Math.min(1,Math.log1p(Ce.speed/Ba)*.25));if(jn?.update(o,we.smoothstep(ie.hole.r/ie.hole.d,.012,.22)),Jo.group.visible=!pt.userData.hideBody&&!pe.menu,pt.userData.cabin=Ce.cabin,!He&&!Gt){Zo.update(hi,pe,Jo.group,t,a,o,Ce.heading,Ce.speed,Ce.route);for(const l of Qt)Zo.draw(l,hi);if(ni?.site){const{p:l,landing:u}=Ce.route,h=ie.moon.obj,d=we.lerp(u.start,.992,we.smootherstep(l,0,.72)),f=we.smootherstep(l,.27,.65)+(u.transfer?1-we.smootherstep(l,.21,.44):0);h.position.setLength(2700).applyAxisAngle(zy,-(Math.asin(d)+.08)*f),h.scale.setScalar(2700*d)}ni&&Ce.route?.detail==="pale"&&(ie.voyager.obj.position.y-=10*we.smoothstep(Ce.route.p,.12,.74))}else Zo.pose(pe,Jo.group,a,t);!pe.active&&i-td>45&&(Qf(),td=i),!pe.active&&i-nd>90&&(sm(),nd=i);const c=Si&&hi<Wa&&!Ce.route?(pe.source==="controller"?"按下摇杆继续":"左手捏合继续")+" · "+Kr[nn][0]:"";wy(hi,pe,Ce,Ui||at,xt,Zn,Q("caption").textContent,c,im()),pe.active?pe.draw():Fi.render(In,pt)}sm();am(performance.now());Q("startup").hidden=!0;Q("hud").hidden=!1;Fi.setAnimationLoop(am);
