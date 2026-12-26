(() => {
  "use strict";
  document.documentElement.classList.add("js");

  const records = [
    { image:"assets/level-0.png", en:["Level 0 — The Yellow Rooms","Yellow wallpaper, damp carpet and fluorescent lighting. The first space challenges what you think you know about direction and distance."], zh:["Level 0 — 黄色房间","黄色墙纸、潮湿地毯与荧光灯。第一个空间让熟悉的方向和距离变得不再可靠。"], it:["Level 0 — Le stanze gialle","Carta da parati gialla, moquette umida e lampade fluorescenti. Il primo spazio mette in dubbio orientamento e distanza."] },
    { image:"assets/level-bang.png", en:["Level ! — Run for Your Life","A red-lit passage and a pursuit that makes every obstacle count. Keep moving and find the steel door."], zh:["Level ! — 夺命狂奔","红色灯光下的走廊与紧张追逐，每个障碍都可能决定生死。保持奔跑，寻找钢门。"], it:["Level ! — Corri per la tua vita","Un corridoio rosso e un inseguimento in cui ogni ostacolo conta. Continua a correre verso la porta d’acciaio."] },
    { image:"assets/level-1.png", en:["Level 1 — The Service Garage","A quiet concrete garage, service tunnels and electrical equipment. Restore power to progress."], zh:["Level 1 — 维修车库","寂静的混凝土车库、维修通道和电气设备。恢复供电才能继续前进。"], it:["Level 1 — Il garage di servizio","Un garage silenzioso di cemento, passaggi tecnici e apparecchiature elettriche. Ripristina l'alimentazione per proseguire."] },
    { image:"assets/level-94.png", en:["Level 94 — Motion","A strange open landscape of repeated houses and empty roads. Observe the numbered buildings and tune the relays."], zh:["Level 94 — Motion","重复的房屋与空旷道路构成异常的开阔空间。观察编号建筑并调试中继设备。"], it:["Level 94 — Motion","Un paesaggio inquietante di case ripetute e strade vuote. Osserva gli edifici numerati e sintonizza i relè."] },
    { image:"assets/level-37.png", en:["Level 37 — Sublimity","Flooded tiled rooms, pastel light and the sound of pipes. Explore the pool complex and restore the pumps."], zh:["Level 37 — 崇高","积水的瓷砖空间、柔和色调的光线与管道声。探索泳池区域并恢复水泵。"], it:["Level 37 — Sublimity","Stanze piastrellate allagate, luce tenue e il suono delle tubature. Esplora le piscine e ripristina le pompe."] },
    { image:"assets/level-188.png", en:["Level 188 — Courtyard","An observation hall looking toward rows of illuminated windows. Follow the records and find the correct sequence."], zh:["Level 188 — 庭院","观察大厅外是一排排亮起的窗户。循着档案线索找出正确顺序。"], it:["Level 188 — Il cortile","Una sala di osservazione affacciata su file di finestre illuminate. Segui i registri e trova la sequenza corretta."] },
    { image:"assets/c324.png", en:["C-324 — Transit","A confined transit sequence between unfamiliar places. Listen to the signal and prepare for the final landing."], zh:["C-324 — 中转","陌生空间之间的封闭中转过程。留心通讯信号，为最后的停靠做好准备。"], it:["C-324 — Transito","Un passaggio confinato tra luoghi sconosciuti. Ascolta il segnale e preparati all'ultimo arrivo."] },
    { image:"assets/floor1000.png", en:["Floor 1000 — The Terminal Landing","The last recorded destination in the current campaign. The remainder is left to the player."], zh:["Floor 1000 — 终点停靠","当前主线最后记录的目的地。接下来发生的事留给玩家亲自探索。"], it:["Floor 1000 — L'arrivo al terminale","L'ultima destinazione registrata nella campagna attuale. Il resto è lasciato al giocatore."] }
  ];

  const select = document.getElementById("locale");
  const elements = [...document.querySelectorAll("[data-key]")];
  const base = new Map(elements.map(el => [el,el.innerHTML]));
  const valid = ["en","zh","it"];
  const memoryKey = "backrooms-website-language";
  let locale = "en";
  try { const pref=localStorage.getItem(memoryKey); if(valid.includes(pref)) locale=pref; } catch (_) {}
  let index = 0;
  let previousFocus = null;
  const levelVisual = document.querySelector(".level-visual");
  const levelImage = document.getElementById("level-image");
  const imageDialog = document.getElementById("image-dialog");
  const fullImage = document.getElementById("dialog-image");
  const nav = document.getElementById("primary-nav");
  const navToggle = document.querySelector(".nav-toggle");

  const altByAsset={
    "assets/level-0.png":{en:"Yellow wallpaper, worn carpet and fluorescent lights in an actual Godot render of Level 0",zh:"真实 Godot Level 0 画面：黄色壁纸、磨损地毯与荧光灯",it:"Carta da parati gialla, moquette usurata e luci fluorescenti nel rendering reale di Level 0"},
    "assets/salvage-market.png":{en:"Atlas in the second-floor market during actual game QA",zh:"真实游戏验收中，Atlas 位于二楼市场",it:"Atlas nel mercato al secondo piano durante il QA reale"},
    "assets/salvage-chest.png":{en:"A chest in the actual Archive Salvage scene",zh:"Archive Salvage 真实场景中的宝箱",it:"Un forziere nella scena reale di Archive Salvage"},
    "assets/salvage-map.png":{en:"Archive Salvage in-game survey map",zh:"Archive Salvage 游戏内调查地图",it:"La mappa di ricognizione in Archive Salvage"},
    "assets/atlas.png":{en:"Atlas and the actual extraction settlement screen",zh:"Atlas 与真实撤离结算界面",it:"Atlas e la schermata reale del riepilogo di evacuazione"},
    "assets/bulletin.png":{en:"Actual Facility Bulletin in-game interface",zh:"真实设施通讯公告游戏内界面",it:"Interfaccia reale del bollettino della struttura"}
  };
  const ui = {
    en:{prev:"Previous level",next:"Next level",select:"Select level",viewer:"Screenshot viewer",close:"Close screenshot",image:"View full screenshot",primary:"Primary navigation",footer:"Footer navigation",record:"RECORD",title:"Backrooms: Exit Protocol — The Field Archive"},
    zh:{prev:"上一关",next:"下一关",select:"选择关卡",viewer:"截图查看器",close:"关闭截图",image:"查看完整截图",primary:"主导航",footer:"页尾导航",record:"档案",title:"Backrooms: Exit Protocol — 设施档案"},
    it:{prev:"Livello precedente",next:"Livello successivo",select:"Seleziona livello",viewer:"Visualizzatore screenshot",close:"Chiudi screenshot",image:"Visualizza immagine completa",primary:"Navigazione principale",footer:"Navigazione a piè di pagina",record:"REGISTRO",title:"Backrooms: Exit Protocol — Archivio operativo"}
  };
  function renderLevel(animate=true) {
    const record = records[index];
    const [title,copy] = record[locale];
    if (levelImage.getAttribute("src")!==record.image) {
      levelImage.setAttribute("src",record.image);
      if (animate) {
        levelVisual.classList.remove("changing");
        void levelVisual.offsetWidth;
        levelVisual.classList.add("changing");
      }
    }
    levelImage.alt = title;
    document.getElementById("level-title").textContent=title;
    document.getElementById("level-copy").textContent=copy;
    document.getElementById("level-record").textContent=ui[locale].record+" / "+String(index).padStart(2,"0");
    document.getElementById("level-count").textContent=String(index+1).padStart(2,"0")+" / "+String(records.length).padStart(2,"0");
    document.querySelectorAll("[data-level]").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.level)===index?"true":"false"));
  }
  function applyLanguage(language, remember=false) {
    if(!valid.includes(language)) return;
    locale=language;
    document.documentElement.lang=language==="zh"?"zh-Hans":language;
    document.documentElement.dataset.locale=language;
    select.value=language;
    elements.forEach(el=>{
      if(language==="en") el.innerHTML=base.get(el);
      else {
        const value=window.TRANSLATIONS[language][el.dataset.key];
        if(typeof value==="string") el.textContent=value;
      }
    });
    const copy=ui[language];
    document.title=copy.title;
    document.getElementById("level-prev").setAttribute("aria-label",copy.prev);
    document.getElementById("level-next").setAttribute("aria-label",copy.next);
    document.getElementById("level-tabs").setAttribute("aria-label",copy.select);
    imageDialog.setAttribute("aria-label",copy.viewer);
    document.getElementById("dialog-close").setAttribute("aria-label",copy.close);
    document.querySelectorAll("[data-image]").forEach(el=>el.setAttribute("aria-label",copy.image));
    nav.setAttribute("aria-label",copy.primary);
    document.querySelector(".footer nav").setAttribute("aria-label",copy.footer);
    document.querySelectorAll("img:not(#level-image):not(#dialog-image)").forEach(img=>{
      const labels=altByAsset[img.getAttribute("src")]; if(labels) img.alt=labels[language];
    });
    renderLevel(false);
    if(remember) {try{localStorage.setItem(memoryKey,language);}catch(_){}}
  }
  applyLanguage(locale);
  select.addEventListener("change",()=>applyLanguage(select.value,true));
  document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{index=Number(b.dataset.level);renderLevel();}));
  document.getElementById("level-next").addEventListener("click",()=>{index=(index+1)%records.length;renderLevel();});
  document.getElementById("level-prev").addEventListener("click",()=>{index=(index+records.length-1)%records.length;renderLevel();});
  document.getElementById("level-tabs").addEventListener("keydown",event=>{
    if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
    if(!event.target.matches("[data-level]"))return;
    event.preventDefault();
    index=(Number(event.target.dataset.level)+(event.key==="ArrowRight"?1:records.length-1))%records.length;
    renderLevel();
    document.querySelector("[data-level='"+index+"']").focus();
  });
  const closeNav=()=>{nav.classList.remove("open");navToggle.setAttribute("aria-expanded","false");};
  navToggle.addEventListener("click",()=>{
    if(nav.classList.contains("open")) closeNav();
    else {nav.classList.add("open");navToggle.setAttribute("aria-expanded","true");}
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeNav));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&nav.classList.contains("open")){closeNav();navToggle.focus();}});
  const media=window.matchMedia("(min-width: 741px)");
  if(media.addEventListener)media.addEventListener("change",event=>{if(event.matches)closeNav();});
  document.querySelectorAll("[data-image]").forEach(b=>b.addEventListener("click",()=>{
    const source=b.dataset.image==="level"?records[index].image:b.dataset.image;
    const caption=b.closest("figure")?.querySelector("img")?.alt||records[index][locale][0];
    previousFocus=b;fullImage.src=source;fullImage.alt=caption;
    if(typeof imageDialog.showModal==="function")imageDialog.showModal();
    else {imageDialog.setAttribute("open","");}
    document.getElementById("dialog-close").focus();
  }));
  function closeImage(){
    if(typeof imageDialog.close==="function")imageDialog.close();
    else imageDialog.removeAttribute("open");
  }
  document.getElementById("dialog-close").addEventListener("click",closeImage);
  imageDialog.addEventListener("click",e=>{if(e.target===imageDialog)closeImage();});
  imageDialog.addEventListener("close",()=>{if(previousFocus)previousFocus.focus();previousFocus=null;});
  let reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals=[...document.querySelectorAll(".reveal")];
  if(!("IntersectionObserver" in window)||reduced) reveals.forEach(el=>el.classList.add("in-view"));
  else {
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target);}});
    },{threshold:.07});
    reveals.forEach(el=>observer.observe(el));
  }
})();
