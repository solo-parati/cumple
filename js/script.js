(function(){
  var gift=document.getElementById('gift'),ov=document.getElementById('ov'),cl=document.getElementById('close'),cv=document.getElementById('cv'),cx=cv.getContext('2d');
  var cols=['#f06fa4','#ff9cc4','#ffc94d','#9ad7ff','#b7f0c0','#c9a7ff'],parts=[],run=false;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){cv.width=innerWidth;cv.height=innerHeight}
  size();addEventListener('resize',size);
  function burst(n){
    if(reduce)return;
    for(var i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:-10-Math.random()*cv.height*.4,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:4+Math.random()*5,c:cols[i%cols.length],a:Math.random()*6,s:(Math.random()-.5)*.3});
    if(!run){run=true;requestAnimationFrame(tick)}
  }
  function tick(){
    cx.clearRect(0,0,cv.width,cv.height);
    parts=parts.filter(function(p){return p.y<cv.height+20});
    parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.a+=p.s;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);cx.restore()});
    if(parts.length)requestAnimationFrame(tick);else run=false;
  }
  for(var i=0;i<9;i++){
    var b=document.createElement('div');b.className='balloon';
    b.style.left=(5+i*11)+'%';b.style.background=cols[i%cols.length];
    b.style.animationDuration=(11+i%4*3)+'s';b.style.animationDelay=(-i*2)+'s';
    document.body.appendChild(b);
  }
  var fl=['🌸','🌷','🌺','🌼','🌹'];
  for(var j=0;j<16;j++){
    var p=document.createElement('div');p.className='petal';p.textContent=fl[j%fl.length];
    p.style.left=(j*6.5)+'%';p.style.fontSize=(16+j%4*5)+'px';
    p.style.setProperty('--dx',((j%2?1:-1)*(20+j%5*12))+'px');
    p.style.animationDuration=(9+j%5*2.5)+'s';p.style.animationDelay=(-j*1.3)+'s';
    document.body.appendChild(p);
  }
  gift.addEventListener('click',function(){
    gift.classList.add('shake');burst(140);
    setTimeout(function(){ov.classList.add('on');sl.scrollLeft=0;mark();gift.classList.remove('shake');cl.focus()},550);
  });
  var sl=document.getElementById('slides'),dots=document.querySelectorAll('.dot');
  function fit(i){
    var s=sl.children[1];
    if(i===1){s.style.alignSelf='flex-start';sl.style.flex='0 1 auto';sl.style.height=s.offsetHeight+'px'}
    else{s.style.alignSelf='';sl.style.flex='';sl.style.height=''}
  }
  function mark(){
    var i=Math.round(sl.scrollLeft/sl.clientWidth);
    dots.forEach(function(d,k){d.classList.toggle('on',k===i)});
    fit(i);
  }
  sl.addEventListener('scroll',mark);
  addEventListener('resize',mark);
  dots.forEach(function(d,k){d.addEventListener('click',function(){sl.scrollTo({left:k*sl.clientWidth,behavior:'smooth'})})});
  function shut(){ov.classList.remove('on');gift.focus();burst(60)}
  cl.addEventListener('click',shut);
  ov.addEventListener('click',function(e){if(e.target===ov)shut()});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('on'))shut()});
})();