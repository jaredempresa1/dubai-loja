// codigo novo da loja

// GRADE VOGUE - final margem e hover (15/12/2026)
(function(){
  function fix(){
    return;
    document.querySelectorAll('.js-item-product .item-name').forEach(function(el){
      el.style.setProperty('transform','none','important');
      el.style.setProperty('margin-left','8px','important');
    });
    document.querySelectorAll('.js-item-product .item-price-container').forEach(function(el){
      el.style.setProperty('transform','none','important');
      el.style.setProperty('margin-right','8px','important');
    });
    document.querySelectorAll('.js-item-product img.item-image-secondary').forEach(function(img){
      img.style.setProperty('width','68%','important');
      img.style.setProperty('max-width','68%','important');
      img.style.setProperty('height','auto','important');
      img.style.setProperty('padding','0','important');
      img.style.setProperty('transition','none','important');
    });
  }
  fix();
  setInterval(fix, 400);
  document.addEventListener('mouseover', fix, true);
})();
!function(){var e=location.pathname;if(!/^\/(cart|carrinho|checkout|account)/.test(e)){try{if("ok"===localStorage.getItem("sg_news")||sessionStorage.getItem("sg_news_x"))return}catch(e){}setTimeout(function(){if(!document.getElementById("sg-pop")){var e=document.querySelector("#lv .lvbig"),t=e&&(e.currentSrc||e.src)||"",o=document.createElement("div");if(o.id="sg-pop",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.innerHTML='<div class="sgp-box"><div class="sgp-img"></div><div class="sgp-form"><button type="button" class="sgp-x" aria-label="Fechar"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l16 16M20 4L4 20"/></svg></button><div class="sgp-t">Cadastre-se em nossa newsletter</div><label for="sgp-e">E-MAIL*</label><input id="sgp-e" type="email" placeholder="E-mail" autocomplete="email"><p>Ao clicar em “Cadastrar”, você declara que concorda que os seus dados pessoais sejam tratados para se cadastrar na newsletter da Dubai.</p><button type="button" class="sgp-ok">Cadastrar</button><div class="sgp-msg" aria-live="polite"></div></div></div>',t){var a=new Image;a.src=t,a.alt="Dubai",o.querySelector(".sgp-img").appendChild(a)}document.body.appendChild(o);var s=o.querySelector("input"),n=o.querySelector(".sgp-msg");o.querySelector(".sgp-x").addEventListener("click",r),o.querySelector(".sgp-ok").addEventListener("click",c),s.addEventListener("keydown",function(e){"Enter"===e.key&&(e.preventDefault(),c())}),o.addEventListener("click",function(e){e.target===o&&r()}),document.addEventListener("keydown",i,!0),setTimeout(function(){s.focus()},300)}function r(){try{sessionStorage.setItem("sg_news_x","1")}catch(e){}document.removeEventListener("keydown",i,!0),o.parentNode&&o.parentNode.removeChild(o)}function i(e){"Escape"===e.key&&r()}function c(){var e=s.value.trim();if(/^\S+@\S+\.\S+$/.test(e)){var t=document.querySelector('[class*="newsletter"] input[type="email"],form[action*="newsletter"] input[type="email"],footer input[type="email"]');if(t){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}));var o=t.closest("form"),a=o&&o.querySelector('[type="submit"],button');try{localStorage.setItem("sg_news","ok")}catch(e){}n.textContent="Obrigado! Seu e-mail foi cadastrado.",a?a.click():o&&(o.requestSubmit?o.requestSubmit():o.submit()),setTimeout(r,2200)}else n.textContent="Não foi possível enviar agora. Tente pelo rodapé do site."}else n.textContent="Digite um e-mail válido."}},4e3)}}();
// GRADE VOGUE - coracao pequeno no canto superior direito do quadrado cinza
(function(){
  function fix(){
    document.querySelectorAll('.js-item-product [data-fav-id]').forEach(function(h){
      var card = h.closest('.js-item-product');
      if(!card) return;
      var tile = card.querySelector('.js-item-image-padding');
      if(tile && h.parentNode !== tile){
        tile.style.setProperty('position','relative','important');
        tile.appendChild(h);
      }
      h.style.setProperty('display','flex','important');
      h.style.setProperty('position','absolute','important');
      h.style.setProperty('top','8px','important');
      h.style.setProperty('right','8px','important');
      h.style.setProperty('bottom','auto','important');
      h.style.setProperty('left','auto','important');
      h.style.setProperty('width','24px','important');
      h.style.setProperty('height','24px','important');
      h.style.setProperty('padding','0','important');
      h.style.setProperty('background','transparent','important');
      h.style.setProperty('border','0','important');
      h.style.setProperty('z-index','6','important');
      var svg = h.querySelector('svg');
      if(svg){
        svg.style.setProperty('width','16px','important');
        svg.style.setProperty('height','16px','important');
      }
    });
  }
  fix();
  [300,800,1500,3000,5000].forEach(function(t){ setTimeout(fix,t); });
  var r;
  window.addEventListener('resize',function(){ clearTimeout(r); r=setTimeout(fix,250); });
})();
// GRADE VOGUE - coracao no topo do quadrado (v2, vence o reposicionamento antigo)
(function(){
  function enforce(h){
    var want = {display:'flex',position:'absolute',top:'8px',right:'8px',bottom:'auto',left:'auto',width:'24px',height:'24px',padding:'0',background:'transparent',border:'0','z-index':'6'};
    for(var k in want){
      if(h.style.getPropertyValue(k) !== want[k] || h.style.getPropertyPriority(k) !== 'important'){
        h.style.setProperty(k, want[k], 'important');
      }
    }
    var svg = h.querySelector('svg');
    if(svg){
      svg.style.setProperty('width','16px','important');
      svg.style.setProperty('height','16px','important');
    }
  }
  function fix(){
    document.querySelectorAll('.js-item-product [data-fav-id]').forEach(function(h){
      var card = h.closest('.js-item-product');
      if(card) card.style.setProperty('position','relative','important');
      enforce(h);
      if(!h.__sgHeartWatch){
        h.__sgHeartWatch = true;
        new MutationObserver(function(){ enforce(h); })
          .observe(h, {attributes:true, attributeFilter:['style']});
      }
    });
  }
  fix();
  [300,800,1500,3000,5000,8000].forEach(function(t){ setTimeout(fix,t); });
  var r;
  window.addEventListener('resize',function(){ clearTimeout(r); r=setTimeout(fix,300); });
})();
// GRADE VOGUE - nome alinhado com a margem do quadrado
(function(){
  function fix(){
    return;
    document.querySelectorAll('.js-item-product .item-description, .js-item-product a.item-link, .js-item-product .item-name').forEach(function(el){
      el.style.setProperty('margin-left','0','important');
      el.style.setProperty('padding-left','0','important');
    });
    document.querySelectorAll('.js-item-product .item-name').forEach(function(el){
      el.style.setProperty('text-align','left','important');
    });
  }
  fix();
  [300,800,1500,3000].forEach(function(t){ setTimeout(fix,t); });
  var r;
  window.addEventListener('resize',function(){ clearTimeout(r); r=setTimeout(fix,300); });
})();
// GRADE VOGUE - respiro nome e preco igual a referencia (desktop)
(function(){
  function fix(){
    return;
    document.querySelectorAll('.js-item-product .item-name').forEach(function(el){
      el.style.setProperty('transform','translateX(8px)','important');
    });
    document.querySelectorAll('.js-item-product .item-price-container').forEach(function(el){
      el.style.setProperty('transform','translateX(-12px)','important');
    });
    document.querySelectorAll('.js-item-product .item-colors').forEach(function(el){
      el.style.setProperty('left','8px','important');
    });
  }
  fix();
  [350,850,1600,3100,5100].forEach(function(t){ setTimeout(fix,t); });
  var r;
  window.addEventListener('resize',function(){ clearTimeout(r); r=setTimeout(fix,300); });
})();

// POPUP RASPADINHA DUBAI (15/12/2026)
(function(){
  if(/^\/(cart|carrinho|checkout|account)/.test(location.pathname)) return;
  var CUPOM='VALEFRETE';
  var FOTO='https://cdn.jsdelivr.net/gh/jaredempresa1/dubai-loja@80c8e12fd0a81d9c171d115d377ddf7dfba5dfa7/popup.jpg';
  var K_DONE='sg_rp_done',K_GIFT='sg_rp_gift_x',K_SEEN='sg_rp_seen';
  function lget(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lset(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function sget(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
  function sset(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}

  var pre=new Image();pre.src=FOTO;

  /* remove o popup antigo de e-mail assim que ele aparecer */
  try{
    var obs=new MutationObserver(function(){
      var o=document.getElementById('sg-pop');
      if(o&&o.parentNode)o.parentNode.removeChild(o);
    });
    obs.observe(document.documentElement,{childList:true,subtree:true});
    setTimeout(function(){obs.disconnect()},12000);
  }catch(e){}

  var ICON={
    gift:function(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>'},
    x:function(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>'},
    check:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    copy:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>'
  };

  var stage=lget(K_DONE)==='1'?'coupon':'scratch';
  var overlay=null,gift=null,prevOverflow='';

  function sendNews(email){
    var t=document.querySelector('[class*="newsletter"] input[type="email"],form[action*="newsletter"] input[type="email"],footer input[type="email"]');
    if(!t||(overlay&&overlay.contains(t)))return false;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(t,email);
    t.dispatchEvent(new Event('input',{bubbles:true}));
    t.dispatchEvent(new Event('change',{bubbles:true}));
    var f=t.closest('form'),b=f&&f.querySelector('[type="submit"],button');
    if(b)b.click();else if(f){f.requestSubmit?f.requestSubmit():f.submit()}
    return true;
  }

  function html(){
    if(stage==='scratch'||stage==='reveal'){
      var rv=stage==='reveal';
      return '<div class="rp-logo">DUBAI</div>'
        +'<div class="rp-t">Tente a sorte</div>'
        +'<p class="rp-s">'+(rv?'Veja o que você ganhou':'Raspe abaixo para descobrir seu prêmio')+'</p>'
        +'<div class="rp-ticket'+(rv?' on':'')+'"><div class="rp-prize">'+ICON.gift(30)+'<b>Você ganhou frete grátis</b><span>na sua primeira compra</span></div>'+(rv?'':'<canvas class="rp-cv"></canvas>')+'</div>'
        +'<button type="button" class="rp-btn rp-collect"'+(rv?'':' hidden')+'>Coletar</button>'
        +'<button type="button" class="rp-no">Não, obrigado</button>';
    }
    if(stage==='email'){
      return '<div class="rp-t">Você ganhou frete grátis<br>na primeira compra</div>'
        +'<p class="rp-s">Digite seu e-mail para liberar o cupom</p>'
        +'<input class="rp-in" type="email" placeholder="Seu melhor e-mail" autocomplete="email">'
        +'<button type="button" class="rp-btn rp-go">Continuar</button>'
        +'<p class="rp-fine">Ao se inscrever, você concorda em receber nossos e-mails. Pode cancelar quando quiser.</p>'
        +'<div class="rp-msg" aria-live="polite"></div>';
    }
    return '<div class="rp-check">'+ICON.check+'</div>'
      +'<div class="rp-t">Seu cupom está pronto!</div>'
      +'<p class="rp-s">Use no checkout para garantir seu frete grátis</p>'
      +'<div class="rp-code"><span class="rp-cod">'+CUPOM+'</span><button type="button" class="rp-copy">'+ICON.copy+'<span>Copiar</span></button></div>'
      +'<button type="button" class="rp-btn rp-cont">Continuar comprando</button>';
  }

  function scratch(m){
    var cv=m.querySelector('.rp-cv'),t=m.querySelector('.rp-ticket');
    if(!cv||!t)return;
    var w=t.clientWidth,h=t.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
    var c=cv.getContext('2d');c.scale(dpr,dpr);
    var g=c.createLinearGradient(0,0,w,h);
    g.addColorStop(0,'#d3b982');g.addColorStop(.5,'#c2a263');g.addColorStop(1,'#d9c28f');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#fff';c.font='italic 600 26px Georgia,serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText('Raspe aqui',w/2,h/2);
    c.globalCompositeOperation='destination-out';
    c.lineWidth=46;c.lineCap='round';c.lineJoin='round';
    var down=false,last=null,moves=0,done=false;
    function pos(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
    function line(a,b){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
    function pct(){
      var d=c.getImageData(0,0,cv.width,cv.height).data,tot=0,cl=0;
      for(var i=3;i<d.length;i+=92){tot++;if(d[i]<128)cl++}
      return cl/tot;
    }
    function finish(){
      if(done)return;done=true;stage='reveal';
      cv.style.opacity='0';
      t.classList.add('on');
      var s=m.querySelector('.rp-s');if(s)s.textContent='Veja o que você ganhou';
      var col=m.querySelector('.rp-collect');if(col)col.hidden=false;
      setTimeout(function(){if(cv.parentNode)cv.parentNode.removeChild(cv)},600);
    }
    cv.addEventListener('pointerdown',function(e){
      down=true;last=pos(e);
      try{cv.setPointerCapture(e.pointerId)}catch(x){}
      line(last,last);e.preventDefault();
    });
    cv.addEventListener('pointermove',function(e){
      if(!down||done)return;
      var p=pos(e);line(last,p);last=p;
      if(++moves%8===0&&pct()>=.4)finish(); /* .4 = 40% raspado */
    });
    function up(){
      if(!down)return;down=false;
      if(!done&&pct()>=.4)finish();
    }
    cv.addEventListener('pointerup',up);
    cv.addEventListener('pointercancel',up);
  }

  function bind(m){
    var q=function(s){return m.querySelector(s)};
    if(stage==='scratch'||stage==='reveal'){
      q('.rp-no').onclick=close;
      q('.rp-collect').onclick=function(){stage='email';draw()};
      if(stage==='scratch')scratch(m);
    }else if(stage==='email'){
      var inp=q('.rp-in'),msg=q('.rp-msg');
      var go=function(){
        var v=inp.value.trim();
        if(!/^\S+@\S+\.\S+$/.test(v)){msg.textContent='Digite um e-mail válido.';return}
        if(!sendNews(v)){msg.textContent='Não foi possível enviar agora. Tente pelo rodapé do site.';return}
        lset('sg_news','ok');lset(K_DONE,'1');
        stage='coupon';draw();
      };
      q('.rp-go').onclick=go;
      inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();go()}};
      setTimeout(function(){inp.focus()},250);
    }else{
      var b=q('.rp-copy');
      b.onclick=function(){
        var ok=function(){b.querySelector('span').textContent='Copiado'};
        var fb=function(){
          var ta=document.createElement('textarea');
          ta.value=CUPOM;ta.style.position='fixed';ta.style.opacity='0';
          document.body.appendChild(ta);ta.select();
          try{document.execCommand('copy')}catch(e){}
          document.body.removeChild(ta);ok();
        };
        if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(CUPOM).then(ok,fb);else fb();
      };
      q('.rp-cont').onclick=close;
    }
  }

  function draw(){
    var m=overlay.querySelector('.rp-main');
    m.innerHTML=html();bind(m);
  }

  function onKey(e){if(e.key==='Escape')close()}

  function open(){
    if(overlay)return;
    hideGift();
    overlay=document.createElement('div');
    overlay.id='sg-rp';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.innerHTML='<div class="rp-box"><button type="button" class="rp-x" aria-label="Fechar">'+ICON.x(20)+'</button><div class="rp-main"></div><div class="rp-photo" style="background-image:url('+FOTO+')"></div></div>';
    document.body.appendChild(overlay);
    prevOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    overlay.addEventListener('click',function(e){if(e.target===overlay)close()});
    overlay.querySelector('.rp-x').onclick=close;
    document.addEventListener('keydown',onKey,true);
    draw();
  }

  function close(){
    if(!overlay)return;
    document.removeEventListener('keydown',onKey,true);
    if(overlay.parentNode)overlay.parentNode.removeChild(overlay);
    overlay=null;
    document.body.style.overflow=prevOverflow;
    showGift();
  }

  function hideGift(){
    if(gift&&gift.parentNode)gift.parentNode.removeChild(gift);
    gift=null;
  }

  function showGift(){
    if(gift||overlay)return;
    var gx=parseInt(lget(K_GIFT)||'0',10)||0;
    if(Date.now()-gx<3*864e5)return; /* X do presente: some por 3 dias */
    gift=document.createElement('div');
    gift.id='sg-rpg';
    gift.innerHTML='<button type="button" class="rpg-b" aria-label="Abrir presente">'+ICON.gift(26)+'</button><button type="button" class="rpg-x" aria-label="Dispensar">'+ICON.x(11)+'</button>';
    document.body.appendChild(gift);
    gift.querySelector('.rpg-b').onclick=open;
    gift.querySelector('.rpg-x').onclick=function(e){
      e.stopPropagation();lset(K_GIFT,String(Date.now()));hideGift();
    };
  }

  if(stage!=='coupon'&&!sget(K_SEEN)){
    setTimeout(function(){sset(K_SEEN,'1');open()},4000);
  }else{
    showGift();
  }
})();

// LINKS INTERNOS NO SUBDOMINIO (temporario, plano gratis) (16/12/2026)
// So age quando o site NAO esta no dominio proprio. Com o dominio de volta, nao faz nada.
(function(){
  var DOM=/^(www\.)?oticaliderbrasil\.com\.br$/i;
  if(DOM.test(location.hostname)) return;
  var ORIGEM=location.origin;

  function trocar(u){
    if(!u) return u;
    try{
      var a=new URL(u,location.href);
      if(DOM.test(a.hostname)) return ORIGEM+a.pathname+a.search+a.hash;
    }catch(e){}
    return u;
  }

  function corrigir(){
    var i,el,v,n;
    var links=document.querySelectorAll('a[href*="oticaliderbrasil.com.br"]');
    for(i=0;i<links.length;i++){
      el=links[i];v=el.getAttribute('href');n=trocar(v);
      if(n!==v) el.setAttribute('href',n);
    }
    var forms=document.querySelectorAll('form[action*="oticaliderbrasil.com.br"]');
    for(i=0;i<forms.length;i++){
      el=forms[i];v=el.getAttribute('action');n=trocar(v);
      if(n!==v) el.setAttribute('action',n);
    }
  }

  var t=null;
  function agendar(){
    if(t) return;
    t=setTimeout(function(){t=null;corrigir()},120);
  }

  corrigir();
  [500,1500,3500].forEach(function(ms){setTimeout(corrigir,ms)});

  try{
    new MutationObserver(agendar).observe(document.documentElement,{
      childList:true,subtree:true,attributes:true,attributeFilter:['href','action']
    });
  }catch(e){}

  // garantia: corrige o link no instante do clique, antes de navegar
  function aoClicar(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a) return;
    var v=a.getAttribute('href'),n=trocar(v);
    if(n!==v) a.setAttribute('href',n);
  }
  document.addEventListener('mousedown',aoClicar,true);
  document.addEventListener('touchstart',aoClicar,true);
  document.addEventListener('click',aoClicar,true);
})();
// HERO TELA CHEIA (16/12/2026)
(function(){
  if(location.pathname.replace(/\/+$/,'')!=='') return; /* so na pagina inicial */
  var BASE='https://cdn.jsdelivr.net/gh/jaredempresa1/dubai-loja@b827bbd42bef7a98187a2b62675fe9cf8749f1ab/';
  var LINK_ELAS='/oculos-de-sol-feminino-1hlzw/';
  var LINK_ELES='/oculos-de-sol-masculino-1b8be/';

  document.documentElement.classList.add('sg-home');
  var st=document.createElement('style');
  st.textContent=''
  +'html.sg-home .lv-hero,html.sg-home .lvyt,html.sg-home .lvcov,html.sg-home .lvtx{display:none!important}'
  +'.sg-hv-off{display:none!important}'
  +'#sg-hv{position:relative;width:100%;height:100vh;height:100svh;overflow:hidden;margin:0;padding:0;background:#2d190a;z-index:0}'
  +'#sg-hv picture,#sg-hv img{display:block;width:100%;height:100%}'
  +'#sg-hv img{object-fit:cover;object-position:center 62%}'
  +'#sg-hv::after{content:"";position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,.30) 0,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 52%,rgba(0,0,0,.45) 100%)}'
  +'#sg-hv .sg-hv-txt{position:absolute;left:0;right:0;bottom:9%;z-index:2;text-align:center;padding:0 20px;box-sizing:border-box}'
  +'#sg-hv .sg-hv-t{font-family:"EB Garamond","Cormorant Garamond",Garamond,Georgia,serif!important;font-style:italic!important;font-weight:400!important;font-size:clamp(22px,2.1vw,32px)!important;line-height:1.15!important;letter-spacing:0!important;text-transform:none!important;text-align:center!important;color:#fff!important;margin:0 0 22px!important;text-shadow:0 2px 14px rgba(0,0,0,.35)}'
  +'#sg-hv .sg-hv-links{display:flex;justify-content:center;gap:44px}'
  +'html body #sg-hv a.sg-hv-a{font-family:Jost,Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#fff!important;text-decoration:none!important;padding:0 0 3px!important;margin:0!important;border:0!important;border-bottom:1px solid #fff!important;border-radius:0!important;background:transparent!important}'
    +'@media (max-width:767px){#sg-hv .sg-hv-txt{bottom:calc(3% + env(safe-area-inset-bottom,0px))}#sg-hv .sg-hv-t{font-size:22px!important;margin:0 0 14px!important}#sg-hv .sg-hv-links{gap:30px}#sg-hv img{object-position:center 50%}}';
  document.head.appendChild(st);

  var lk=document.createElement('link');
  lk.rel='stylesheet';
  lk.href='https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@1,400&display=swap';
  document.head.appendChild(lk);

  function montar(final){
    if(document.getElementById('sg-hv')) return true;
    var s=document.querySelector('.js-home-main-slider,.js-home-slider,.home-slider,[class*="home-slider"]');
    var ref=null;
    if(s){ ref=s.closest('section')||s; }
    else if(final){
      var m=document.querySelector('main,#main-content,.js-main-content');
      ref=m&&m.firstElementChild;
    }
    if(!ref||!ref.parentNode) return false;
    var h=document.createElement('div');
    h.id='sg-hv';
    h.innerHTML='<picture><source media="(max-width:767px),(orientation:portrait)" srcset="'+BASE+'hero-mobile.jpg"><img src="'+BASE+'hero-desktop.jpg" alt="Dubai" fetchpriority="high"></picture>'
      +'<div class="sg-hv-txt"><p class="sg-hv-t">Quem aprecia o sol, aprecia o momento</p>'
      +'<div class="sg-hv-links"><a class="sg-hv-a" href="'+LINK_ELAS+'">Para elas</a><a class="sg-hv-a" href="'+LINK_ELES+'">Para eles</a></div></div>';
    ref.parentNode.insertBefore(h,ref);
    if(s) ref.classList.add('sg-hv-off');
    return true;
  }

  function iniciar(){
    if(montar(false)) return;
    var obs=new MutationObserver(function(){ if(montar(false)) obs.disconnect(); });
    obs.observe(document.documentElement,{childList:true,subtree:true});
    setTimeout(function(){ montar(true); obs.disconnect(); },3500);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',iniciar); else iniciar();
})();
// GRADE BERLUTI v3 - alinhamento e sugestoes no celular (17/12/2026)
(function(){
  if(!document.getElementById('sg-tinos')){
    var lk=document.createElement('link');
    lk.id='sg-tinos';
    lk.rel='stylesheet';
    lk.href='https://fonts.googleapis.com/css2?family=Tinos:wght@400&display=swap';
    document.head.appendChild(lk);
  }

  var RE=/^\s*(produtos?\s+similares?|dubai\s+sugest(ões|oes))\s*$/i;
  var titulos=[];

  function posicionar(){
    var alvo=window.innerWidth<768?16:28;
    titulos.forEach(function(el){
      if(!document.body.contains(el)) return;
      el.style.transform='none';
      var d=alvo-el.getBoundingClientRect().left;
      if(Math.abs(d)>1) el.style.transform='translateX('+d+'px)';
    });
  }

  function renomear(){
    var els=document.querySelectorAll('h1,h2,h3,h4,h5,.h1,.h2,.h3,.h4,.h5,[class*="title"],[class*="heading"]');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.childElementCount===0&&RE.test(el.textContent)){
        if(!/sugest/i.test(el.textContent)) el.textContent='Dubai Sugestões';
        el.classList.add('sg-sug-titulo');
        if(titulos.indexOf(el)<0) titulos.push(el);
      }
    }
    posicionar();
  }

  function achar(t){
    var n=t;
    for(var i=0;i<8&&n&&n!==document.body;i++){
      var ss=n.querySelectorAll?n.querySelectorAll('.swiper,.swiper-container'):[];
      for(var j=0;j<ss.length;j++){
        if(ss[j].swiper&&ss[j].querySelector('.js-item-product')) return ss[j];
      }
      n=n.parentNode;
    }
    return null;
  }

  function limparSug(s){
    var sw=s.querySelectorAll('.sg-swipe');
    for(var q=0;q<sw.length;q++){
      var im=sw[q].querySelectorAll('img');
      for(var j=im.length-1;j>=1;j--){
        if(im[j].parentNode) im[j].parentNode.removeChild(im[j]);
      }
      var tile=sw[q].parentNode;
      var br=tile&&tile.querySelector('.sg-bar2');
      if(br&&br.parentNode) br.parentNode.removeChild(br);
    }
  }

  function nativo(){
    if(window.innerWidth>=768) return;
    titulos.forEach(function(t){
      var s=achar(t);
      if(!s||s.__sgNat) return;
      s.__sgNat=1;
      try{ if(s.swiper) s.swiper.destroy(true,true); }catch(e){}
      s.classList.add('sg-sug');
      limparSug(s);
      var w=s.querySelector('.swiper-wrapper');
      if(!w) return;

      var sec=(s.closest&&s.closest('section'))||s.parentNode.parentNode;
      var ar=sec.querySelectorAll('[class*="swiper-button"],[class*="-prev"],[class*="-next"],[class*="_prev"],[class*="_next"]');
      for(var k=0;k<ar.length;k++){
        var a=ar[k];
        if(s.contains(a)) continue;
        var p=a.parentNode;
        var alvo=(p&&p!==sec&&!p.contains(s)&&!p.querySelector('.js-item-product'))?p:a;
        alvo.style.setProperty('display','none','important');
      }

      var b=document.createElement('button');
      b.type='button';
      b.className='sg-sug-next';
      b.setAttribute('aria-label','Próximo');
      b.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>';
      s.appendChild(b);

      function pos(){
        var tile=s.querySelector('.js-item-image-padding');
        if(!tile) return;
        var r=tile.getBoundingClientRect(),c=s.getBoundingClientRect();
        b.style.top=Math.round(r.top-c.top+r.height/2-15)+'px';
      }
      function vis(){
        var m=w.scrollWidth-w.clientWidth;
        b.style.display=(m-w.scrollLeft>6)?'flex':'none';
      }
      b.onclick=function(){ w.scrollBy({left:w.clientWidth*0.8,behavior:'smooth'}); };
      w.addEventListener('scroll',vis,{passive:true});
      pos();vis();
      [500,1500,3000].forEach(function(ms){setTimeout(function(){pos();vis()},ms)});
    });
  }

  function fotos(){
    if(window.innerWidth>=768) return;
    var ss=document.querySelectorAll('.js-item-product .sg-swipe');
    for(var i=0;i<ss.length;i++){
      var s=ss[i];
      var sug=s.closest&&s.closest('.sg-sug');
      var imgs=s.querySelectorAll('img');
      var total=imgs.length;
      var keep=sug?1:2;
      for(var j=total-1;j>=keep;j--){
        if(imgs[j].parentNode) imgs[j].parentNode.removeChild(imgs[j]);
      }
      if(sug||total<2||s.__sgBar) continue;
      s.__sgBar=1;
      var tile=s.parentNode;
      var bar=document.createElement('div');
      bar.className='sg-bar2';
      bar.innerHTML='<i></i>';
      tile.appendChild(bar);
      (function(s,bar){
        var ind=bar.firstChild;
        function up(){
          var m=s.scrollWidth-s.clientWidth;
          var p=m>0?Math.min(1,Math.max(0,s.scrollLeft/m)):0;
          ind.style.transform='translateX('+(p*100)+'%)';
        }
        s.addEventListener('scroll',up,{passive:true});
        up();
      })(s,bar);
    }
  }

  /* barrinhas de cor alinhadas com a esquerda do nome */
  function alinhar(){
    var cards=document.querySelectorAll('.js-item-product');
    for(var i=0;i<cards.length;i++){
      var c=cards[i];
      var nm=c.querySelector('.item-name');
      var cl=c.querySelector('.item-colors');
      if(!nm||!cl) continue;
      var b=cl.querySelector('.item-colors-bullet');
      if(!b) continue;
      cl.style.setProperty('margin-left','0','important');
      var rn=nm.getBoundingClientRect(),rb=b.getBoundingClientRect();
      if(!rn.width||!rb.width) continue;
      var d=rn.left-rb.left;
      if(Math.abs(d)>0.5) cl.style.setProperty('margin-left',d+'px','important');
    }
  }

  function tudo(){renomear();nativo();fotos();alinhar()}

  tudo();
  [400,1200,2500,5000,8000].forEach(function(t){setTimeout(tudo,t)});

  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){r=null;tudo()},250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}

  var rs=null;
  window.addEventListener('resize',function(){
    clearTimeout(rs);
    rs=setTimeout(tudo,300);
  });
})();
// CORES NA GRADE (18/12/2026)
(function(){
  var cacheGal={};
  function abs(u){ if(!u) return ''; return u.indexOf('//')===0?'https:'+u:u; }
  function chave(u){
    return String(u||'').replace(/^https?:/,'')
      .replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i,'')
      .replace(/\.(webp|jpe?g|png)(\?.*)?$/i,'');
  }
  function tam(u,w){ return u.replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i,'-'+w+'-0.webp'); }

  function variantes(card){
    if(card.__sgV) return card.__sgV;
    var el=card.querySelector('[data-variants]'),arr=[];
    try{ arr=JSON.parse(el.getAttribute('data-variants')); }catch(e){}
    card.__sgV=arr||[];
    return card.__sgV;
  }

  function urlProduto(card){
    var a=card.querySelector('a.item-link,a.js-product-item-image-link-private,a[href*="/produtos/"]');
    if(!a) return '';
    try{
      var u=new URL(a.getAttribute('href'),location.href);
      if(u.hostname!==location.hostname) u=new URL(u.pathname,location.origin);
      return u.origin+u.pathname;
    }catch(e){ return ''; }
  }

  function galeria(url){
    if(!url) return Promise.resolve([]);
    if(!cacheGal[url]){
      cacheGal[url]=fetch(url,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
        var d=new DOMParser().parseFromString(t,'text/html');
        var as=d.querySelectorAll('a[href]'),out=[],vistos={};
        for(var i=0;i<as.length;i++){
          var h=as[i].getAttribute('href')||'';
          if(!/\/products\/[^?#]+\.(webp|jpe?g|png)(\?.*)?$/i.test(h)) continue;
          var k=chave(h);
          if(vistos[k]) continue;
          vistos[k]=1;
          out.push(abs(h));
        }
        return out;
      }).catch(function(){ return []; });
    }
    return cacheGal[url];
  }

  function segunda(vars,v,gal){
    var n=gal.length;
    if(!n) return '';
    var minha=chave(v.image_url),outras={};
    vars.forEach(function(x){ if(x!==v&&x.image_url) outras[chave(x.image_url)]=1; });
    var i0=-1;
    for(var i=0;i<n;i++){ if(chave(gal[i])===minha){ i0=i; break; } }
    for(var s=1;s<=n;s++){
      var g=gal[(i0+s)%n],k=chave(g);
      if(k!==minha&&!outras[k]) return g;
    }
    return '';
  }

  function aplicar(card,main,sec){
    var f=card.querySelector('img.item-image-featured');
    if(f){
      f.removeAttribute('srcset');
      f.removeAttribute('data-srcset');
      f.removeAttribute('sizes');
      f.src=tam(main,640);
    }
    var h=card.querySelector('.sg-hover-img');
    if(h) h.style.backgroundImage='url("'+tam(sec||main,640)+'")';
    var sw=card.querySelector('.sg-swipe');
    if(sw){
      var im=sw.querySelectorAll('img');
      if(im[0]) im[0].src=tam(main,480);
      if(im[1]){ im[1].removeAttribute('loading'); im[1].src=tam(sec||main,480); }
      sw.scrollLeft=0;
    }
  }

  function trocar(b){
    var card=b.closest('.js-item-product');
    if(!card) return;
    var vid=b.getAttribute('data-variation-id')||'0';
    var opt=b.getAttribute('data-option');
    var todos=card.querySelectorAll('.item-colors .js-color-variant');
    for(var i=0;i<todos.length;i++) todos[i].classList.remove('sg-cor-on');
    b.classList.add('sg-cor-on');

    var vars=variantes(card),v=null;
    for(var j=0;j<vars.length;j++){
      if(String(vars[j]['option'+vid])===opt&&vars[j].image_url){ v=vars[j]; break; }
    }
    if(!v) return;
    var main=abs(v.image_url);
    card.__sgTok=(card.__sgTok||0)+1;
    var tok=card.__sgTok;
    aplicar(card,main,'');
    galeria(urlProduto(card)).then(function(gal){
      if(card.__sgTok!==tok) return;
      aplicar(card,main,segunda(vars,v,gal));
    });
  }

  function aoClicar(e){
    var b=e.target&&e.target.closest?e.target.closest('.js-item-product .js-color-variant'):null;
    if(!b) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();trocar(b);
  }
  document.addEventListener('click',aoClicar,true);

  function aquecer(e){
    var b=e.target&&e.target.closest?e.target.closest('.js-item-product .item-colors'):null;
    if(!b) return;
    var card=b.closest('.js-item-product');
    if(card&&!card.__sgAq){ card.__sgAq=1; galeria(urlProduto(card)); }
  }
  document.addEventListener('mouseover',aquecer,true);
  document.addEventListener('touchstart',aquecer,{capture:true,passive:true});

  function marcar(){
    var cs=document.querySelectorAll('.js-item-product .item-colors');
    for(var i=0;i<cs.length;i++){
      if(cs[i].querySelector('.sg-cor-on')) continue;
      var b=cs[i].querySelector('.js-color-variant');
      if(b) b.classList.add('sg-cor-on');
    }
  }
  marcar();
  [600,1500,3000,6000].forEach(function(t){ setTimeout(marcar,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; marcar(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// COR INICIAL SELECIONADA (18/12/2026)
(function(){
  function chave(u){
    return String(u||'').replace(/^https?:/,'')
      .replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i,'')
      .replace(/\.(webp|jpe?g|png)(\?.*)?$/i,'');
  }
  function primeira(s){ return String(s||'').split(',')[0].trim().split(/\s+/)[0]; }
  function atual(card){
    var c=[],f=card.querySelector('img.item-image-featured');
    if(f) c.push(f.getAttribute('src'),f.getAttribute('data-src'),primeira(f.getAttribute('srcset')),primeira(f.getAttribute('data-srcset')));
    var s=card.querySelector('.sg-swipe img');
    if(s) c.push(s.getAttribute('src'));
    for(var i=0;i<c.length;i++){ if(c[i]&&c[i].indexOf('data:')!==0) return c[i]; }
    return '';
  }
  function variantes(card){
    var el=card.querySelector('[data-variants]');
    try{ return JSON.parse(el.getAttribute('data-variants'))||[]; }catch(e){ return []; }
  }
  function marcar(){
    var cards=document.querySelectorAll('.js-item-product');
    for(var i=0;i<cards.length;i++){
      var card=cards[i];
      if(card.__sgIni||card.__sgTok) continue;
      var bs=card.querySelectorAll('.item-colors .js-color-variant');
      if(!bs.length) continue;
      var k=chave(atual(card));
      if(!k) continue;
      var vars=variantes(card),alvo=null;
      for(var j=0;j<vars.length&&!alvo;j++){
        if(!vars[j].image_url||chave(vars[j].image_url)!==k) continue;
        for(var m=0;m<bs.length;m++){
          var vid=bs[m].getAttribute('data-variation-id')||'0';
          if(String(vars[j]['option'+vid])===bs[m].getAttribute('data-option')){ alvo=bs[m]; break; }
        }
      }
      if(!alvo) continue;
      for(var n=0;n<bs.length;n++) bs[n].classList.remove('sg-cor-on');
      alvo.classList.add('sg-cor-on');
      card.__sgIni=1;
    }
  }
  marcar();
  [300,900,1800,3500,6000].forEach(function(t){ setTimeout(marcar,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; marcar(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// CORES NA GRADE v2 - alvos de clique por cima das barrinhas (18/12/2026)
(function(){
  var st=document.createElement('style');
  st.textContent='.sg-hits{position:absolute;top:0;left:0;width:0;height:0;z-index:9}'
    +'.sg-hit{position:absolute;cursor:pointer;background:transparent;-webkit-tap-highlight-color:transparent}';
  document.head.appendChild(st);

  var cacheGal={};
  function abs(u){ if(!u) return ''; return u.indexOf('//')===0?'https:'+u:u; }
  function chave(u){
    return String(u||'').replace(/^https?:/,'')
      .replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i,'')
      .replace(/\.(webp|jpe?g|png)(\?.*)?$/i,'');
  }
  function tam(u,w){ return u.replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i,'-'+w+'-0.webp'); }
  function variantes(card){
    var el=card.querySelector('[data-variants]');
    try{ return JSON.parse(el.getAttribute('data-variants'))||[]; }catch(e){ return []; }
  }
  function urlProduto(card){
    var a=card.querySelector('a.item-link,a.js-product-item-image-link-private,a[href*="/produtos/"]');
    if(!a) return '';
    try{
      var u=new URL(a.getAttribute('href'),location.href);
      if(u.hostname!==location.hostname) u=new URL(u.pathname,location.origin);
      return u.origin+u.pathname;
    }catch(e){ return ''; }
  }
  function galeria(url){
    if(!url) return Promise.resolve([]);
    if(!cacheGal[url]){
      cacheGal[url]=fetch(url,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
        var d=new DOMParser().parseFromString(t,'text/html');
        var as=d.querySelectorAll('a[href]'),out=[],vistos={};
        for(var i=0;i<as.length;i++){
          var h=as[i].getAttribute('href')||'';
          if(!/\/products\/[^?#]+\.(webp|jpe?g|png)(\?.*)?$/i.test(h)) continue;
          var k=chave(h);
          if(vistos[k]) continue;
          vistos[k]=1;
          out.push(abs(h));
        }
        return out;
      }).catch(function(){ return []; });
    }
    return cacheGal[url];
  }
  function segunda(vars,v,gal){
    var n=gal.length;
    if(!n) return '';
    var minha=chave(v.image_url),outras={};
    vars.forEach(function(x){ if(x!==v&&x.image_url) outras[chave(x.image_url)]=1; });
    var i0=-1;
    for(var i=0;i<n;i++){ if(chave(gal[i])===minha){ i0=i; break; } }
    for(var s=1;s<=n;s++){
      var g=gal[(i0+s)%n],k=chave(g);
      if(k!==minha&&!outras[k]) return g;
    }
    return '';
  }
  function aplicar(card,main,sec){
    var f=card.querySelector('img.item-image-featured');
    if(f){
      f.removeAttribute('srcset');
      f.removeAttribute('data-srcset');
      f.removeAttribute('sizes');
      f.src=tam(main,640);
    }
    var h=card.querySelector('.sg-hover-img');
    if(h) h.style.backgroundImage='url("'+tam(sec||main,640)+'")';
    var sw=card.querySelector('.sg-swipe');
    if(sw){
      var im=sw.querySelectorAll('img');
      if(im[0]) im[0].src=tam(main,480);
      if(im[1]){ im[1].removeAttribute('loading'); im[1].src=tam(sec||main,480); }
      sw.scrollLeft=0;
    }
  }
  function trocar(b){
    var card=b.closest('.js-item-product');
    if(!card) return;
    var vid=b.getAttribute('data-variation-id')||'0';
    var opt=b.getAttribute('data-option');
    var todos=card.querySelectorAll('.item-colors .js-color-variant');
    for(var i=0;i<todos.length;i++) todos[i].classList.remove('sg-cor-on');
    b.classList.add('sg-cor-on');
    var vars=variantes(card),v=null;
    for(var j=0;j<vars.length;j++){
      if(String(vars[j]['option'+vid])===opt&&vars[j].image_url){ v=vars[j]; break; }
    }
    card.__sgTok=(card.__sgTok||0)+1;
    var tok=card.__sgTok;
    if(!v) return;
    var main=abs(v.image_url);
    aplicar(card,main,'');
    galeria(urlProduto(card)).then(function(gal){
      if(card.__sgTok!==tok) return;
      aplicar(card,main,segunda(vars,v,gal));
    });
  }

  function hits(){
    var cards=document.querySelectorAll('.js-item-product');
    for(var i=0;i<cards.length;i++){
      var card=cards[i];
      var bs=card.querySelectorAll('.item-colors .js-color-variant');
      var box=null;
      for(var c=0;c<card.children.length;c++){
        if(card.children[c].classList.contains('sg-hits')){ box=card.children[c]; break; }
      }
      if(!bs.length){ if(box) box.parentNode.removeChild(box); continue; }
      if(!box){ box=document.createElement('div'); box.className='sg-hits'; card.appendChild(box); }
      while(box.children.length<bs.length){
        var sp=document.createElement('span'); sp.className='sg-hit'; box.appendChild(sp);
      }
      while(box.children.length>bs.length) box.removeChild(box.lastChild);
      var cr=card.getBoundingClientRect();
      for(var k=0;k<bs.length;k++){
        var r=bs[k].getBoundingClientRect(),h=box.children[k];
        h.__b=bs[k];
        if(!r.width||!r.height){ h.style.display='none'; continue; }
        h.style.display='block';
        h.style.left=Math.round(r.left-cr.left)+'px';
        h.style.top=Math.round(r.top-cr.top)+'px';
        h.style.width=Math.round(r.width)+'px';
        h.style.height=Math.round(r.height)+'px';
      }
    }
  }

  function aoClicar(e){
    var h=e.target&&e.target.closest?e.target.closest('.sg-hit'):null;
    if(!h||!h.__b) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    trocar(h.__b);
  }
  window.addEventListener('click',aoClicar,true);

  function aquecer(e){
    var h=e.target&&e.target.closest?e.target.closest('.sg-hit'):null;
    if(!h||!h.__b) return;
    var card=h.__b.closest('.js-item-product');
    if(card&&!card.__sgAq){ card.__sgAq=1; galeria(urlProduto(card)); }
  }
  window.addEventListener('mouseover',aquecer,true);
  window.addEventListener('touchstart',aquecer,{capture:true,passive:true});

  hits();
  [300,900,1800,3500,6000,10000].forEach(function(t){ setTimeout(hits,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; hits(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
  var rs=null;
  window.addEventListener('resize',function(){ clearTimeout(rs); rs=setTimeout(hits,250); });
  window.addEventListener('load',hits);
  try{ document.fonts.ready.then(hits); }catch(e){}
})();
// POPUP, NEWSLETTER E BANNERS (19/12/2026)
(function(){
  var BASE='https://cdn.jsdelivr.net/gh/jaredempresa1/dubai-loja@e851cc28cc1518cf6e25b901306374b71557c8c6/';
  var HOME=location.pathname.replace(/\/+$/,'')==='';

  function fonte(id,href){
    if(document.getElementById(id)) return;
    var l=document.createElement('link');
    l.id=id;l.rel='stylesheet';l.href=href;
    document.head.appendChild(l);
  }
  fonte('sg-f-eb','https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;1,400&display=swap');
  fonte('sg-f-osw','https://fonts.googleapis.com/css2?family=Oswald:wght@500&display=swap');

  var NL='html body .sg-nl.sg-nl.sg-nl';
  var css=[
    /* popup */
    'html body #sg-rp .rp-logo{font-size:42px!important;letter-spacing:.2em!important;margin:0 0 20px!important}',
    'html body #sg-rp .rp-fine a{color:#2d190a!important;text-decoration:underline!important}',
    'html body #sg-rp .rp-mono{display:block;width:110px;height:auto;margin:16px auto 0}',
    '@media (max-width:767px){html body #sg-rp .rp-logo{font-size:32px!important;margin-bottom:14px!important}html body #sg-rp .rp-mono{width:84px;margin-top:12px}}',
    /* newsletter com imagem de fundo */
    NL+'{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;min-height:80vh!important;min-height:80svh!important;margin:0!important;padding:56px 20px!important;box-sizing:border-box!important;background-color:#2d190a!important;background-image:url('+BASE+'newsletter-desktop.jpg)!important;background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important}',
    'html body .sg-nl.sg-nl::before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.38);pointer-events:none}',
    'html body .sg-nl.sg-nl>*{position:relative;z-index:1;width:100%}',
    NL+' h1,'+NL+' h2,'+NL+' h3,'+NL+' h4,'+NL+' .h2,'+NL+' .h3{font-family:"EB Garamond",Georgia,serif!important;font-weight:400!important;font-size:clamp(34px,4.2vw,58px)!important;line-height:1.1!important;letter-spacing:0!important;text-transform:none!important;text-align:center!important;color:#fff!important;margin:0 0 16px!important}',
    NL+' p,'+NL+' label{font-family:Jost,Arial,sans-serif!important;font-size:15px!important;line-height:1.5!important;font-weight:400!important;letter-spacing:0!important;text-transform:none!important;text-align:center!important;color:#fff!important;max-width:680px;margin:0 auto 10px!important}',
    NL+' form{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;align-items:stretch!important;gap:12px!important;max-width:660px!important;margin:22px auto 0!important}',
    NL+' input{flex:1 1 280px!important;height:50px!important;box-sizing:border-box!important;padding:0 16px!important;background:transparent!important;background-color:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:0!important;font-family:Jost,Arial,sans-serif!important;font-size:15px!important}',
    NL+' input::placeholder{color:rgba(255,255,255,.85)!important;opacity:1}',
    NL+' [type=submit],'+NL+' button{height:50px!important;padding:0 36px!important;background:#fff!important;background-color:#fff!important;color:#2d190a!important;border:0!important;border-radius:0!important;font-family:Jost,Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;letter-spacing:.14em!important;text-transform:uppercase!important}',
    '@media (max-width:767px){'+NL+'{background-image:url('+BASE+'newsletter-mobile.jpg)!important;background-position:center 30%!important;padding:48px 18px!important}'+NL+' form{flex-direction:column!important}'+NL+' [type=submit],'+NL+' button{width:100%!important}}',
    /* titulo dos destaques */
    '.sg-tit-off{display:none!important}',
    /* banners */
    '.sg-bn-off{display:none!important}',
    '#sg-bn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;width:100%;margin:0;padding:0;background:#2d190a}',
    '#sg-bn .sg-bn-i{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;margin:0;padding:0;text-decoration:none}',
    '#sg-bn .sg-bn-i img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block}',
    '#sg-bn .sg-bn-i::after{content:"";position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(to top,rgba(0,0,0,.45),rgba(0,0,0,0));pointer-events:none}',
    'html body #sg-bn .sg-bn-i span{position:absolute;left:0;right:0;bottom:6%;z-index:2;text-align:center;color:#fff!important;font-family:Oswald,"Arial Narrow",Arial,sans-serif!important;font-weight:500!important;font-size:clamp(22px,2.2vw,38px)!important;line-height:1.1;letter-spacing:.01em!important;text-transform:uppercase!important;text-shadow:0 2px 12px rgba(0,0,0,.35)}',
    '@media (max-width:767px){#sg-bn{grid-template-columns:1fr}#sg-bn .sg-bn-i{aspect-ratio:2/1}#sg-bn .sg-bn-i img{object-position:center 30%}html body #sg-bn .sg-bn-i span{bottom:10%;font-size:24px!important}}'
  ].join('');
  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);

  /* popup: texto da newsletter + monograma */
  function popup(){
    var f=document.querySelector('#sg-rp .rp-fine');
    if(!f||f.__sgP) return;
    f.__sgP=1;
    f.innerHTML='Ao se inscrever em nossa newsletter, você concorda em receber as últimas coleções, eventos, promoções e campanhas da Dubai. Para mais informações, consulte nossa <a href="/politica-de-privacidade/" target="_blank" rel="noopener">Política de Privacidade</a>.';
    var im=document.createElement('img');
    im.className='rp-mono';im.alt='Dubai';im.src=BASE+'monograma.png';
    f.parentNode.appendChild(im);
  }

  /* newsletter: marca a secao */
  function nl(){
    var ins=document.querySelectorAll('input[type="email"]');
    for(var i=0;i<ins.length;i++){
      var inp=ins[i];
      if(inp.closest('#sg-rp,#sg-pop,header,#lv-d,.sg-janela,.modal')) continue;
      var el=inp,top=null;
      while(el&&el!==document.body){
        if(/newsletter/i.test(String(el.className))) top=el;
        el=el.parentElement;
      }
      if(top){ var w=top; while(w.parentElement&&w.parentElement!==document.body&&!/^(MAIN|BODY|HTML)$/.test(w.parentElement.tagName)&&w.getBoundingClientRect().width<document.documentElement.clientWidth-20&&!w.parentElement.querySelector('.js-item-product,footer')){ w=w.parentElement; } w.classList.add('sg-nl'); return; }
    }
  }

  /* some o titulo "Oculos em destaque" na pagina inicial */
  function titulo(){
    if(!HOME) return;
    var els=document.querySelectorAll('h1,h2,h3,h4,h5,.h1,.h2,.h3,.h4,.h5,[class*="titulo"],[class*="title"]');
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e.childElementCount===0&&/^\s*[óo]culos em destaque\s*$/i.test(e.textContent)&&!e.closest('header,nav,footer,#lv-d,#lv-h,.sg-janela')){
        e.classList.add('sg-tit-off');
      }
    }
  }

  /* banners: so entram quando as 3 imagens existirem no GitHub */
  var bn=0;
  function montar(sec){
    if(document.getElementById('sg-bn')) return;
    var d=document.createElement('div');
    d.id='sg-bn';
    var it=[
      ['Para ela','/oculos-de-sol-feminino-1hlzw/','cat-ela-desktop.jpg'],
      ['Para ele','/oculos-de-sol-masculino-1b8be/','cat-ele-desktop.jpg'],
      ['Sport Vision','/sport-vision-h3hqp/','cat-sport-desktop.jpg']
    ];
    d.innerHTML=it.map(function(x){
      return '<a class="sg-bn-i" href="'+x[1]+'"><picture><source media="(max-width:767px)" srcset="'+BASE+x[2].replace('desktop','mobile')+'"><img src="'+BASE+x[2]+'" alt="'+x[0]+'" loading="lazy"></picture><span>'+x[0]+'</span></a>';
    }).join('');
    sec.parentNode.insertBefore(d,sec);
    sec.classList.add('sg-bn-off');
    bn=2;
  }
  function banners(){
    if(!HOME||bn) return;
    var as=document.querySelectorAll('a[href*="oculos-de-sol-infantil"]'),velho=null;
    for(var i=0;i<as.length;i++){
      if(!as[i].closest('header,nav,footer,#lv-d,#lv-h,.sg-janela,.nav-desktop,.js-mobile-nav')&&as[i].closest('section')){ velho=as[i]; break; }
    }
    if(!velho) return;
    var sec=velho.closest('section')||velho.parentElement.parentElement;
    bn=1;
    var nomes=['cat-ela-desktop.jpg','cat-ele-desktop.jpg','cat-sport-desktop.jpg'],ok=0,falhou=false;
    nomes.forEach(function(n){
      var im=new Image();
      im.onload=function(){ ok++; if(ok===3&&!falhou) montar(sec); };
      im.onerror=function(){ falhou=true; };
      im.src=BASE+n;
    });
  }

  function tudo(){ popup(); nl(); titulo(); banners(); }
  tudo();
  [400,1200,2500,5000,8000].forEach(function(t){ setTimeout(tudo,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; tudo(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// POPUP, NEWSLETTER E BANNERS (19/12/2026)
(function(){
  var BASE='https://cdn.jsdelivr.net/gh/jaredempresa1/dubai-loja@e851cc28cc1518cf6e25b901306374b71557c8c6/';
  var HOME=location.pathname.replace(/\/+$/,'')==='';

  function fonte(id,href){
    if(document.getElementById(id)) return;
    var l=document.createElement('link');
    l.id=id;l.rel='stylesheet';l.href=href;
    document.head.appendChild(l);
  }
  fonte('sg-f-eb','https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;1,400&display=swap');
  fonte('sg-f-osw','https://fonts.googleapis.com/css2?family=Oswald:wght@500&display=swap');

  var NL='html body .sg-nl.sg-nl.sg-nl';
  var css=[
    /* popup */
    'html body #sg-rp .rp-logo{font-size:42px!important;letter-spacing:.2em!important;margin:0 0 20px!important}',
    'html body #sg-rp .rp-fine a{color:#2d190a!important;text-decoration:underline!important}',
    'html body #sg-rp .rp-mono{display:block;width:110px;height:auto;margin:16px auto 0}',
    '@media (max-width:767px){html body #sg-rp .rp-logo{font-size:32px!important;margin-bottom:14px!important}html body #sg-rp .rp-mono{width:84px;margin-top:12px}}',
    /* newsletter com imagem de fundo */
    NL+'{position:relative!important;display:flex!important;align-items:center!important;justify-content:center!important;min-height:80vh!important;min-height:80svh!important;margin:0!important;padding:56px 20px!important;box-sizing:border-box!important;background-color:#2d190a!important;background-image:url('+BASE+'newsletter-desktop.jpg)!important;background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important}',
    'html body .sg-nl.sg-nl::before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.38);pointer-events:none}',
    'html body .sg-nl.sg-nl>*{position:relative;z-index:1;width:100%}',
    NL+' h1,'+NL+' h2,'+NL+' h3,'+NL+' h4,'+NL+' .h2,'+NL+' .h3{font-family:"EB Garamond",Georgia,serif!important;font-weight:400!important;font-size:clamp(34px,4.2vw,58px)!important;line-height:1.1!important;letter-spacing:0!important;text-transform:none!important;text-align:center!important;color:#fff!important;margin:0 0 16px!important}',
    NL+' p,'+NL+' label{font-family:Jost,Arial,sans-serif!important;font-size:15px!important;line-height:1.5!important;font-weight:400!important;letter-spacing:0!important;text-transform:none!important;text-align:center!important;color:#fff!important;max-width:680px;margin:0 auto 10px!important}',
    NL+' form{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;align-items:stretch!important;gap:12px!important;max-width:660px!important;margin:22px auto 0!important}',
    NL+' input{flex:1 1 280px!important;height:50px!important;box-sizing:border-box!important;padding:0 16px!important;background:transparent!important;background-color:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:0!important;font-family:Jost,Arial,sans-serif!important;font-size:15px!important}',
    NL+' input::placeholder{color:rgba(255,255,255,.85)!important;opacity:1}',
    NL+' [type=submit],'+NL+' button{height:50px!important;padding:0 36px!important;background:#fff!important;background-color:#fff!important;color:#2d190a!important;border:0!important;border-radius:0!important;font-family:Jost,Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;letter-spacing:.14em!important;text-transform:uppercase!important}',
    '@media (max-width:767px){'+NL+'{background-image:url('+BASE+'newsletter-mobile.jpg)!important;background-position:center 30%!important;padding:48px 18px!important}'+NL+' form{flex-direction:column!important}'+NL+' [type=submit],'+NL+' button{width:100%!important}}',
    /* titulo dos destaques */
    '.sg-tit-off{display:none!important}',
    /* banners */
    '.sg-bn-off{display:none!important}',
    '#sg-bn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;width:100%;margin:0;padding:0;background:#2d190a}',
    '#sg-bn .sg-bn-i{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;margin:0;padding:0;text-decoration:none}',
    '#sg-bn .sg-bn-i img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block}',
    '#sg-bn .sg-bn-i::after{content:"";position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(to top,rgba(0,0,0,.45),rgba(0,0,0,0));pointer-events:none}',
    'html body #sg-bn .sg-bn-i span{position:absolute;left:0;right:0;bottom:6%;z-index:2;text-align:center;color:#fff!important;font-family:Oswald,"Arial Narrow",Arial,sans-serif!important;font-weight:500!important;font-size:clamp(22px,2.2vw,38px)!important;line-height:1.1;letter-spacing:.01em!important;text-transform:uppercase!important;text-shadow:0 2px 12px rgba(0,0,0,.35)}',
    '@media (max-width:767px){#sg-bn{grid-template-columns:1fr}#sg-bn .sg-bn-i{aspect-ratio:2/1}#sg-bn .sg-bn-i img{object-position:center 30%}html body #sg-bn .sg-bn-i span{bottom:10%;font-size:24px!important}}'
  ].join('');
  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);

  /* popup: texto da newsletter + monograma */
  function popup(){
    var f=document.querySelector('#sg-rp .rp-fine');
    if(!f||f.__sgP) return;
    f.__sgP=1;
    f.innerHTML='Ao se inscrever em nossa newsletter, você concorda em receber as últimas coleções, eventos, promoções e campanhas da Dubai. Para mais informações, consulte nossa <a href="/politica-de-privacidade/" target="_blank" rel="noopener">Política de Privacidade</a>.';
    var im=document.createElement('img');
    im.className='rp-mono';im.alt='Dubai';im.src=BASE+'monograma.png';
    f.parentNode.appendChild(im);
  }

  /* newsletter: marca a secao */
  function nl(){
    var ins=document.querySelectorAll('input[type="email"]');
    for(var i=0;i<ins.length;i++){
      var inp=ins[i];
      if(inp.closest('#sg-rp,#sg-pop,header,#lv-d,.sg-janela,.modal')) continue;
      var el=inp,top=null;
      while(el&&el!==document.body){
        if(/newsletter/i.test(String(el.className))) top=el;
        el=el.parentElement;
      }
      if(top){ var w=top; while(w.parentElement&&w.parentElement!==document.body&&!/^(MAIN|BODY|HTML)$/.test(w.parentElement.tagName)&&w.getBoundingClientRect().width<document.documentElement.clientWidth-20&&!w.parentElement.querySelector('.js-item-product,footer')){ w=w.parentElement; } w.classList.add('sg-nl'); return; }
    }
  }

  /* some o titulo "Oculos em destaque" na pagina inicial */
  function titulo(){
    if(!HOME) return;
    var els=document.querySelectorAll('h1,h2,h3,h4,h5,.h1,.h2,.h3,.h4,.h5,[class*="titulo"],[class*="title"]');
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e.childElementCount===0&&/^\s*[óo]culos em destaque\s*$/i.test(e.textContent)&&!e.closest('header,nav,footer,#lv-d,#lv-h,.sg-janela')){
        e.classList.add('sg-tit-off');
      }
    }
  }

  /* banners: so entram quando as 3 imagens existirem no GitHub */
  var bn=0;
  function montar(sec){
    if(document.getElementById('sg-bn')) return;
    var d=document.createElement('div');
    d.id='sg-bn';
    var it=[
      ['Para ela','/oculos-de-sol-feminino-1hlzw/','cat-ela-desktop.jpg'],
      ['Para ele','/oculos-de-sol-masculino-1b8be/','cat-ele-desktop.jpg'],
      ['Sport Vision','/sport-vision-h3hqp/','cat-sport-desktop.jpg']
    ];
    d.innerHTML=it.map(function(x){
      return '<a class="sg-bn-i" href="'+x[1]+'"><picture><source media="(max-width:767px)" srcset="'+BASE+x[2].replace('desktop','mobile')+'"><img src="'+BASE+x[2]+'" alt="'+x[0]+'" loading="lazy"></picture><span>'+x[0]+'</span></a>';
    }).join('');
    sec.parentNode.insertBefore(d,sec);
    sec.classList.add('sg-bn-off');
    bn=2;
  }
  function banners(){
    if(!HOME||bn) return;
    var as=document.querySelectorAll('a[href*="oculos-de-sol-infantil"]'),velho=null;
    for(var i=0;i<as.length;i++){
      if(!as[i].closest('header,nav,footer,#lv-d,#lv-h,.sg-janela,.nav-desktop,.js-mobile-nav')&&as[i].closest('section')){ velho=as[i]; break; }
    }
    if(!velho) return;
    var sec=velho.closest('section')||velho.parentElement.parentElement;
    bn=1;
    var nomes=['cat-ela-desktop.jpg','cat-ele-desktop.jpg','cat-sport-desktop.jpg'],ok=0,falhou=false;
    nomes.forEach(function(n){
      var im=new Image();
      im.onload=function(){ ok++; if(ok===3&&!falhou) montar(sec); };
      im.onerror=function(){ falhou=true; };
      im.src=BASE+n;
    });
  }

  function tudo(){ popup(); nl(); titulo(); banners(); }
  tudo();
  [400,1200,2500,5000,8000].forEach(function(t){ setTimeout(tudo,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; tudo(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// NEWSLETTER v2 + GRADE DOS DESTAQUES (19/12/2026)
(function(){
  var HOME=location.pathname.replace(/\/+$/,'')==='';
  var N='html body .sg-nl.sg-nl.sg-nl.sg-nl';
  var css=[
    N+'{width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important}',
    N+' .sg-nl-grp{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch!important;justify-content:center!important;gap:12px!important;width:100%!important;max-width:640px!important;margin:24px auto 0!important;padding:0!important}',
    N+' .sg-nl-grp input{flex:1 1 auto!important;min-width:0!important;width:auto!important;height:50px!important}',
    N+' .sg-nl-grp [type=submit],'+N+' .sg-nl-grp button{flex:0 0 auto!important;width:auto!important;height:50px!important;padding:0 36px!important;text-decoration:none!important}',
    N+' .sg-nl-k{font-family:"EB Garamond",Georgia,serif!important;font-size:20px!important;line-height:1.2!important;color:#fff!important;text-align:center!important;margin:0 0 6px!important}',
    N+' .sg-nl-k i{font-style:italic!important}',
    N+' .alert{background:transparent!important;border:0!important;color:#fff!important;font-size:13px!important;text-align:center!important;box-shadow:none!important}',
    '@media (max-width:767px){'+N+' .sg-nl-grp{gap:8px!important;max-width:100%!important}'+N+' .sg-nl-grp [type=submit],'+N+' .sg-nl-grp button{padding:0 18px!important;font-size:12px!important}}',
    'html body .sg-feat-off{display:none!important}',
    'html body #sg-feat{width:100%;margin:0;padding:0}',
    'html body #sg-feat>.sg-col{margin:0!important}'
  ].join('');
  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);

  /* newsletter: textos traduzidos e campo + botao lado a lado */
  function nl2(){
    var sec=document.querySelector('.sg-nl');
    if(!sec||sec.__sgT) return;
    var titulo=null,fs=sec.querySelectorAll('*');
    for(var i=0;i<fs.length;i++){
      if(fs[i].childElementCount===0&&!/^(BUTTON|LABEL|INPUT|OPTION)$/.test(fs[i].tagName)&&/^\s*newsletter\s*$/i.test(fs[i].textContent)){ titulo=fs[i]; break; }
    }
    var inp=sec.querySelector('input[type="email"]'),btn=sec.querySelector('[type="submit"],button');
    if(!titulo||!inp||!btn) return;
    sec.__sgT=1;
    var k=document.createElement('div');
    k.className='sg-nl-k';
    k.innerHTML='Fique <i>atualizado</i>...';
    titulo.parentNode.insertBefore(k,titulo);
    var ps=sec.querySelectorAll('p,div,span,small');
    for(var j=0;j<ps.length;j++){
      if(ps[j].childElementCount===0&&/cadastre-se e receba nossas ofertas/i.test(ps[j].textContent)){
        ps[j].textContent='Seja o primeiro a saber sobre novas coleções, colaborações, vantagens para membros, promoções exclusivas e outros conteúdos incríveis.';
      }
    }
    if(btn.tagName==='INPUT'){ if(/enviar/i.test(btn.value)) btn.value='Cadastrar'; }
    else if(btn.childElementCount===0&&/enviar/i.test(btn.textContent)) btn.textContent='Cadastrar';
    var g=inp.parentElement;
    while(g&&g!==sec&&!g.contains(btn)) g=g.parentElement;
    if(g&&g!==sec&&!g.contains(titulo)) g.classList.add('sg-nl-grp');
  }

  /* destaques: grade igual a de /produtos/ */
  var fg=0;
  function destaque(){
    if(!HOME||fg) return;
    var t=document.querySelector('.destaque-sg-titulo');
    if(!t){
      var hs=document.querySelectorAll('h1,h2,h3,h4,h5,.h1,.h2,.h3,[class*="titulo"],[class*="title"]');
      for(var i=0;i<hs.length;i++){
        if(hs[i].childElementCount===0&&/^\s*[óo]culos em destaque\s*$/i.test(hs[i].textContent)&&!hs[i].closest('header,nav,footer,#lv-d,#lv-h')){ t=hs[i]; break; }
      }
    }
    if(!t) return;
    var s=t;
    while(s&&s!==document.body&&s.querySelectorAll('.js-item-product').length<2) s=s.parentElement;
    if(!s||s===document.body||s.querySelector('footer')) return;
    var cs=s.querySelectorAll('.js-item-product'),vis={},arr=[];
    for(var c=0;c<cs.length;c++){
      var cd=cs[c];
      if(cd.closest('.sg-car,.swiper-slide-duplicate,#sg-feat')) continue;
      var id=cd.getAttribute('data-product-id')||((cd.querySelector('a')||{}).href);
      if(!id||vis[id]) continue;
      vis[id]=1;
      arr.push(cd);
    }
    if(arr.length<2) return;
    var g=document.createElement('div');
    g.id='sg-feat';
    g.className='sg-row sg-feat';
    arr.forEach(function(cd){
      var k=cd.cloneNode(true);
      [].forEach.call(k.querySelectorAll('.sg-hits,.sg-bar2'),function(x){ x.parentNode.removeChild(x); });
      k.classList.add('sg-col');
      ['swiper-slide','swiper-slide-active','swiper-slide-next','swiper-slide-prev'].forEach(function(n){ k.classList.remove(n); });
      k.style.removeProperty('width');
      k.style.removeProperty('margin-right');
      [].forEach.call(k.querySelectorAll('img'),function(im){
        if(im.dataset.srcset) im.srcset=im.dataset.srcset;
        if(im.dataset.src) im.src=im.dataset.src;
      });
      g.appendChild(k);
    });
    s.parentNode.insertBefore(g,s);
    s.classList.add('sg-feat-off');
    fg=1;
  }

  function tudo(){ nl2(); destaque(); }
  tudo();
  [400,1200,2500,5000,8000,12000].forEach(function(t){ setTimeout(tudo,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; tudo(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// CORRECOES: NEWSLETTER, DESTAQUES, MARCAS E GALERIA (19/12/2026)
(function(){
  var HOME=location.pathname.replace(/\/+$/,'')==='';
  var NN='html body .sg-nl.sg-nl.sg-nl.sg-nl .sg-nl-new';
  var css=[
    /* newsletter montada por nos */
    'html body .sg-nl.sg-nl.sg-nl.sg-nl>*:not(.sg-nl-new){display:none!important}',
    NN+'{display:block!important;width:100%!important;max-width:640px!important;margin:0 auto!important;padding:0 8px!important;box-sizing:border-box!important;text-align:center!important}',
    NN+' .sg-nl-k{font-family:"EB Garamond",Georgia,serif!important;font-size:20px!important;line-height:1.2!important;color:#fff!important;text-align:center!important;text-transform:none!important;margin:0 0 6px!important}',
    NN+' .sg-nl-k i{font-style:italic!important}',
    NN+' .sg-nl-t{font-family:"EB Garamond",Georgia,serif!important;font-size:clamp(40px,5vw,64px)!important;line-height:1.05!important;color:#fff!important;text-align:center!important;text-transform:none!important;margin:0 0 18px!important}',
    NN+' .sg-nl-p{font-family:Jost,Arial,sans-serif!important;font-size:15px!important;line-height:1.55!important;color:#fff!important;text-align:center!important;text-transform:none!important;max-width:640px!important;margin:0 auto 24px!important}',
    NN+' .sg-nl-f{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch!important;justify-content:center!important;gap:12px!important;width:100%!important;max-width:640px!important;margin:0 auto!important}',
    NN+' .sg-nl-f input{flex:1 1 auto!important;min-width:0!important;width:auto!important;height:50px!important;box-sizing:border-box!important;padding:0 16px!important;margin:0!important;background:transparent!important;background-color:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:0!important;font-family:Jost,Arial,sans-serif!important;font-size:15px!important;font-weight:400!important;outline:0!important}',
    NN+' .sg-nl-f input::placeholder{color:rgba(255,255,255,.85)!important;opacity:1!important}',
    NN+' .sg-nl-f button{flex:0 0 auto!important;width:auto!important;height:50px!important;padding:0 36px!important;margin:0!important;background:#fff!important;background-color:#fff!important;color:#2d190a!important;border:0!important;border-radius:0!important;font-family:Jost,Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;letter-spacing:.14em!important;text-transform:uppercase!important;text-decoration:none!important;cursor:pointer!important}',
    NN+' .sg-nl-m{min-height:20px!important;margin-top:12px!important;font-family:Jost,Arial,sans-serif!important;font-size:14px!important;color:#fff!important;text-align:center!important;text-transform:none!important}',
    '@media (max-width:767px){'+NN+' .sg-nl-f{gap:8px!important}'+NN+' .sg-nl-f button{padding:0 18px!important;font-size:12px!important}}',
    /* destaques: fileira com 4 (desktop) e 2 (celular) + setas */
    'html body #sg-feat-w{position:relative;width:100%;margin:0;padding:0}',
    'html body #sg-feat.sg-row.sg-row.sg-row{display:flex!important;flex-wrap:nowrap!important;grid-template-columns:none!important;gap:1px!important;overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;width:100%!important;margin:0!important;padding:0!important}',
    'html body #sg-feat::-webkit-scrollbar{display:none}',
    'html body #sg-feat.sg-row>.sg-col.sg-col{flex:0 0 calc((100% - 3px)/4)!important;width:calc((100% - 3px)/4)!important;min-width:0!important;max-width:none!important;margin:0!important;scroll-snap-align:start}',
    'html body #sg-feat .sg-swipe,html body #sg-feat .sg-swipe-bar,html body #sg-feat .sg-bar2,html body #sg-feat .sg-grid-dots{display:none!important}',
    'html body #sg-feat .sg-orig{visibility:visible!important}',
    '@media (max-width:767px){html body #sg-feat.sg-row>.sg-col.sg-col{flex:0 0 calc((100% - 1px)/2)!important;width:calc((100% - 1px)/2)!important}}',
    '.sg-arr{position:absolute;z-index:8;width:30px;height:30px;padding:0;margin:0;border:0;border-radius:0;background:rgba(140,140,140,.78);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '.sg-arr-n{right:10px}.sg-arr-p{left:10px}',
    /* marcas paradas */
    'html body .sg-mc-off{display:none!important}',
    'html body #sg-mc-w{width:100%;box-sizing:border-box;margin:0;padding:28px 3.7vw 24px;background:#ece9e4}',
    'html body #sg-mc{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px;max-width:1600px;margin:0 auto}',
    'html body #sg-mc a.sg-mc-i{display:flex;align-items:center;justify-content:center;height:84px;box-sizing:border-box;padding:10px 18px;border:1px solid rgba(0,0,0,.14);border-radius:12px;overflow:hidden;background:transparent;text-decoration:none}',
    'html body #sg-mc a.sg-mc-i img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;filter:grayscale(1);opacity:.88}',
    '@media (max-width:767px){html body #sg-mc-w{padding:22px 16px 18px}html body #sg-mc{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}html body #sg-mc a.sg-mc-i{height:64px;padding:8px 12px}}',
    /* galeria por cor */
    'html body .sg-gal-hide.sg-gal-hide.sg-gal-hide{display:none!important}'
  ].join('');
  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);

  /* ---------- newsletter ---------- */
  function nl3(){
    var sec=document.querySelector('.sg-nl');
    if(!sec||sec.__sgN) return;
    var inp=sec.querySelector('input[type="email"]');
    if(!inp) return;
    sec.__sgN=1;
    var bx=document.createElement('div');
    bx.className='sg-nl-new';
    bx.innerHTML='<div class="sg-nl-k">Fique <i>atualizado</i>...</div>'
      +'<div class="sg-nl-t">Newsletter</div>'
      +'<p class="sg-nl-p">Seja o primeiro a saber sobre novas coleções, colaborações, vantagens para membros, promoções exclusivas e outros conteúdos incríveis.</p>'
      +'<div class="sg-nl-f"><input type="email" placeholder="E-mail" autocomplete="email" aria-label="E-mail"><button type="button">Cadastrar</button></div>'
      +'<div class="sg-nl-m" aria-live="polite"></div>';
    sec.appendChild(bx);
    var campo=bx.querySelector('input'),btn=bx.querySelector('button'),msg=bx.querySelector('.sg-nl-m');
    function enviar(){
      var v=campo.value.trim();
      if(!/^\S+@\S+\.\S+$/.test(v)){ msg.textContent='Digite um e-mail válido.'; return; }
      var f=inp.closest('form'),b=f&&f.querySelector('[type="submit"],button');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(inp,v);
      inp.dispatchEvent(new Event('input',{bubbles:true}));
      inp.dispatchEvent(new Event('change',{bubbles:true}));
      if(b) b.click(); else if(f){ if(f.requestSubmit) f.requestSubmit(); else f.submit(); }
      msg.textContent='Obrigado! Seu e-mail foi cadastrado.';
      campo.value='';
    }
    btn.onclick=enviar;
    campo.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); enviar(); } };
  }

  /* ---------- best sellers: titulo e setas ---------- */
  function dest(){
    var g=document.getElementById('sg-feat');
    if(!g||g.__sgA) return;
    g.__sgA=1;
    var w=document.createElement('div');
    w.id='sg-feat-w';
    g.parentNode.insertBefore(w,g);
    var t=document.createElement('div');
    t.className='sg-best';t.textContent='Best sellers';
    w.appendChild(t);w.appendChild(g);
    var st=document.createElement('style');
    var card='html body #sg-feat.sg-row.sg-row>.sg-col.sg-col.sg-col';
    st.textContent='html body #sg-feat-w .sg-best{font-family:Jost,Arial,sans-serif!important;font-size:28px!important;font-weight:800!important;text-transform:uppercase!important;text-align:center!important;color:#1a1a1a!important;padding:28px 0 14px!important}'
      +card+'{flex:0 0 calc((100% - 4px)/4.2)!important;width:calc((100% - 4px)/4.2)!important}'
      +'html body #sg-feat-w button.sg-bs{display:flex!important;position:absolute!important;z-index:20!important;width:30px!important;height:30px!important;min-width:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:rgba(140,140,140,.85)!important;color:#fff!important;align-items:center!important;justify-content:center!important;cursor:pointer!important}'
      +'html body #sg-feat-w button.sg-bs svg{display:block!important;width:14px!important;height:14px!important}'
      +'@media (max-width:767px){html body #sg-feat-w .sg-best{font-size:18px!important;padding:20px 0 10px!important}'+card+'{flex:0 0 calc((100% - 2px)/2.15)!important;width:calc((100% - 2px)/2.15)!important}}';
    document.head.appendChild(st);
    function seta(lado,d,dir){
      var b=document.createElement('button');
      b.type='button';b.className='sg-bs';b.setAttribute('aria-label',dir>0?'Próximo':'Anterior');
      b.style[lado]='0';
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
      b.onclick=function(){
        var m=g.scrollWidth-g.clientWidth;
        if(dir>0&&g.scrollLeft>=m-6) g.scrollTo({left:0,behavior:'smooth'});
        else if(dir<0&&g.scrollLeft<=6) g.scrollTo({left:m,behavior:'smooth'});
        else g.scrollBy({left:dir*g.clientWidth*0.9,behavior:'smooth'});
      };
      w.appendChild(b);return b;
    }
    var p=seta('left','M15 4l-8 8 8 8',-1),n=seta('right','M9 4l8 8-8 8',1);
    function pos(){
      var q=g.querySelector('.js-item-image-padding');
      if(!q) return;
      var r=q.getBoundingClientRect(),c=w.getBoundingClientRect();
      if(!r.height) return;
      var y=Math.round(r.top-c.top+r.height*0.5-15)+'px'; /* meio do quadro, acima dos oculos */
      var W=document.documentElement.clientWidth;
      function fixa(b,k,v){b.style.setProperty(k,v,'important')}
      fixa(p,'right','auto');fixa(n,'left','auto');fixa(p,'left','0px');fixa(n,'right','0px');
      fixa(p,'left',(-p.getBoundingClientRect().left)+'px');
      fixa(n,'right',(n.getBoundingClientRect().right-W)+'px');
      p.style.top=y;n.style.top=y;
    }
    pos();
    [300,1000,2500,5000,9000].forEach(function(ms){setTimeout(pos,ms)});
    window.addEventListener('resize',pos);
    window.addEventListener('load',pos);
  }

  /* ---------- galeria da pagina do produto por cor ---------- */
  function chave(u){
    return String(u||'').replace(/^https?:/,'')
      .replace(/-\d+-\d+\.(webp|jpe?g|png)(\?.*)?$/i,'')
      .replace(/\.(webp|jpe?g|png)(\?.*)?$/i,'');
  }
  function galeria(){
    var cs=document.querySelectorAll('.js-product-container'),c=null;
    for(var i=0;i<cs.length;i++){ if(!cs[i].closest('.js-item-product')){ c=cs[i]; break; } }
    if(!c) return;
    var el=c.hasAttribute('data-variants')?c:c.querySelector('[data-variants]');
    if(!el) return;
    var vars=[];
    try{ vars=JSON.parse(el.getAttribute('data-variants'))||[]; }catch(e){ return; }
    var sel=c.querySelector('.js-insta-variant.selected[data-option]');
    if(!sel||!vars.length) return;
    var opt=sel.getAttribute('data-option'),key='option'+(sel.getAttribute('data-variation-id')||'0');
    var minhas={},outras={},tem=false;
    vars.forEach(function(x){ if(x.image_url&&String(x[key])===opt){ minhas[chave(x.image_url)]=1; tem=true; } });
    if(!tem) return;
    vars.forEach(function(x){ if(!x.image_url) return; var k=chave(x.image_url); if(String(x[key])!==opt&&!minhas[k]) outras[k]=1; });
    var as=document.querySelectorAll('a[href]'),sws=[];
    for(var j=0;j<as.length;j++){
      var a=as[j],h=a.getAttribute('href')||'';
      if(!/\/products\/[^?#]+\.(webp|jpe?g|png)(\?.*)?$/i.test(h)) continue;
      if(a.closest('.js-item-product,header,footer,nav,#lv-d')) continue;
      var slide=a.closest('.swiper-slide')||a.parentElement;
      slide.classList.toggle('sg-gal-hide',!!outras[chave(h)]);
      var s=slide.closest('.swiper,.swiper-container');
      if(s&&sws.indexOf(s)<0) sws.push(s);
    }
    var mudou=(c.__sgOpt!==opt);
    c.__sgOpt=opt;
    sws.forEach(function(s){
      try{ if(s.swiper){ s.swiper.update(); if(mudou) s.swiper.slideTo(0,0); } }catch(e){}
    });
  }
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('.js-insta-variant')) setTimeout(galeria,120);
  },true);
  document.addEventListener('change',function(e){
    if(e.target&&e.target.closest&&e.target.closest('.js-variation-option')) setTimeout(galeria,120);
  },true);

  function tudo(){ nl3(); dest(); galeria(); }
  tudo();
  [400,1200,2500,5000,8000,12000].forEach(function(t){ setTimeout(tudo,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; tudo(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// CARROSSEL SPORT VISION (21/12/2026)
(function(){
  if(location.pathname.replace(/\/+$/,'')!=='') return;
  var URL_CAT='/sport-vision-h3hqp/';
  var C='html body #sg-sv';
  var st=document.createElement('style');
  st.textContent=C+'{display:block;width:100%;box-sizing:border-box;background:#fff;padding:28px 0 24px;text-align:center;overflow:hidden;font-family:Jost,Arial,sans-serif;color:#1a1a1a}'
    +C+' .t{font-family:Jost,Arial,sans-serif!important;font-size:28px!important;font-weight:800!important;text-align:center!important;text-transform:uppercase!important;margin:0 0 14px!important;color:#1a1a1a!important}'
    +C+' .b{display:inline-block;background:#2d190a!important;color:#fff!important;border:0;border-radius:999px;padding:12px 28px;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important}'
    +C+' .palco{position:relative;height:280px;margin:8px 0;touch-action:pan-y;cursor:grab;user-select:none}'
    +C+' .it{position:absolute;left:50%;top:0;width:440px;height:230px;margin-left:-220px;transition:transform .45s cubic-bezier(.25,.8,.3,1),filter .45s,opacity .45s}'
    +C+' .it img{width:100%!important;height:100%!important;object-fit:contain!important;mix-blend-mode:multiply;pointer-events:none}'
    +C+' button.s{position:absolute;top:40%;z-index:5;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:#aaa;color:#fff;font-size:22px;line-height:30px;cursor:pointer}'
    +C+' .nome{font-size:16px;margin:0 12px 14px;min-height:22px}'
    +C+' .barras{display:flex;justify-content:center;gap:4px;margin-top:22px;padding:0 24px}'
    +C+' .barras button{flex:0 1 40px;height:16px;padding:0;border:0;background:linear-gradient(#ddd,#ddd) center/100% 2px no-repeat;cursor:pointer}'
    +C+' .barras button.on{background-image:linear-gradient(#1a1a1a,#1a1a1a)}'
    +'@media (max-width:767px){'+C+' .t{font-size:18px!important}'+C+' .palco{height:220px}'+C+' .it{width:68%;margin-left:-34%;height:190px}}';
  document.head.appendChild(st);

  function foto(c){
    var im=c.querySelector('img.item-image-featured')||c.querySelector('.js-item-image-padding img')||c.querySelector('img');
    if(!im) return '';
    var set=im.getAttribute('data-srcset')||im.getAttribute('srcset');
    var u=set?set.split(',').pop().trim().split(/\s+/)[0]:(im.getAttribute('data-src')||im.getAttribute('src')||'');
    return /empty-placeholder|^data:/.test(u)?'':u;
  }

  function montar(lista){
    var ref=document.querySelector('section.section-institutional-home');
    if(!ref||document.getElementById('sg-sv')) return;
    var itens=lista.slice();
    while(itens.length<5) itens=itens.concat(lista);
    var n=itens.length,cur=0;
    var sv=document.createElement('div');
    sv.id='sg-sv';
    sv.innerHTML='<h2 class="t">Sport Vision</h2><a class="b" href="'+URL_CAT+'">Veja todos</a>'
      +'<div class="palco"><button type="button" class="s" style="left:12px" aria-label="Anterior">‹</button><button type="button" class="s" style="right:12px" aria-label="Próximo">›</button></div>'
      +'<div class="nome"></div><a class="b compra">Compre agora</a><div class="barras"></div>';
    var palco=sv.querySelector('.palco'),barras=sv.querySelector('.barras');
    var els=itens.map(function(p,i){
      var d=document.createElement('div'),im=document.createElement('img');
      d.className='it';im.src=p.img;im.alt=p.nome;d.appendChild(im);palco.appendChild(d);
      return d;
    });
    lista.forEach(function(p,i){
      var b=document.createElement('button');
      b.type='button';b.setAttribute('aria-label',p.nome);
      b.onclick=function(){ir(i)};
      barras.appendChild(b);
    });
    function ir(i){
      cur=((i%n)+n)%n;
      var movel=window.innerWidth<768,W=sv.clientWidth||window.innerWidth,x=W*(movel?0.62:0.32);
      els.forEach(function(el,k){
        var d=((k-cur)%n+n)%n;
        if(d>n/2) d-=n;
        var a=Math.abs(d),lado=Math.max(-2,Math.min(2,d));
        el.style.transform='translate('+(lado*x)+'px,'+(a?(movel?55:70):0)+'px) scale('+(a?0.55:1)+')';
        el.style.filter=a?'blur(3px)':'none';
        el.style.opacity=a>1?'0':(a?'.75':'1');
        el.style.zIndex=a?1:2;
        el.style.pointerEvents=a>1?'none':'auto';
      });
      var p=itens[cur];
      sv.querySelector('.nome').textContent=p.nome;
      sv.querySelector('.compra').href=p.link;
      [].forEach.call(barras.children,function(b,k){b.classList.toggle('on',k===cur%lista.length)});
    }
    var s=sv.querySelectorAll('button.s');
    s[0].onclick=function(){ir(cur-1)};
    s[1].onclick=function(){ir(cur+1)};
    var x0=null;
    palco.addEventListener('pointerdown',function(e){ if(!e.target.closest('button')) x0=e.clientX; });
    window.addEventListener('pointerup',function(e){
      if(x0===null) return;
      var dx=e.clientX-x0;x0=null;
      if(Math.abs(dx)>30){ ir(cur+(dx<0?1:-1)); return; }
      var it=e.target.closest&&e.target.closest('#sg-sv .it');
      if(it){ var k=els.indexOf(it); if(k===cur) location.href=itens[k].link; else ir(k); }
    });
    window.addEventListener('pointercancel',function(){x0=null});
    ref.parentNode.insertBefore(sv,ref);
    ir(0);
    var trocou=false;
    function trocarLugar(){
      var feat=document.getElementById('sg-feat-w');
      if(trocou||!feat) return;
      trocou=true;
      var sec=feat.closest('section');
      if(!sec||sec===ref) return;
      sec.parentNode.insertBefore(sv,sec);     /* Sport Vision sobe, fora da linha de produtos */
      ref.parentNode.insertBefore(feat,ref);   /* Best sellers desce */
      sec.style.setProperty('display','none','important'); /* secao antiga ficou vazia */
      window.dispatchEvent(new Event('resize'));
    }
    [0,500,1500,3000,6000,12000].forEach(function(ms){setTimeout(trocarLugar,ms)});
    window.addEventListener('resize',function(){ir(cur)});
  }

  function ler(url){
    return fetch(url,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
      var doc=new DOMParser().parseFromString(t,'text/html'),lista=[],visto={};
      [].forEach.call(doc.querySelectorAll('.js-item-product'),function(c){
        var nm=c.querySelector('.item-name'),a=c.querySelector('a[href*="/produtos/"]'),img=foto(c);
        if(!nm||!a||!img||lista.length>=8) return;
        var link=new URL(a.getAttribute('href'),location.origin).pathname;
        if(visto[link]) return;
        visto[link]=1;
        lista.push({nome:nm.textContent.trim(),link:link,img:img});
      });
      return lista;
    });
  }
  function iniciar(){
    ler(URL_CAT).then(function(l){
      /* enquanto a Sport Vision estiver vazia, usa os destaques */
      return l.length?l:ler('/oculos-em-destaque-1xj23/');
    }).then(function(l){ if(l.length) montar(l); }).catch(function(e){console.log(e)});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',iniciar); else iniciar();
})();
// SUGESTOES NO DESKTOP: fileira de 4 com setas (22/12/2026)
(function(){
  var S='html body #related-products.sg-sugd';
  var css=[
    '@media (min-width:768px){',
    S+' .container{max-width:none!important;width:100%!important;margin:0!important;padding-left:0!important;padding-right:0!important}',
    S+' .products-section-container{max-width:none!important;margin:0!important;padding:0!important}',
    S+' .sg-sugd-c{position:relative!important;overflow:hidden!important;width:100%!important}',
    S+' .swiper-wrapper{display:flex!important;flex-wrap:nowrap!important;transform:none!important;width:100%!important;height:auto!important;gap:1px!important;overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x mandatory;scrollbar-width:none;box-sizing:border-box!important}',
    S+' .swiper-wrapper::-webkit-scrollbar{display:none}',
    S+' .swiper-slide{flex:0 0 calc((100% - 3px)/4)!important;width:calc((100% - 3px)/4)!important;max-width:none!important;margin:0!important;height:auto!important;scroll-snap-align:start}',
    S+' .swiper-slide-duplicate{display:none!important}',
    '.sg-sd-arr{position:absolute;z-index:8;width:30px;height:30px;padding:0;margin:0;border:0;border-radius:0;background:rgba(140,140,140,.78);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '.sg-sd-n{right:10px}.sg-sd-p{left:10px}',
    '}'
  ].join('');
  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);

  var SV_N='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>';
  var SV_P='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l-8 8 8 8"/></svg>';
  function btn(cls,svg,rot){
    var b=document.createElement('button');
    b.type='button';
    b.className='sg-sd-arr '+cls;
    b.setAttribute('aria-label',rot);
    b.innerHTML=svg;
    return b;
  }

  function montar(){
    if(window.innerWidth<768) return;
    var sec=document.getElementById('related-products');
    if(!sec||sec.__sgD) return;
    var s=sec.querySelector('.swiper-container,.swiper');
    var w=s&&s.querySelector('.swiper-wrapper');
    if(!s||!w||!s.querySelector('.js-item-product')) return;
    sec.__sgD=1;
    try{ if(s.swiper) s.swiper.destroy(true,true); }catch(e){}
    sec.classList.add('sg-sugd');
    s.classList.add('sg-sugd-c');

    /* esconde as setas antigas do tema (as que ficam fora do carrossel) */
    var ar=sec.querySelectorAll('[class*="swiper-button"],[class*="-prev"],[class*="-next"],[class*="_prev"],[class*="_next"]');
    for(var i=0;i<ar.length;i++){
      var a=ar[i];
      if(s.contains(a)) continue;
      var p0=a.parentNode;
      var alvo=(p0&&p0!==sec&&!p0.contains(s)&&!p0.querySelector('.js-item-product'))?p0:a;
      alvo.style.setProperty('display','none','important');
    }

    var p=btn('sg-sd-p',SV_P,'Anterior'),n=btn('sg-sd-n',SV_N,'Próximo');
    s.appendChild(p);
    s.appendChild(n);
    function pos(){
      var t=s.querySelector('.js-item-image-padding');
      if(!t) return;
      var r=t.getBoundingClientRect(),c=s.getBoundingClientRect();
      var top=Math.round(r.top-c.top+r.height/2-15)+'px';
      n.style.top=top;
      p.style.top=top;
    }
    function vis(){
      var m=w.scrollWidth-w.clientWidth;
      p.style.display=w.scrollLeft>6?'flex':'none';
      n.style.display=(m-w.scrollLeft>6)?'flex':'none';
    }
    n.onclick=function(){ w.scrollBy({left:w.clientWidth,behavior:'smooth'}); };
    p.onclick=function(){ w.scrollBy({left:-w.clientWidth,behavior:'smooth'}); };
    w.addEventListener('scroll',vis,{passive:true});
    pos();vis();
    [400,1200,2500,5000].forEach(function(t){ setTimeout(function(){ pos();vis(); },t); });
    window.addEventListener('resize',function(){ pos();vis(); });
  }

  montar();
  [400,1200,2500,5000,8000].forEach(function(t){ setTimeout(montar,t); });
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; montar(); },250);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
// PARCELAMENTO NA ABA DO PRODUTO (22/12/2026)
(function(){
  if(location.pathname.indexOf('/produtos/')<0) return;
  var RE=/Parcelamento em at[eé]\s*\d+\s*x\s*sem juros no cart[aã]o\s*\([^)]*\)\.?/i;
  function brl(v){
    var p=Number(v).toFixed(2).split('.');
    return 'R$ '+p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+p[1];
  }
  function dados(){
    var cs=document.querySelectorAll('.js-product-container'),c=null;
    for(var i=0;i<cs.length;i++){ if(!cs[i].closest('.js-item-product')){ c=cs[i]; break; } }
    if(!c) return null;
    var el=c.hasAttribute('data-variants')?c:c.querySelector('[data-variants]');
    if(!el) return null;
    var vars=[];
    try{ vars=JSON.parse(el.getAttribute('data-variants'))||[]; }catch(e){ return null; }
    var v=vars[0],sel=c.querySelector('.js-insta-variant.selected[data-option]');
    if(sel){
      var opt=sel.getAttribute('data-option'),key='option'+(sel.getAttribute('data-variation-id')||'0');
      for(var j=0;j<vars.length;j++){ if(String(vars[j][key])===opt){ v=vars[j]; break; } }
    }
    if(!v||!v.installments_data) return null;
    var d=v.installments_data;
    if(typeof d==='string'){ try{ d=JSON.parse(d); }catch(e){ return null; } }
    return d['Nuvem Pago']||d[Object.keys(d)[0]]||null;
  }
  function frase(g){
    var semMax=0,max=0;
    Object.keys(g).forEach(function(k){
      var n=parseInt(k,10);
      if(!n||!g[k]) return;
      if(n>max) max=n;
      if(g[k].without_interests&&n>semMax) semMax=n;
    });
    if(!max) return '';
    if(!semMax) return 'Parcelamento em até '+max+'x no cartão ('+max+'x de '+brl(g[max].installment_value)+').';
    var s='Parcelamento em até '+semMax+'x sem juros no cartão ('+semMax+'x de '+brl(g[semMax].installment_value)+')';
    if(max>semMax) s+=', ou em até '+max+'x com juros ('+max+'x de '+brl(g[max].installment_value)+')';
    return s+'.';
  }
  function aplicar(){
    var g=dados();
    if(!g) return;
    var f=frase(g);
    if(!f) return;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){
      if(n.__sgGen){
        if(n.__sgGen!==f){ n.nodeValue=n.nodeValue.replace(n.__sgGen,f); n.__sgGen=f; }
        continue;
      }
      if(RE.test(n.nodeValue)&&!(n.parentNode&&n.parentNode.closest&&n.parentNode.closest('script,style,noscript,.js-item-product'))){
        n.nodeValue=n.nodeValue.replace(RE,f);
        n.__sgGen=f;
      }
    }
  }
  aplicar();
  [400,1200,2500,5000].forEach(function(t){ setTimeout(aplicar,t); });
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('.js-insta-variant')) setTimeout(aplicar,150);
  },true);
  try{
    var r=null;
    new MutationObserver(function(){
      if(r) return;
      r=setTimeout(function(){ r=null; aplicar(); },300);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
