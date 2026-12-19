/* Christmas: a frosted window and falling snow. Page colors are in themes.css.
   Theme names are stored in card links, so never rename or remove one. The first is the default. */
window.OCCASION={
  text:{
    heading:'Make a Christmas card',
    intro:'Write your note, then send the link. Whoever opens it wipes the frost off a window to read it.',
    title:'Merry Christmas!',
    message:"Wishing you a cozy, snowy and slightly lazy holiday. Thank you for a great year. Can't wait to see you soon.",
    hint:'Wipe the frost to open your card',
    clear:'Clear all the frost'
  },

  // swatch: frame and glass in the picker; cover: top and bottom of the frost; snow: flakes; bulbs: garland lights
  themes:{
    night:{label:'Winter night',swatch:['#3b4d8a','#ffb347'],cover:['205,228,255','236,246,255'],snow:'255,255,255',bulbs:['#ff6b6b','#ffd166','#7bdff2','#80ed99','#ffb347']},
    evergreen:{label:'Evergreen',swatch:['#8f2b2b','#17573a'],cover:['214,240,224','240,250,243'],snow:'255,255,255',bulbs:['#ff5a4f','#ffd166','#fff4d6']},
    gingerbread:{label:'Gingerbread',swatch:['#f7ead9','#6e3c20'],cover:['255,236,216','255,250,243'],snow:'255,243,226',bulbs:['#ff7d9c','#8fe3c0','#fff3e2','#ffd166']},
    snowday:{label:'Snow day',swatch:['#3f6d96','#eaf5ff'],cover:['178,212,240','208,230,248'],snow:'255,255,255',bulbs:['#d93a45','#2f9e63','#f0a020','#2f7fd0']}
  },

  // One garland light, as SVG, hanging from the wire at x,y
  light:function(x,y,color){
    return '<rect x="'+(x-2)+'" y="'+(y-3)+'" width="4" height="5"/><ellipse cx="'+x+'" cy="'+(y+8)+'" rx="5" ry="7" fill="'+color+'"/>';
  },

  // Speckles and snow crystals on top of the plain frost
  drawCover:function(c,w,h,theme,rnd){
    var i,k;
    for(i=0;i<1100;i++){
      c.fillStyle='rgba(255,255,255,'+rnd(.2,.7)+')';
      c.beginPath();c.arc(rnd(0,w),rnd(0,h),rnd(.4,2),0,6.283);c.fill();
    }
    c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.lineCap='round';
    for(i=0;i<16;i++){
      var cx=rnd(0,w),cy=rnd(0,h),len=rnd(14,44),a0=rnd(0,1);
      for(k=0;k<6;k++){
        var a=a0+k*Math.PI/3;
        c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*len,cy+Math.sin(a)*len);c.stroke();
        var bx=cx+Math.cos(a)*len*.6,by=cy+Math.sin(a)*len*.6;
        c.beginPath();c.moveTo(bx,by);c.lineTo(bx+Math.cos(a+.7)*len*.35,by+Math.sin(a+.7)*len*.35);
        c.moveTo(bx,by);c.lineTo(bx+Math.cos(a-.7)*len*.35,by+Math.sin(a-.7)*len*.35);c.stroke();
      }
    }
  },

  // Snow. x and y run from 0 to 1 across the screen
  drift:{
    count:130,
    make:function(i,rnd){return {x:rnd(0,1),y:rnd(0,1),r:rnd(.8,3.2),s:rnd(.25,.9),p:rnd(0,6.28)}},
    move:function(f,t){
      f.y+=f.s*.0016*(f.r+1);f.x+=Math.sin(t/1500+f.p)*.0003;
      if(f.y>1.02){f.y=-.02;f.x=Math.random()}
    },
    draw:function(c,f,W,H,theme){
      c.fillStyle='rgba('+theme.snow+',.85)';c.globalAlpha=Math.min(1,.35+f.r/4);
      c.beginPath();c.arc(((f.x%1+1)%1)*W,f.y*H,f.r,0,6.283);c.fill();
    }
  }
};
