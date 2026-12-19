/* The card maker and the card itself, shared by every occasion.
   Each occasion page sets window.OCCASION (see christmas/occasion.js) before loading this. */
(function(){
  var $=function(i){return document.getElementById(i)};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- page ---------- */
  var O=window.OCCASION,T=O.text,THEMES=O.themes,DEFAULT=Object.keys(THEMES)[0];
  document.body.insertAdjacentHTML('afterbegin',
    '<canvas id="sky" aria-hidden="true"></canvas><main>'+
    '<section id="compose">'+
      '<a class="all" href="../">\u2190 All cards</a>'+
      '<h1></h1><p class="sub"></p>'+
      '<div class="field"><label for="f-title">Title<span class="count" id="c-title"></span></label>'+
        '<input id="f-title" maxlength="50" autocomplete="off"></div>'+
      '<div class="field"><label for="f-msg">Message<span class="count" id="c-msg"></span></label>'+
        '<textarea id="f-msg" maxlength="300"></textarea></div>'+
      '<div class="field"><label for="f-from">From</label>'+
        '<input id="f-from" maxlength="40" placeholder="Your name" autocomplete="off"></div>'+
      '<fieldset id="themes"><legend>Theme</legend><div class="swatches">'+
        Object.keys(THEMES).map(function(k){
          var t=THEMES[k];
          return '<label class="swatch" style="--a:'+t.swatch[0]+';--b:'+t.swatch[1]+'"><input type="radio" name="theme" id="th-'+k+'" value="'+k+'"'+(k===DEFAULT?' checked':'')+'><i></i>'+t.label+'</label>';
        }).join('')+
      '</div></fieldset>'+
      '<div class="row"><button class="btn" id="b-link" type="button">Create link</button>'+
        '<button class="btn ghost" id="b-preview" type="button">Preview card</button></div>'+
      '<div id="linkbox" hidden><output id="out-link"></output>'+
        '<div class="row"><button class="btn" id="b-copy" type="button">Copy link</button></div>'+
        '<p class="note" id="copy-note"></p></div>'+
    '</section>'+
    '<section id="card" hidden>'+
      '<svg class="garland" id="garland" viewBox="0 0 440 56" preserveAspectRatio="none" aria-hidden="true"></svg>'+
      '<div class="win"><div class="glass" id="glass">'+
        '<div class="msg" id="msg"><h2 id="v-title"></h2><p id="v-text"></p><div class="from" id="v-from"></div></div>'+
        '<canvas id="cover"></canvas>'+
        '<div class="hint" id="hint"><span></span><small>Drag a finger or the mouse across the window</small></div>'+
      '</div></div>'+
      '<div class="actions"><button class="btn ghost" id="b-clear" type="button"></button>'+
        '<button class="btn" id="b-new" type="button"></button></div>'+
    '</section></main>');
  document.querySelector('#compose h1').textContent=T.heading;
  document.querySelector('#compose .sub').textContent=T.intro;
  document.querySelector('#hint span').textContent=T.hint;
  $('b-clear').textContent=T.clear;
  $('f-title').value=T.title;
  $('f-msg').value=T.message;

  /* ---------- themes ---------- */
  var theme=THEMES[DEFAULT];
  function themeKey(k){return Object.prototype.hasOwnProperty.call(THEMES,k)?k:DEFAULT}
  function applyTheme(k){
    k=themeKey(k);theme=THEMES[k];document.documentElement.setAttribute('data-theme',k);
  }
  function picked(){return document.querySelector('#themes input:checked').value}

  /* ---------- link encoding ---------- */
  function enc(o){
    var bytes=new TextEncoder().encode(JSON.stringify(o)),s='';
    for(var i=0;i<bytes.length;i++)s+=String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function dec(t){
    try{
      t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';
      var s=atob(t),b=new Uint8Array(s.length);
      for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
      var o=JSON.parse(new TextDecoder().decode(b));
      return {t:String(o.t||'').slice(0,50),m:String(o.m||'').slice(0,300),f:String(o.f||'').slice(0,40),k:themeKey(o.k)};
    }catch(e){return null}
  }
  function current(){return {t:$('f-title').value.trim(),m:$('f-msg').value.trim(),f:$('f-from').value.trim(),k:picked()}}

  /* ---------- compose ---------- */
  function counts(){
    $('c-title').textContent=$('f-title').value.length+'/50';
    $('c-msg').textContent=$('f-msg').value.length+'/300';
  }
  ['f-title','f-msg'].forEach(function(i){$(i).addEventListener('input',counts)});
  counts();

  $('themes').addEventListener('change',function(){
    applyTheme(picked());
    $('linkbox').hidden=true; // a link made earlier still carries the old theme
  });

  $('b-link').addEventListener('click',function(){
    var d=current();
    if(!d.t&&!d.m){$('f-title').focus();return}
    var url=location.href.split('#')[0]+'#c='+enc(d);
    $('out-link').textContent=url;
    $('linkbox').hidden=false;
    $('copy-note').textContent='The whole card is stored inside the link itself.';
  });
  $('b-copy').addEventListener('click',function(){
    var url=$('out-link').textContent;
    var done=function(){$('copy-note').textContent='Copied. Paste it into a message.'};
    var fail=function(){
      var r=document.createRange();r.selectNodeContents($('out-link'));
      var s=getSelection();s.removeAllRanges();s.addRange(r);
      $('copy-note').textContent='Link selected. Press Ctrl+C or Cmd+C to copy.';
    };
    try{navigator.clipboard.writeText(url).then(done,fail)}catch(e){fail()}
  });
  $('b-preview').addEventListener('click',function(){
    var d=current();
    if(!d.t&&!d.m){$('f-title').focus();return}
    showCard(d,true);
  });

  /* ---------- views ---------- */
  var previewing=false;
  function showCompose(){
    $('card').hidden=true;$('compose').hidden=false;previewing=false;
    applyTheme(picked());
  }
  function showCard(d,isPreview){
    previewing=!!isPreview;
    applyTheme(d.k);
    $('compose').hidden=true;$('card').hidden=false;
    $('card').classList.remove('open');
    $('v-title').textContent=d.t||T.title;
    $('v-text').textContent=d.m;
    $('v-from').textContent=d.f?'\u2014 '+d.f:'';
    $('msg').classList.toggle('long',d.m.length>170);
    $('b-new').textContent=isPreview?'Back to editing':'Make your own card';
    buildGarland();
    $('hint').classList.remove('off');
    $('cover').classList.remove('gone');
    revealed=false;
    requestAnimationFrame(function(){paintCover()});
  }
  function route(){
    var h=location.hash;
    if(h.indexOf('#c=')===0){
      var d=dec(h.slice(3));
      if(d){showCard(d,false);return}
    }
    showCompose();
  }
  $('b-new').addEventListener('click',function(){
    if(!previewing&&location.hash){try{history.replaceState(null,'',location.href.split('#')[0])}catch(e){}}
    showCompose();
  });
  addEventListener('hashchange',route);

  /* ---------- garland ---------- */
  function buildGarland(){
    var g=$('garland'),cols=theme.bulbs,n=9,html='';
    html+='<path d="M10 14 Q220 66 430 14"/>';
    for(var i=0;i<n;i++){
      var t=(i+.5)/n,x=(1-t)*(1-t)*10+2*(1-t)*t*220+t*t*430,y=(1-t)*(1-t)*14+2*(1-t)*t*66+t*t*14;
      var c=cols[i%cols.length];
      html+='<g class="bulb" style="color:'+c+';animation-delay:'+(i*.27)+'s;transform-origin:'+x+'px '+(y+8)+'px">'+O.light(x,y,c)+'</g>';
    }
    g.innerHTML=html;
  }

  /* ---------- cover: the layer that gets wiped off ---------- */
  var fc=$('cover'),fx=fc.getContext('2d'),revealed=false,down=false,last=null,fw=0,fh=0,lastCheck=0;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function paintCover(){
    var dpr=Math.min(devicePixelRatio||1,2);
    fw=fc.clientWidth;fh=fc.clientHeight;
    fc.width=fw*dpr;fc.height=fh*dpr;
    fx.setTransform(dpr,0,0,dpr,0,0);
    fx.globalCompositeOperation='source-over';
    var g=fx.createLinearGradient(0,0,0,fh);
    g.addColorStop(0,'rgba('+theme.cover[0]+',.985)');g.addColorStop(1,'rgba('+theme.cover[1]+',.985)');
    fx.fillStyle=g;fx.fillRect(0,0,fw,fh);
    fx.save();O.drawCover(fx,fw,fh,theme,rnd);fx.restore();
  }
  function pos(e){var r=fc.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
  function wipe(a,b){
    fx.globalCompositeOperation='destination-out';
    fx.lineCap='round';fx.lineJoin='round';fx.lineWidth=54;fx.strokeStyle='#000';
    fx.shadowColor='#000';fx.shadowBlur=16;
    fx.beginPath();fx.moveTo(a.x,a.y);fx.lineTo(b.x,b.y);fx.stroke();
    fx.shadowBlur=0;
    // a few drips of fresh breath marks
    if(!reduce&&Math.random()<.08){
      sparkle(b.x+fc.getBoundingClientRect().left,b.y+fc.getBoundingClientRect().top,3);
    }
  }
  function cleared(){
    var w=36,h=Math.max(8,Math.round(36*fh/Math.max(fw,1)));
    var t=document.createElement('canvas');t.width=w;t.height=h;
    var c=t.getContext('2d');c.drawImage(fc,0,0,w,h);
    var d=c.getImageData(0,0,w,h).data,n=0;
    for(var i=3;i<d.length;i+=4)if(d[i]<120)n++;
    return n/(w*h);
  }
  function check(force){
    if(revealed)return;
    var now=Date.now();
    if(!force&&now-lastCheck<250)return;
    lastCheck=now;
    if(cleared()>.42)reveal();
  }
  function reveal(){
    if(revealed)return;revealed=true;
    fc.classList.add('gone');$('hint').classList.add('off');
    $('card').classList.add('open');
    var r=$('glass').getBoundingClientRect();
    if(!reduce)sparkle(r.left+r.width/2,r.top+r.height*.45,90);
  }
  fc.addEventListener('pointerdown',function(e){
    down=true;last=pos(e);
    try{fc.setPointerCapture(e.pointerId)}catch(x){}
    $('hint').classList.add('off');
    wipe(last,last);
  });
  fc.addEventListener('pointermove',function(e){
    if(!down)return;
    var p=pos(e);wipe(last,p);last=p;check(false);
  });
  function up(){down=false;last=null;check(true)}
  fc.addEventListener('pointerup',up);
  fc.addEventListener('pointercancel',up);
  $('b-clear').addEventListener('click',reveal);

  /* ---------- sky: drifting things and sparkles ---------- */
  var sc=$('sky'),sx=sc.getContext('2d'),drift=[],sparks=[],W=0,H=0;
  function sizeSky(){
    var dpr=Math.min(devicePixelRatio||1,2);
    W=innerWidth;H=innerHeight;sc.width=W*dpr;sc.height=H*dpr;sx.setTransform(dpr,0,0,dpr,0,0);
  }
  function sparkle(x,y,n){
    for(var i=0;i<n;i++){
      var a=rnd(0,6.283),s=rnd(1,5);
      sparks.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.5,life:1,r:rnd(1.2,3),c:Math.random()<.5?'255,208,102':'255,255,255'});
    }
  }
  sizeSky();addEventListener('resize',sizeSky);
  for(var i=0;i<O.drift.count;i++)drift.push(O.drift.make(i,rnd));
  function frame(t){
    sx.clearRect(0,0,W,H);
    for(var i=0;i<drift.length;i++){
      if(!reduce)O.drift.move(drift[i],t,rnd);
      O.drift.draw(sx,drift[i],W,H,theme,reduce?0:t);
    }
    sx.globalAlpha=1;
    for(var j=sparks.length-1;j>=0;j--){
      var p=sparks[j];p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.vx*=.985;p.life-=.012;
      if(p.life<=0){sparks.splice(j,1);continue}
      sx.fillStyle='rgba('+p.c+','+p.life+')';
      sx.beginPath();sx.arc(p.x,p.y,p.r,0,6.283);sx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  route();
})();
