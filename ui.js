// Interacciones compartidas: inclinación 3D ligera y entrada escalonada
(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.MA = {
    tilt(root){
      if (reduce) return;
      (root||document).querySelectorAll('[data-tilt]').forEach(el=>{
        el.style.transformStyle='preserve-3d';
        el.addEventListener('mousemove',e=>{
          const r=el.getBoundingClientRect();
          const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
          el.style.transform=`perspective(900px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg) translateY(-4px)`;
        });
        el.addEventListener('mouseleave',()=>{el.style.transform='';});
      });
    },
    stagger(sel,step=60){
      document.querySelectorAll(sel).forEach((el,i)=>{
        el.classList.add('reveal');el.style.animationDelay=(i*step)+'ms';
        el.addEventListener('animationend',function h(ev){if(ev.animationName!=='rv')return;el.classList.remove('reveal');el.style.animationDelay='';el.removeEventListener('animationend',h);});
      });
    }
  };
})();
