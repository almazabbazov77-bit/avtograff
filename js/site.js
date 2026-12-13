/* =====================================================================
   Автограф — общий скрипт для всех страниц сайта.
   Данные услуг каждой страницы лежат в самой странице (SITE_CATS, SITE_S).
   ===================================================================== */
(function(){

  // ===== ТЕЛЕФОН, на который приходят заявки по СМС (11 цифр, с 7) =====
  var PHONE = "79125098113";

  // ===== СОЦСЕТИ: впишите ссылку в url — кнопка появится на всех страницах. Пустой url = кнопка скрыта =====
  // Сейчас соцсети СКРЫТЫ по просьбе заказчика. Чтобы вернуть — вставьте ссылку в url:
  //   Авито:     https://www.avito.ru/user/9acfdfa3f8b0d4e9997d3b473721d9b1/profile
  //   ВКонтакте: https://vk.com/club235400344
  //   Instagram: https://www.instagram.com/veronika___vershinina/
  var SOCIAL = [
    {id:"avito",     name:"Авито",      url:"", c:"#00a4f0"},
    {id:"vk",        name:"ВКонтакте",  url:"", c:"#0077ff"},
    {id:"instagram", name:"Instagram*", url:"", c:"#d6249f"},
    {id:"telegram",  name:"Telegram",   url:"", c:"#229ed9"}
  ];

  var CATS = window.SITE_CATS || [];
  var S = window.SITE_S || [];
  var MATS = window.SITE_MATS || [];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICONS = {
    whatsapp:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    telegram:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.6c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6.1 13.2l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.4 2.8c.9-.3 1.7.2 1.5 1.5z"/></svg>',
    vk:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.8 17.5C6.6 17.5 3.1 13.3 3 6.5h3.1c.1 5 2.3 7.1 4 7.5V6.5h2.9v4.3c1.7-.2 3.5-2.1 4.1-4.3H20c-.5 2.6-2.4 4.5-3.8 5.3 1.4.6 3.6 2.4 4.4 5.7h-3.2c-.7-2.2-2.4-3.9-4.7-4.1v4.1z"/></svg>',
    avito:'<svg viewBox="0 0 24 24"><circle cx="16.4" cy="7.4" r="4.4" fill="#00aaff"/><circle cx="7.4" cy="16.4" r="3.6" fill="#97cf26"/><circle cx="16.6" cy="16.8" r="2.7" fill="#a169f7"/><circle cx="7" cy="7.6" r="2" fill="#ff6163"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
  };

  // ----- соцсети
  (function renderSocial(){
    var active = SOCIAL.filter(function(s){ return s.url; });
    document.querySelectorAll(".js-soc").forEach(function(box){
      var skip = (box.dataset.skip || "").split(",");
      var big = box.dataset.mode === "big";
      box.innerHTML = active.filter(function(s){ return skip.indexOf(s.id) < 0; }).map(function(s){
        var ext = /^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : '';
        var nm = s.name.replace("*","");
        return '<a href="'+s.url+'"'+ext+' style="--c:'+s.c+'" aria-label="'+nm+'" title="'+nm+'">'+ICONS[s.id]+(big ? '<span>'+s.name+'</span>' : '')+'</a>';
      }).join("");
      // нет ни одной ссылки — прячем весь блок вместе с подписью «Мы в соцсетях»
      var wrap = box.closest(".soc-row, .socbig-wrap") || box;
      wrap.style.display = box.innerHTML ? "" : "none";
    });
    var ig = active.some(function(s){ return s.id === "instagram"; });
    document.querySelectorAll(".js-socnote").forEach(function(n){ n.hidden = !ig; });
  })();

  var fmt = function(n){ return n==null ? null : "от " + n.toLocaleString("ru-RU").replace(/ |,/g," ") + " ₽"; };
  var catName = function(id){ var c = CATS.filter(function(c){return c.id===id})[0]; return c ? c.name : ""; };
  var esc = function(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]}); };

  // ----- каталог Comfortmat (только где есть блок #cgrid)
  (function(){
    var grid = document.getElementById("cgrid"), mf = document.getElementById("mf"), more = document.getElementById("mmore");
    if (!grid || !MATS.length) return;
    var M_LIMIT = window.matchMedia("(max-width:640px)").matches ? 6 : 12, mOpen = false, mCur = "all";
    var SER = {all:"Все", t:"Серия «Тишина»", c:"Comfortmat"};
    var cnt = {all:MATS.length, t:0, c:0};
    MATS.forEach(function(m){ cnt[m[0]]++; });
    mf.innerHTML = ["all","t","c"].map(function(k){
      return '<button type="button" data-m="'+k+'" aria-pressed="'+(k==="all")+'">'+SER[k]+'<sup>'+cnt[k]+'</sup></button>';
    }).join("");
    grid.innerHTML = MATS.map(function(m){
      return '<div class="citem" data-s="'+m[0]+'"><div class="citem__img"><img src="img/cm/'+m[4]+'.jpg" alt="Comfortmat '+m[1]+'" loading="lazy" width="360" height="360"></div>'+
        '<div class="citem__nm">'+m[1]+(m[3]?'<small>'+m[3]+'</small>':'')+'</div>'+
        '<div class="citem__pr">'+Number(m[2]).toLocaleString("ru-RU").replace(/\s/g," ")+' ₽</div></div>';
    }).join("");
    var items = grid.children;
    function paint(){
      var shown = 0, total = 0;
      for (var i=0;i<items.length;i++){
        var ok = mCur==="all" || items[i].dataset.s===mCur;
        if (ok) total++;
        var vis = ok && (mOpen || shown < M_LIMIT);
        if (vis) shown++;
        items[i].hidden = !vis;
      }
      more.hidden = total <= M_LIMIT;
      more.textContent = mOpen ? "Свернуть" : "Показать все " + total + " позиций";
    }
    mf.addEventListener("click", function(e){
      var b = e.target.closest("button"); if (!b) return;
      mCur = b.dataset.m;
      mf.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x===b); });
      paint();
    });
    more.addEventListener("click", function(){
      mOpen = !mOpen; paint();
      if (!mOpen) document.getElementById("cmcat").scrollIntoView({behavior:"smooth", block:"start"});
    });
    paint();
  })();

  // ----- выпадающие списки услуг в формах записи
  document.querySelectorAll(".js-svc-select").forEach(function(sel){
    var h = '<option value="">Не знаю, нужна консультация</option>';
    CATS.forEach(function(c){
      h += '<optgroup label="'+esc(c.title)+'">';
      S.filter(function(s){return s[0]===c.id}).forEach(function(s){ h += '<option>'+esc(s[1])+'</option>'; });
      h += '</optgroup>';
    });
    sel.innerHTML = h;
  });

  // ----- прайс-лист (только где есть блок #filters)
  var fWrap = document.getElementById("filters");
  var applyFilter = function(){};
  if (fWrap){
    var fHtml = '<button type="button" data-f="all" aria-pressed="true">Все услуги<sup>'+S.length+'</sup></button>';
    CATS.forEach(function(c){
      var n = S.filter(function(s){return s[0]===c.id}).length;
      fHtml += '<button type="button" data-f="'+c.id+'" aria-pressed="false">'+c.name+'<sup>'+n+'</sup></button>';
    });
    fWrap.innerHTML = fHtml;

    var cards = document.getElementById("cards");
    cards.innerHTML = S.map(function(s,i){
      var p = fmt(s[2]);
      return '<article class="card" data-cat="'+s[0]+'">'+
        '<div class="card__top"><span class="tag">'+catName(s[0])+'</span><span class="card__no">'+String(i+1).padStart(2,"0")+'</span></div>'+
        '<h3>'+esc(s[1])+'</h3><p>'+esc(s[3])+'</p>'+
        '<div class="card__foot"><div class="price"><small>Стоимость</small>'+(p?'<b>'+p+'</b>':'<b class="ask">'+(s[4]||"после осмотра")+'</b>')+'</div>'+
        '<button class="btn btn--sm js-book" data-service="'+esc(s[1])+'">Записаться</button></div></article>';
    }).join("");

    var table = document.getElementById("table");
    table.innerHTML = CATS.map(function(c){
      var rows = S.filter(function(s){return s[0]===c.id}).map(function(s){
        return '<div class="prow"><span class="n">'+esc(s[1])+'</span><span class="d"></span><span class="p">'+(fmt(s[2])||s[4]||"по осмотру")+'</span><button class="js-book" data-service="'+esc(s[1])+'">Записаться →</button></div>';
      }).join("");
      return '<div class="pgroup" data-cat="'+c.id+'"><div class="pgroup__h"><h3><i></i>'+c.title+'</h3><span>'+c.from+'</span></div>'+rows+'</div>';
    }).join("");

    // в режиме «Все» сначала показываем 6 карточек
    var LIMIT = 6, expanded = false, curF = "all";
    var moreWrap = document.getElementById("moreWrap");
    document.getElementById("moreN").textContent = "(" + S.length + ")";
    applyFilter = function(f){
      curF = f;
      fWrap.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.f===f ? "true":"false"); });
      document.querySelectorAll("#table .pgroup").forEach(function(el){
        el.style.display = (f==="all" || el.dataset.cat===f) ? "" : "none";
      });
      document.querySelectorAll("#cards .card").forEach(function(el, i){
        var show = (f==="all" || el.dataset.cat===f) && !(f==="all" && !expanded && i >= LIMIT);
        el.style.display = show ? "" : "none";
      });
      moreWrap.style.display = (f==="all" && !expanded && S.length > LIMIT) ? "" : "none";
    };
    document.getElementById("moreBtn").addEventListener("click", function(){ expanded = true; applyFilter(curF); });
    applyFilter("all");
    fWrap.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      applyFilter(b.dataset.f);
      b.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
    });

    var svc = document.getElementById("svc");
    document.querySelectorAll("[data-view]").forEach(function(b){
      b.addEventListener("click", function(){
        document.querySelectorAll("[data-view]").forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); });
        svc.classList.toggle("view-table", b.dataset.view==="table");
      });
    });

    // плитки направлений -> прайс с нужной вкладкой
    document.querySelectorAll("[data-go]").forEach(function(t){
      t.addEventListener("click", function(){
        applyFilter(t.dataset.go);
        document.getElementById("prices").scrollIntoView({behavior:"smooth"});
      });
    });
  }

  // ----- мобильное меню
  var burger = document.querySelector(".burger");
  function closeMenu(){
    if (!document.body.classList.contains("menu-open")) return;
    document.body.classList.remove("menu-open"); burger.setAttribute("aria-expanded","false"); document.body.style.overflow = "";
  }
  burger.addEventListener("click", function(){
    var on = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", on ? "true":"false");
    document.body.style.overflow = on ? "hidden" : "";
  });
  document.querySelectorAll(".mnav a").forEach(function(a){ a.addEventListener("click", closeMenu); });

  // ----- окно записи
  var modal = document.getElementById("modal");
  var mSel = modal.querySelector("select");
  var mSub = modal.querySelector(".js-m-sub");
  var lastFocus = null;
  function openModal(service){
    lastFocus = document.activeElement;
    mSel.value = service || "";
    if (service && mSel.value !== service) mSel.value = "";
    mSub.textContent = service ? "Услуга: " + service + ". Заявка придёт мастеру по СМС, он перезвонит." : "Оставьте телефон — заявка придёт мастеру по СМС, он перезвонит.";
    modal.classList.add("on");
    document.body.style.overflow = "hidden";
    setTimeout(function(){ modal.querySelector("input").focus(); }, 250);
  }
  function closeModal(){
    if (!modal.classList.contains("on")) return;
    modal.classList.remove("on"); document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function(e){
    var b = e.target.closest(".js-book");
    if (b){ e.preventDefault(); closeMenu(); openModal(b.dataset.service); }
  });
  modal.addEventListener("click", function(e){ if (e.target===modal || e.target.closest(".modal__x")) closeModal(); });
  document.addEventListener("keydown", function(e){ if (e.key==="Escape"){ closeModal(); closeMenu(); } });

  // ----- формы -> СМС мастеру
  // 1) Сначала заявка уходит на сервер (send.php на Beget) — он сам шлёт СМС мастеру через SMS.ru.
  // 2) Если сервера нет (GitHub, компьютер) или он не ответил — запасной вариант:
  //    на телефоне открывается «Сообщения» с готовым текстом, на компьютере показываем номер и текст.
  var SEND_URL = "send.php";
  var isPhone = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  var telTxt = "+7 (" + PHONE.slice(1,4) + ") " + PHONE.slice(4,7) + "-" + PHONE.slice(7,9) + "-" + PHONE.slice(9,11);
  function msgBox(f){
    var box = f.querySelector(".sms-desk");
    if (!box){ box = document.createElement("div"); f.appendChild(box); }
    box.className = "sms-desk";
    return box;
  }
  function fallback(f, text){
    if (isPhone){
      window.location.href = "sms:+" + PHONE + "?&body=" + encodeURIComponent(text);
      return;
    }
    msgBox(f).innerHTML = "<b>СМС отправляется с телефона.</b> Позвоните или отправьте СМС на номер " +
      '<a href="tel:+' + PHONE + '">' + telTxt + "</a> — текст заявки:" +
      "<pre>" + esc(text) + "</pre>";
  }
  document.querySelectorAll(".js-form").forEach(function(f){
    f.addEventListener("submit", function(e){
      e.preventDefault();
      var d = new FormData(f);
      var lines = ["Здравствуйте! Хочу записаться в «Автограф»."];
      if (d.get("name")) lines.push("Имя: " + d.get("name"));
      if (d.get("tel")) lines.push("Телефон: " + d.get("tel"));
      if (d.get("car")) lines.push("Авто: " + d.get("car"));
      lines.push("Услуга: " + (d.get("service") || "нужна консультация"));
      if (d.get("msg")) lines.push("Комментарий: " + d.get("msg"));
      var text = lines.join("\n");
      var btn = f.querySelector("[type=submit]");
      if (btn) btn.disabled = true;
      var done = false;
      var timer = setTimeout(function(){ if (!done){ done = true; if (btn) btn.disabled = false; fallback(f, text); } }, 12000);
      fetch(SEND_URL, { method: "POST", body: d })
        .then(function(r){ return r.ok ? r.json() : { ok: false }; })
        .catch(function(){ return { ok: false }; })
        .then(function(res){
          if (done) return;
          done = true; clearTimeout(timer);
          if (btn) btn.disabled = false;
          if (res && res.ok){
            var box = msgBox(f);
            box.className = "sms-desk ok";
            box.innerHTML = "<b>Заявка отправлена!</b> Мастер получил СМС и скоро перезвонит. " +
              'Если срочно — звоните: <a href="tel:+' + PHONE + '">' + telTxt + "</a>";
            f.querySelectorAll("input:not(.hp), textarea").forEach(function(i){ i.value = ""; });
          } else {
            fallback(f, text);
          }
        });
    });
  });

  // ----- было/стало (только где есть #ba)
  var ba = document.getElementById("ba");
  if (ba) (function(){
    var baPos = 50, touched = false, drag = false;
    function setP(p){
      baPos = Math.max(0, Math.min(100, p));
      ba.style.setProperty("--x", baPos + "%");
      ba.setAttribute("aria-valuenow", Math.round(baPos));
    }
    function setX(clientX){
      var r = ba.getBoundingClientRect();
      setP((clientX - r.left) / r.width * 100);
    }
    ba.addEventListener("keydown", function(e){
      if (e.key==="ArrowLeft"){ touched = true; setP(baPos - 5); e.preventDefault(); }
      if (e.key==="ArrowRight"){ touched = true; setP(baPos + 5); e.preventDefault(); }
    });
    // подсказка: ползунок сам качнётся, когда блок впервые попадёт в экран
    if (!reduce && "IntersectionObserver" in window){
      var hintIO = new IntersectionObserver(function(es){
        if (!es[0].isIntersecting) return;
        hintIO.disconnect();
        var t0 = null;
        function step(t){
          if (touched) return;
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / 1800);
          setP(50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k));
          if (k < 1) requestAnimationFrame(step);
        }
        setTimeout(function(){ requestAnimationFrame(step); }, 500);
      }, {threshold:.5});
      hintIO.observe(ba);
    }
    ba.addEventListener("pointerdown", function(e){ touched = true; drag = true; ba.setPointerCapture(e.pointerId); setX(e.clientX); });
    ba.addEventListener("pointermove", function(e){ if (drag) setX(e.clientX); });
    ba.addEventListener("pointerup", function(){ drag = false; });
    ba.addEventListener("pointercancel", function(){ drag = false; });
  })();

  // ----- появление блоков при прокрутке
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, {threshold:.12, rootMargin:"0px 0px -40px 0px"});
    document.querySelectorAll(".rv").forEach(function(el, i){
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".rv").forEach(function(el){ el.classList.add("in"); });
  }

  // ----- слайд-шоу в первом экране (если фото больше одного)
  var show = document.getElementById("show");
  if (show && show.querySelectorAll("img").length > 1) (function(){
    var slides = show.querySelectorAll("img"), dots = show.querySelectorAll(".hero__dots button");
    var capEl = show.querySelector(".js-cap"), priceEl = show.querySelector(".js-price");
    var cur = 0, timer = null;
    function go(i){
      slides[cur].classList.remove("on"); if (dots[cur]) dots[cur].classList.remove("on");
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add("on"); if (dots[cur]) dots[cur].classList.add("on");
      if (capEl) capEl.textContent = slides[cur].dataset.cap;
      if (priceEl) priceEl.textContent = slides[cur].dataset.price;
    }
    function play(){ if (!reduce){ clearInterval(timer); timer = setInterval(function(){ go(cur + 1); }, 4200); } }
    dots.forEach(function(d, i){ d.addEventListener("click", function(){ go(i); play(); }); });
    play();
  })();

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
