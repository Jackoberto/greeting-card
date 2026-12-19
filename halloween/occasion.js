/* Halloween: a dusty, cobwebbed window, with bats and embers. Page colors are in themes.css.
   Theme names are stored in card links, so never rename or remove one. The first is the default. */
window.OCCASION={
  text:{
    heading:'Make a Halloween card',
    intro:'Write your note, then send the link. Whoever opens it wipes the cobwebs off a window to read it.',
    title:'Happy Halloween!',
    message:'Wishing you a night of good scares, better costumes and far too much candy. Save me the chocolate ones.',
    hint:'Wipe the cobwebs to open your card',
    clear:'Clear all the cobwebs'
  },

  // swatch: frame and glass in the picker; cover: top and bottom of the dust; web: spiders and web shadows; bulbs: pumpkin lights
  themes:{
    haunted:{label:'Haunted night',swatch:['#6a4d9c','#ff9a3c'],cover:['196,186,212','222,215,232'],web:'67,48,107',bat:'126,94,178',ember:'255,160,80',bulbs:['#ff8c2e','#b07cf0','#ffb84d']},
    pumpkin:{label:'Pumpkin patch',swatch:['#e8792a','#64290c'],cover:['236,208,178','250,232,210'],web:'110,50,16',bat:'206,104,44',ember:'255,200,90',bulbs:['#ff8c2e','#ffc23d','#f25c1f']},
    brew:{label:"Witch's brew",swatch:['#7a4fb0','#8fd43a'],cover:['198,218,188','225,237,215'],web:'36,85,44',bat:'96,160,86',ember:'182,240,74',bulbs:['#a8e63a','#b07cf0','#ff8c2e']},
    candy:{label:'Candy corn',swatch:['#d9731a','#fff0c9'],cover:['255,205,140','255,226,180'],web:'107,52,20',bat:'107,52,20',ember:'255,250,235',bulbs:['#f26a1b','#ffc21a','#fff6e0']}
  },

  // A little jack-o'-lantern hanging from the wire at x,y
  light:function(x,y,color){
    var cy=y+8;
    return '<rect x="'+(x-1.5)+'" y="'+(y-3)+'" width="3" height="6"/>'+
      '<ellipse cx="'+x+'" cy="'+cy+'" rx="8.5" ry="7" fill="'+color+'"/>'+
      '<path d="M'+(x-5)+' '+(cy-.5)+'l2-3.5 2 3.5zM'+(x+1)+' '+(cy-.5)+'l2-3.5 2 3.5zM'+(x-5)+' '+(cy+1.5)+'q5 2 10 0q-5 6-10 0z" style="fill:#2a1208;stroke:none"/>';
  },

  // Dust, cobwebs and a few spiders
  drawCover:function(c,w,h,theme,rnd){
    function web(cx,cy,size,from,to,spokes){
      var full=to-from>6.2,n=full?spokes:spokes-1,step=(to-from)/n,tilt=full?rnd(0,1):0,i,r;
      function at(i,d){var a=from+tilt+i*step;return [cx+Math.cos(a)*d,cy+Math.sin(a)*d]}
      c.beginPath();
      for(i=0;i<spokes;i++){var e=at(i,size);c.moveTo(cx,cy);c.lineTo(e[0],e[1])}
      for(r=.16;r<1;r+=.15)for(i=0;i<n;i++){
        var a=at(i,size*r),m=at(i+.5,size*r*.82),b=at(i+1,size*r);
        c.moveTo(a[0],a[1]);c.quadraticCurveTo(m[0],m[1],b[0],b[1]);
      }
      c.strokeStyle='rgba('+theme.web+',.22)';c.lineWidth=2.6;c.stroke();
      c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.2;c.stroke();
    }
    function spider(x,y,r){
      c.strokeStyle=c.fillStyle='rgba('+theme.web+',.85)';c.lineWidth=1.2;
      c.beginPath();c.moveTo(x,0);c.lineTo(x,y-r);
      for(var i=0;i<4;i++)[-1,1].forEach(function(s){
        var dy=(i-1.5)*r*.55;
        c.moveTo(x,y+dy*.4);c.quadraticCurveTo(x+s*r*1.5,y+dy-r*.8,x+s*r*2.1,y+dy+r*.5);
      });
      c.stroke();
      c.beginPath();c.arc(x,y,r,0,6.283);c.arc(x,y+r*1.1,r*.6,0,6.283);c.fill();
    }
    for(var i=0;i<900;i++){
      c.fillStyle=i%3?'rgba(255,255,255,'+rnd(.15,.5)+')':'rgba('+theme.web+','+rnd(.05,.2)+')';
      c.beginPath();c.arc(rnd(0,w),rnd(0,h),rnd(.4,1.8),0,6.283);c.fill();
    }
    web(0,h,w*.55,-Math.PI/2,0,6);
    web(w,h,w*.42,-Math.PI,-Math.PI/2,5);
    web(w*rnd(.38,.62),h*.2,w*.24,0,Math.PI*2,9);
    web(w*rnd(.75,.85),h*rnd(.36,.42),w*.15,0,Math.PI*2,8);
    spider(w*rnd(.2,.3),h*rnd(.3,.36),7);
    spider(w*rnd(.74,.8),h*rnd(.2,.25),5);
  },

  // Bats first, then rising embers. x and y run from 0 to 1 across the screen
  drift:{
    count:60,
    make:function(i,rnd){
      return i<9
        ?{bat:true,x:rnd(0,1),y:rnd(.04,.8),r:rnd(9,20),s:rnd(.5,1.2)*(i%2?1:-1),p:rnd(0,6.28)}
        :{x:rnd(0,1),y:rnd(0,1),r:rnd(.8,2.4),s:rnd(.25,.9),p:rnd(0,6.28)};
    },
    move:function(f,t,rnd){
      if(f.bat){
        f.x+=f.s*.0012;
        if(f.x>1.1||f.x<-.1){f.x=f.s>0?-.1:1.1;f.y=rnd(.04,.8)}
      }else{
        f.y-=f.s*.0016;f.x+=Math.sin(t/1200+f.p)*.0004;
        if(f.y<-.02){f.y=1.02;f.x=rnd(0,1)}
      }
    },
    draw:function(c,f,W,H,theme,t){
      var x=f.x*W,y=f.y*H,r=f.r;
      if(!f.bat){
        c.globalAlpha=.45+.35*Math.sin(t/400+f.p);c.fillStyle='rgb('+theme.ember+')';
        c.beginPath();c.arc(x,y,r,0,6.283);c.fill();return;
      }
      y+=Math.sin(t/700+f.p)*12;
      var tip=-r*.5*Math.sin(t/110+f.p); // wing tips go up and down
      c.globalAlpha=.8;c.fillStyle='rgb('+theme.bat+')';
      c.beginPath();c.moveTo(x,y+r*.45);
      [1,-1].forEach(function(s){
        c.moveTo(x,y+r*.45);
        c.quadraticCurveTo(x+s*r*.3,y+r*.1,x+s*r*.6,y+r*.35+tip*.3);
        c.quadraticCurveTo(x+s*r*.85,y+tip*.6,x+s*r*1.4,y+tip+r*.15);
        c.quadraticCurveTo(x+s*r*.9,y-r*.6+tip*.6,x+s*r*.2,y-r*.15);
        c.lineTo(x+s*r*.16,y-r*.5);c.lineTo(x,y-r*.25);
      });
      c.fill();
    }
  }
};
