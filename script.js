document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('wp-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='CHANNELING...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ SENT';b.style.boxShadow='0 0 25px rgba(34,211,238,.3)';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.boxShadow=''},3000)},1500)})}
    // Floating sigil fragments + ambient motes
    const cv=document.getElementById('quest-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const glyphs='◇◆△▽○●⬡⬢'.split('');
    const particles=[];for(let i=0;i<32;i++){const isGlyph=Math.random()>.75;particles.push({x:Math.random()*w,y:Math.random()*h,type:isGlyph?'glyph':'mote',char:glyphs[Math.floor(Math.random()*glyphs.length)],r:isGlyph?0:Math.random()*1.5+.5,size:isGlyph?Math.random()*8+6:0,o:Math.random()*(isGlyph?.06:.08)+(isGlyph?.01:.01),vx:(Math.random()-.5)*.1,vy:(Math.random()-.5)*.08,phase:Math.random()*Math.PI*2,rot:Math.random()*360,rotS:(Math.random()-.5)*.4,color:Math.random()>.7?'99,102,241':'34,211,238'})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.01;
    particles.forEach(p=>{p.x+=p.vx+Math.sin(t*1.2+p.phase)*.15;p.y+=p.vy+Math.cos(t+p.phase)*.12;p.rot+=p.rotS;
    if(p.x<-30)p.x=w+30;if(p.x>w+30)p.x=-30;if(p.y<-30)p.y=h+30;if(p.y>h+30)p.y=-30;
    const flicker=.5+.5*Math.sin(t*2+p.phase);
    if(p.type==='glyph'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);ctx.font=p.size+'px sans-serif';ctx.fillStyle=`rgba(${p.color},${p.o*flicker})`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.char,0,0);ctx.restore();
    ctx.beginPath();ctx.arc(p.x,p.y,p.size*.8,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*flicker*.08})`;ctx.fill()}else{
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*flicker,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*flicker})`;ctx.fill();
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*flicker*3,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*flicker*.12})`;ctx.fill()}});
    requestAnimationFrame(dr)}dr()}
});
