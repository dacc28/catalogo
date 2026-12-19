/* MODO NAVIDAD · se enciende y se apaga solo.
   Vigencia: hasta el domingo 10-ene-2027 a las 00:00 (hora de Monterrey, UTC-6); ese día se reanudan las entregas en Monterrey.
   Fuera de esas fechas este archivo no hace nada y la página queda como siempre.
   Pruebas: ?nav=1 lo fuerza, ?nav=0 lo apaga.
   Música: navidad.mp3 (para cambiarla, sustituir ese archivo con el mismo nombre y subir NAV_V abajo).
   Los navegadores no dejan sonar música sola al abrir: empieza con el primer toque o clic de la clienta
   (por ejemplo, el botón «¡Entendido!» del aviso). Se puede apagar con el botón de la nota musical. */
(function(){
  var FIN=Date.UTC(2027,0,10,6,0,0), NAV_V='20261219a';
  var q=/[?&]nav=([01])/.exec(location.search), forzar=q&&q[1]==='1';
  function vigente(){ if(q&&q[1]==='0') return false; return forzar||Date.now()<FIN; }
  if(!vigente()) return;

  var H=document.documentElement, reducido=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA_URG='527821685482';
  function el(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild;}
  function ls(k,v){try{ if(v===undefined) return localStorage.getItem(k); if(v===null) localStorage.removeItem(k); else localStorage.setItem(k,v);}catch(_){ return null; }}
  function ss(k,v){try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v);}catch(_){ return null; }}

  /* ---------- calendario ---------- */
  var DIAS=[
    {f:'2026-12-24',d:'Jueves',m:'dic',n:24,hab:1},
    {f:'2026-12-25',d:'Viernes',m:'dic',n:25},
    {f:'2026-12-26',d:'Sábado',m:'dic',n:26},
    {f:'2026-12-27',d:'Domingo',m:'dic',n:27},
    {f:'2026-12-31',d:'Jueves',m:'dic',n:31,hab:1},
    {f:'2027-01-01',d:'Viernes',m:'ene',n:1},
    {f:'2027-01-02',d:'Sábado',m:'ene',n:2},
    {f:'2027-01-03',d:'Domingo',m:'ene',n:3}
  ];
  function hoyMty(){ var t=new Date(Date.now()-6*3600e3); return t.toISOString().slice(0,10); }
  function diasHTML(chico){
    var h=hoyMty();
    return DIAS.map(function(x){
      var cls='nv-dia'+(x.hab?' hab':' inh')+(x.f===h?' hoy':'')+(x.f<h?' paso':'');
      return '<div class="'+cls+'">'+(x.f===h?'<span class="nv-hoy">Hoy</span>':'')
        +'<small><span class="dl">'+x.d+'</span><span class="dc">'+x.d.slice(0,3)+'</span> · '+x.m+'</small><b>'+x.n+'</b>'
        +(x.hab?'<em><i class="fa-regular fa-clock"></i> <span class="hl">9:30 a.m. a 3:30 p.m.</span><span class="hc">9:30 a 3:30</span></em>':'<em><i class="fa-solid fa-moon"></i> Día inhábil</em>')
        +'</div>';
    }).join('');
  }
  var IMPORTANTE='<ul class="nv-imp">'
    +'<li><i class="fa-solid fa-cart-shopping"></i><span><b>Pide y paga como siempre</b>, a cualquier hora. Tu pedido se atiende en los días hábiles.</span></li>'
    +'<li><i class="fa-solid fa-ban"></i><span>En días inhábiles <b>no hay envíos</b>.</span></li>'
    +'<li><i class="fa-solid fa-plane-up"></i><span><b>24 y 31 de diciembre:</b> DHL recibe paquetes solo hasta las 11:00 a.m. Para que tu pedido salga ese día, <b>paga un día antes</b>.</span></li>'
    +'<li><i class="fa-solid fa-store-slash"></i><span><b>25 de diciembre y 1 de enero:</b> DHL permanece cerrado; no hay servicio de envíos.</span></li>'
    +'<li><i class="fa-solid fa-circle-check"></i><span>Los demás días <b>se trabaja con normalidad</b>.</span></li></ul>';
  var MTY='<div class="nv-mty"><span class="nv-et">Clientes locales · Monterrey</span>'
    +'<p>Del <b>18 de diciembre al 9 de enero</b> estaremos fuera de la ciudad por las fiestas, pero seguimos trabajando conforme al calendario.</p>'
    +'<p><b>Entregas personales:</b> puedes hacer y liquidar tu pedido en estas fechas; las entregas en Monterrey se retoman <b>a partir del 10 de enero</b>. Si lo prefieres, te lo mandamos por <b>DHL Express por $240 MXN</b>.</p></div>';
  var URG='<a class="nv-urg" href="https://wa.me/'+WA_URG+'" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i><span>¿Algo urgente? <b>782 168 5482</b></span></a>';

  function irHorario(){
    cerrarPop();
    if(window.irVista&&!document.getElementById('v-inicio').classList.contains('on')) irVista('inicio');
    setTimeout(function(){var s=document.getElementById('horario-navideno');if(s)s.scrollIntoView({behavior:'smooth',block:'start'});},80);
  }
  window.nvHorario=irHorario;

  /* ---------- decoración ---------- */
  var GORRO='<svg class="nv-gorro" viewBox="0 0 120 100" aria-hidden="true"><path d="M14 74 C24 40 52 14 86 18 C104 20 112 34 108 52 C100 42 90 38 80 42 C70 48 66 62 66 74 Z" fill="#C8323F"/><path d="M86 18 C98 20 106 28 108 40 C100 34 92 32 84 34 Z" fill="#A82634" opacity=".55"/><rect x="6" y="68" width="72" height="18" rx="9" fill="#fff"/><circle cx="108" cy="54" r="10" fill="#fff"/></svg>';
  function esfera(c,x,len,dl){ return '<span class="nv-esf" style="left:'+x+';--len:'+len+'px;--c:'+c+';animation-delay:'+dl+'s"><i></i></span>'; }
  function luces(){
    var cs=['#F2653F','#F8EE9A','#F5C9D8','#DCE75A','#CFE6F7'], h='';
    for(var i=0;i<34;i++) h+='<i style="--c:'+cs[i%cs.length]+';--d:'+((i*0.37)%2.2).toFixed(2)+'s"></i>';
    return '<div class="nv-luces" aria-hidden="true">'+h+'</div>';
  }

  function decorar(){
    H.classList.add('nav');
    var top=document.querySelector('header.top'); if(top&&!top.querySelector('.nv-luces')) top.appendChild(el(luces()));
    var av=document.querySelector('.aviso');
    if(av&&!av.querySelector('.nv-av')){
      av.insertBefore(el('<span class="sep">·</span>'),av.firstChild);
      var s=el('<span class="nv-av" role="button" tabindex="0"><i class="fa-solid fa-snowflake"></i><b>Horario navideño:</b> pide y paga como siempre; se atiende en días hábiles <u>Ver horario</u></span>');
      s.onclick=irHorario; av.insertBefore(s,av.firstChild);
    }
    var mca=document.querySelector('.marca a'); if(mca&&!mca.querySelector('.nv-gorro-a')) mca.insertAdjacentHTML('beforeend',GORRO.replace('class="nv-gorro"','class="nv-gorro-a"'));
    var med=document.querySelector('.pr-medal'); if(med&&!med.querySelector('.nv-gorro')) med.insertAdjacentHTML('beforeend',GORRO);
    var ban=document.getElementById('banner');
    if(ban&&!ban.querySelector('.nv-ban')){
      ban.insertAdjacentHTML('beforeend','<div class="nv-ban" aria-hidden="true">'
        +esfera('#F2653F','7%',46,0)+esfera('#F8EE9A','12%',24,.6)+esfera('#F5C9D8','88%',30,.3)+esfera('#DCE75A','93%',54,.9)
        +'<svg class="nv-monte" viewBox="0 0 1200 60" preserveAspectRatio="none"><path d="M0 60 L0 34 C80 18 150 40 240 30 C330 20 390 6 480 22 C570 38 640 30 720 20 C800 10 880 30 960 32 C1040 34 1110 14 1200 24 L1200 60 Z" fill="#fff" opacity=".92"/><path d="M0 60 L0 44 C120 34 220 50 340 44 C460 38 560 30 700 40 C840 50 960 38 1080 40 C1140 41 1180 46 1200 44 L1200 60 Z" fill="#fff"/></svg></div>');
      var tag=ban.querySelector('.tag-coral');
      if(tag&&!ban.querySelector('.nv-felices')) tag.insertAdjacentHTML('beforebegin','<span class="nv-felices">¡Felices fiestas!</span>');
    }
    var ven=document.querySelector('#v-inicio .ventajas');
    if(ven&&!document.getElementById('horario-navideno')){
      ven.parentNode.insertBefore(el('<section class="nv-sec" id="horario-navideno">'
        +'<div class="nv-sec-cab"><div><span class="nv-et">Temporada navideña</span><h2>Horario <i>navideño</i></h2>'
        +'<p>Puedes hacer tu pedido y pagar como siempre. Lo preparamos y lo enviamos en los días hábiles. Los días que no aparecen aquí trabajamos con normalidad.</p></div>'
        +'<span class="nv-copo" aria-hidden="true"><i class="fa-regular fa-snowflake"></i></span></div>'
        +'<div class="nv-cal">'+diasHTML()+'</div>'
        +'<div class="nv-pie"><div class="nv-card">'+IMPORTANTE+'</div><div class="nv-card nv-card-mty">'+MTY+URG+'</div></div>'
        +'</section>'),ven.nextSibling);
    }
    var cat=document.querySelector('#v-catalogo');
    if(cat&&!cat.querySelector('.nv-tira')){
      var t=el('<div class="wrap"><div class="nv-tira" role="button" tabindex="0"><i class="fa-solid fa-snowflake"></i><span><b>Horario navideño</b> · Pide y paga como siempre; 24 y 31 dic atendemos de 9:30 a.m. a 3:30 p.m.; 25–27 dic y 1–3 ene son inhábiles.</span><u>Ver horario</u></div></div>');
      t.firstChild.onclick=irHorario; cat.insertBefore(t,cat.firstChild);
    }
    var luz=function(){ H.classList.toggle('nv-abajo',(window.scrollY||0)>60); }; luz(); window.addEventListener('scroll',luz,{passive:true});
    notaRecoger(); new MutationObserver(function(){ notaRecoger(); }).observe(document.body,{childList:true,subtree:true});
  }

  /* «Recoger en Monterrey»: avisar que las entregas vuelven el 10 de enero */
  var nrT=null;
  function notaRecoger(){ clearTimeout(nrT); nrT=setTimeout(function(){
    if(Date.now()>=Date.UTC(2027,0,10,6)&&!forzar) return;
    document.querySelectorAll('.ent-op, .ent-res').forEach(function(b){
      if(b.querySelector('.nv-rec')) return;
      var oc=b.getAttribute('onclick')||'', esRec=oc.indexOf("'recoger'")>-1 || (b.classList.contains('ent-res')&&/Recoger en Monterrey/.test(b.textContent));
      if(!esRec) return;
      var t=b.querySelector('.ent-t, .tx'); if(t) t.insertAdjacentHTML('beforeend','<span class="nv-rec"><i class="fa-solid fa-snowflake"></i> Entregas en Monterrey a partir del 10 de enero</span>');
    }); },120); }

  /* ---------- aviso al abrir ---------- */
  var pop=null;
  function cerrarPop(){ if(!pop) return; pop.classList.remove('on'); var p=pop; pop=null; setTimeout(function(){ if(p.parentNode) p.parentNode.removeChild(p); },350); document.documentElement.classList.remove('nv-quieta'); }
  function abrirPop(){
    if(pop) return;
    pop=el('<div class="nv-pop" role="dialog" aria-modal="true" aria-label="Horario navideño Marvea">'
      +'<div class="nv-pop-velo"></div><div class="nv-pop-c">'
      +'<button class="nv-x" aria-label="Cerrar">✕</button>'
      +'<div class="nv-pop-cab"><canvas class="nv-pop-nieve"></canvas><span class="nv-felices">¡Felices fiestas!</span><h3>Horario navideño <i>Marvea</i></h3><p>Pide y paga como siempre; atendemos tu pedido en los días hábiles.</p></div>'
      +'<div class="nv-pop-cu"><div class="nv-cal chico">'+diasHTML(1)+'</div>'
      +'<div class="nv-pop-nota"><i class="fa-solid fa-plane-up"></i><span><b>24 y 31 dic:</b> DHL recibe hasta las 11:00 a.m.; para enviar ese día, paga un día antes. <b>25 dic y 1 ene</b> DHL está cerrado.</span></div>'
      +'<div class="nv-pop-nota mty"><i class="fa-solid fa-location-dot"></i><span><b>Monterrey:</b> entregas personales a partir del 10 de enero, o envío DHL Express por $240.</span></div>'
      +'<div class="nv-pop-acc"><button class="btn coral lg nv-ok">¡Entendido! <i class="fa-solid fa-gift"></i></button><button class="btn blanco lg nv-ver">Ver horario completo</button></div></div>'
      +'</div></div>');
    document.body.appendChild(pop); document.documentElement.classList.add('nv-quieta');
    pop.querySelector('.nv-x').onclick=cerrarPop; pop.querySelector('.nv-pop-velo').onclick=cerrarPop;
    pop.querySelector('.nv-ok').onclick=cerrarPop; pop.querySelector('.nv-ver').onclick=irHorario;
    nieve(pop.querySelector('.nv-pop-nieve'),26,true);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(pop) pop.classList.add('on'); }); });
  }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') cerrarPop(); });
  function popUnaVez(){
    if(ss('mv.nav.pop')) return;
    var intentos=0;
    (function prueba(){
      var m=document.getElementById('modal'), ocupado=(m&&m.classList.contains('on'))||(window.mvPausa&&mvPausa());
      if(ocupado){ if(++intentos<20) setTimeout(prueba,1500); return; }
      ss('mv.nav.pop','1'); abrirPop();
    })();
  }

  /* ---------- nieve ---------- */
  function nieve(cv,cuantos,clara){
    if(!cv||!cv.getContext) return;
    var cx=cv.getContext('2d'), W=0,Hh=0,dpr=Math.min(2,window.devicePixelRatio||1), F=[], vivo=true;
    function med(){ var r=cv.getBoundingClientRect(); W=r.width; Hh=r.height; cv.width=Math.round(W*dpr); cv.height=Math.round(Hh*dpr); cx.setTransform(dpr,0,0,dpr,0,0); }
    function nuevo(arriba){ var z=Math.random(); return {x:Math.random()*W, y:arriba?-10-Math.random()*Hh*.3:Math.random()*Hh, r:1.2+z*3.2, z:z,
      vy:.25+z*.9, vx:(Math.random()-.5)*.3, a:Math.random()*6.28, va:.008+Math.random()*.02, cr:z>.72&&!clara?1:0, rot:Math.random()*6.28}; }
    med(); for(var i=0;i<cuantos;i++) F.push(nuevo());
    window.addEventListener('resize',function(){ var w=W; med(); if(Math.abs(w-W)>40){ F.forEach(function(f){ f.x=Math.random()*W; }); } });
    function cristal(f){
      cx.save(); cx.translate(f.x,f.y); cx.rotate(f.rot); cx.strokeStyle='rgba(122,58,99,'+(.22+f.z*.2)+')'; cx.lineWidth=1.1; cx.lineCap='round';
      var R=f.r*2.4; for(var k=0;k<6;k++){ cx.rotate(Math.PI/3); cx.beginPath(); cx.moveTo(0,0); cx.lineTo(0,-R);
        cx.moveTo(0,-R*.55); cx.lineTo(-R*.25,-R*.75); cx.moveTo(0,-R*.55); cx.lineTo(R*.25,-R*.75); cx.stroke(); }
      cx.restore();
    }
    function cuadro(){
      if(!vivo) return; if(!cv.isConnected){ vivo=false; return; }
      if(document.hidden){ requestAnimationFrame(cuadro); return; }
      cx.clearRect(0,0,W,Hh);
      for(var i=0;i<F.length;i++){ var f=F[i];
        f.a+=f.va; f.y+=f.vy*(reducido?.4:1); f.x+=f.vx+Math.sin(f.a)*.35; f.rot+=.004;
        if(f.y>Hh+12||f.x<-20||f.x>W+20){ F[i]=nuevo(true); continue; }
        if(f.cr){ cristal(f); continue; }
        cx.beginPath(); cx.arc(f.x,f.y,f.r,0,6.283);
        if(clara){ cx.fillStyle='rgba(255,255,255,'+(.55+f.z*.4)+')'; cx.fill(); }
        else { cx.fillStyle='rgba(255,255,255,'+(.75+f.z*.25)+')'; cx.shadowColor='rgba(90,39,72,.35)'; cx.shadowBlur=3; cx.fill(); cx.shadowBlur=0; }
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  }

  /* ---------- música ---------- */
  var au=null, bt=null, sonando=false, quiere=ls('mv.nav.mute')!=='1', fadeT=null;
  function audio(){ if(au) return au; au=new Audio('navidad.mp3?v='+NAV_V); au.loop=true; au.preload='auto'; au.volume=0; return au; }
  function vol(dest,ms,fin){ clearInterval(fadeT); var a=audio(), ini=a.volume, t0=Date.now();
    fadeT=setInterval(function(){ var k=Math.min(1,(Date.now()-t0)/ms); try{ a.volume=ini+(dest-ini)*k; }catch(_){} if(k>=1){ clearInterval(fadeT); if(fin) fin(); } },40); }
  function tocar(){ var a=audio(); var p; try{ p=a.play(); }catch(_){ return; }
    var ok=function(){ sonando=true; pinta(); vol(.7,2500); };
    if(p&&p.then) p.then(ok).catch(function(){ sonando=false; pinta(); }); else ok(); }
  function parar(suave){ if(!au) return; sonando=false; pinta(); vol(0,suave?600:200,function(){ try{ au.pause(); }catch(_){} }); }
  function pinta(){ if(!bt) return; bt.classList.toggle('on',sonando); bt.setAttribute('aria-label',sonando?'Pausar música navideña':'Poner música navideña'); bt.querySelector('.nv-mu-tx').textContent=sonando?'Música navideña':'Poner música'; }
  function boton(){
    bt=el('<button class="nv-musica" type="button"><span class="nv-mu-ic"><i class="fa-solid fa-music"></i><span class="nv-eq"><i></i><i></i><i></i><i></i></span></span><span class="nv-mu-tx">Poner música</span></button>');
    bt.onclick=function(e){ e.stopPropagation(); if(sonando){ quiere=false; ls('mv.nav.mute','1'); parar(true); } else { quiere=true; ls('mv.nav.mute',null); tocar(); } };
    document.body.appendChild(bt); pinta();
    setTimeout(function(){ bt.classList.add('corto'); },9000);
  }
  function primerToque(e){
    if(bt&&bt.contains(e.target)) return;
    quitar(); if(quiere&&!sonando) tocar();
  }
  function quitar(){ ['pointerup','touchend','click','keydown'].forEach(function(t){ document.removeEventListener(t,primerToque,true); }); }
  function musica(){
    boton();
    if(quiere){ tocar(); /* si el navegador lo permite, suena al abrir */
      ['pointerup','touchend','click','keydown'].forEach(function(t){ document.addEventListener(t,primerToque,true); }); }
    var eraSonando=false;
    document.addEventListener('visibilitychange',function(){
      if(document.hidden){ eraSonando=sonando; if(sonando&&au){ try{ au.pause(); }catch(_){} sonando=false; pinta(); } }
      else if(eraSonando&&quiere){ tocar(); }
    });
  }

  function iniciar(){
    decorar();
    var cv=el('<canvas class="nv-nieve" aria-hidden="true"></canvas>'); document.body.appendChild(cv);
    nieve(cv, reducido?18:(innerWidth<700?38:70), false);
    musica();
    setTimeout(popUnaVez,1200);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',iniciar); else iniciar();
})();
