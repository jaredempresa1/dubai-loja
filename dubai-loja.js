// codigo novo da loja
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
    if(window.innerWidth < 768) return;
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
    if(window.innerWidth < 768) return;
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
// GRADE VOGUE - margem igual e segunda imagem mesmo tamanho (15/12/2026)
(function(){
  function fix(){
    if(window.innerWidth < 768) return;
    document.querySelectorAll('.js-item-product .item-name').forEach(function(el){
      el.style.setProperty('transform','none','important');
      el.style.setProperty('margin-left','8px','important');
    });
    document.querySelectorAll('.js-item-product .item-price-container').forEach(function(el){
      el.style.setProperty('transform','none','important');
      el.style.setProperty('margin-right','8px','important');
    });
    document.querySelectorAll('.js-item-product .item-image img').forEach(function(img, i, all){
      img.style.setProperty('box-sizing','border-box','important');
      img.style.setProperty('object-fit','contain','important');
      img.style.setProperty('transform','none','important');
      img.style.setProperty('transition','none','important');
    });
    document.querySelectorAll('.js-item-product .item-image').forEach(function(box){
      var imgs = box.querySelectorAll('img');
      imgs.forEach(function(img, idx){
        img.style.setProperty('padding', idx === 0 ? '10%' : '16%', 'important');
      });
    });
  }
  fix();
  [350,850,1600,3100,5100].forEach(function(t){ setTimeout(fix,t); });
  var r;
  window.addEventListener('resize',function(){ clearTimeout(r); r=setTimeout(fix,300); });
})();
// GRADE VOGUE - hover mesmo tamanho vigiado (15/12/2026)
(function(){
  function fixImg(img, idx){
    img.style.setProperty('box-sizing','border-box','important');
    img.style.setProperty('object-fit','contain','important');
    img.style.setProperty('transition','none','important');
    img.style.setProperty('padding', idx === 0 ? '10%' : '16%', 'important');
    img.style.setProperty('transform', idx === 0 ? 'none' : 'scale(0.82)', 'important');
  }
  function fix(){
    if(window.innerWidth < 768) return;
    document.querySelectorAll('.js-item-product .item-image').forEach(function(box){
      box.querySelectorAll('img').forEach(fixImg);
    });
  }
  fix();
  [350,850,1600,3100,5100].forEach(function(t){ setTimeout(fix,t); });
  new MutationObserver(fix).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','src']});
  document.addEventListener('mouseover',function(){ setTimeout(fix,30); setTimeout(fix,200); },true);
})();
// GRADE VOGUE - imagem secundaria mesmo tamanho (15/12/2026)
(function(){
  function fix(){
    if(window.innerWidth < 768) return;
    document.querySelectorAll('.js-item-product img.item-image-secondary').forEach(function(img){
      img.style.setProperty('box-sizing','border-box','important');
      img.style.setProperty('object-fit','contain','important');
      img.style.setProperty('transition','none','important');
      img.style.setProperty('padding','16%','important');
      img.style.setProperty('transform','translate(-50%,-50%) scale(0.85)','important');
    });
  }
  fix();
  [350,850,1600,3100,5100].forEach(function(t){ setTimeout(fix,t); });
  document.addEventListener('mouseover',function(){ setTimeout(fix,30); },true);
})();
