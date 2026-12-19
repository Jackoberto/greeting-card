/* Birthday: a window covered in icing, with balloons and confetti. Page colors are in themes.css.
   Theme names are stored in card links, so never rename or remove one. The first is the default. */
window.OCCASION={
  text:{
    heading:'Make a birthday card',
    intro:'Write your note, then send the link. Whoever opens it wipes the icing off a window to read it.',
    title:'Happy Birthday!',
    message:"Wishing you a day full of cake, good company and no dishes to wash. Here's to another great year.",
    hint:'Wipe the icing to open your card',
    clear:'Clear all the icing'
  },

  // swatch: frame and glass in the picker; cover: top and bottom of the icing; shade: icing shadows;
  // party: sprinkles, balloons and confetti; bulbs: bunting flags
  themes:{
    balloons:{label:'Balloon party',swatch:['#ff7a6b','#14607a'],cover:['255,236,214','255,248,236'],shade:'190,130,90',party:['#ff7a6b','#ffd04f','#3fc1b0','#6fb4ff','#f58fc0'],bulbs:['#ff7a6b','#ffd04f','#3fc1b0','#6fb4ff','#f58fc0']},
    strawberry:{label:'Strawberry',swatch:['#e2487a','#fff0f4'],cover:['255,178,203','255,208,223'],shade:'190,50,100',party:['#e2487a','#ffffff','#ff8f5e','#c86bd1','#ffcf5c'],bulbs:['#e2487a','#fff7fa','#ff9fbe']},
    chocolate:{label:'Chocolate cake',swatch:['#f3a9bd','#4a281c'],cover:['236,196,170','248,221,202'],shade:'110,55,30',party:['#f3a9bd','#9fdcc6','#fff1dc','#ffc75f','#c98a5f'],bulbs:['#f3a9bd','#9fdcc6','#fff1dc']},
    gold:{label:'Black and gold',swatch:['#d9ab47','#1b1b20'],cover:['238,226,198','250,243,226'],shade:'130,98,35',party:['#d9ab47','#f4dc9a','#ffffff','#a67c2a'],bulbs:['#d9ab47','#f7efdc','#f0cc74']}
  },

  // One bunting flag hanging from the wire at x,y
  light:function(x,y,color){
    return '<path d="M'+(x-15)+' '+(y-3)+'h30l-15 24z" style="fill:'+color+';stroke:none"/>';
  },

  // Swirls, sprinkles and a piped border
  drawCover:function(c,w,h,theme,rnd){
    var i,k;
    c.lineCap='round';
    // smears from the icing knife
    for(i=0;i<26;i++){
      var x=rnd(-.1,.9)*w,y=rnd(0,h),l=rnd(.15,.4)*w,b=rnd(8,26);
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-b,x+l,y);
      c.lineWidth=rnd(5,14);c.strokeStyle=i%2?'rgba(255,255,255,.28)':'rgba('+theme.shade+',.06)';c.stroke();
    }
    // sprinkles, kept away from the hint in the middle
    for(i=0;i<230;i++){
      var sx=rnd(0,w),sy=rnd(0,h),a=rnd(0,3.14);
      if(Math.abs(sy-h/2)<58&&sx>w*.08&&sx<w*.92)continue;
      var dx=Math.cos(a)*4,dy=Math.sin(a)*4;
      c.lineWidth=3.6;
      c.strokeStyle='rgba('+theme.shade+',.25)';c.beginPath();c.moveTo(sx-dx,sy-dy+1.2);c.lineTo(sx+dx,sy+dy+1.2);c.stroke();
      c.strokeStyle=theme.party[i%theme.party.length];c.beginPath();c.moveTo(sx-dx,sy-dy);c.lineTo(sx+dx,sy+dy);c.stroke();
    }
    // piped rosettes along the bottom
    var n=Math.round(w/46),r=w/n/2;
    for(i=0;i<n;i++){
      var cx=(i+.5)*r*2,cy=h-r*.8;
      c.fillStyle='rgba('+theme.shade+',.22)';c.beginPath();c.arc(cx,cy+2,r+1,0,6.283);c.fill();
      c.fillStyle='rgb('+theme.cover[1]+')';c.beginPath();c.arc(cx,cy,r,0,6.283);c.fill();
      c.beginPath();
      for(k=0;k<=40;k++){var t=k/40,q=t*11,d=r*.85*(1-t);c.lineTo(cx+Math.cos(q)*d,cy+Math.sin(q)*d)}
      c.strokeStyle='rgba('+theme.shade+',.4)';c.lineWidth=2;c.stroke();
    }
  },

  // Balloons float up behind falling confetti. x and y run from 0 to 1 across the screen
  drift:{
    count:74,
    make:function(i,rnd){
      return i<10
        ?{balloon:true,c:i,x:(i+rnd(.1,.9))/10,y:rnd(0,1.2),r:rnd(16,30),s:rnd(.5,1),p:rnd(0,6.28)}
        :{c:i,x:rnd(0,1),y:rnd(0,1),r:rnd(3,5.5),s:rnd(.4,1),p:rnd(0,6.28)};
    },
    move:function(f,t,rnd){
      if(f.balloon){
        f.y-=f.s*.0012;f.x+=Math.sin(t/1800+f.p)*.0002;
        if(f.y<-.2){f.y=1.15;f.x=rnd(0,1)}
      }else{
        f.y+=f.s*.0022;f.x+=Math.sin(t/900+f.p)*.0005;
        if(f.y>1.02){f.y=-.02;f.x=rnd(0,1)}
      }
    },
    draw:function(c,f,W,H,theme,t){
      var x=f.x*W,y=f.y*H,r=f.r,color=theme.party[f.c%theme.party.length];
      if(!f.balloon){
        c.save();c.translate(x,y);c.rotate(f.p+t/900*f.s);c.scale(1,Math.cos(t/350+f.p));
        c.globalAlpha=.85;c.fillStyle=color;c.fillRect(-r,-r*.5,r*2,r);c.restore();return;
      }
      var sway=Math.sin(t/900+f.p)*r*.3;
      c.globalAlpha=.5;c.strokeStyle=color;c.lineWidth=1.2;
      c.beginPath();c.moveTo(x,y+r*1.3);c.quadraticCurveTo(x+sway,y+r*2.2,x-sway*.6,y+r*3.2);c.stroke();
      c.globalAlpha=.85;c.fillStyle=color;
      c.beginPath();c.ellipse(x,y,r,r*1.2,0,0,6.283);c.fill();
      c.beginPath();c.moveTo(x,y+r*1.12);c.lineTo(x-r*.18,y+r*1.38);c.lineTo(x+r*.18,y+r*1.38);c.fill();
      c.globalAlpha=.4;c.fillStyle='#fff';
      c.beginPath();c.ellipse(x-r*.38,y-r*.5,r*.16,r*.3,.5,0,6.283);c.fill();
    }
  }
};
