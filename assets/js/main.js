
function filterCards(inputId, cardClass){
  var q=document.getElementById(inputId); if(!q) return;
  q.addEventListener('input',function(){
    var v=q.value.toLowerCase();
    document.querySelectorAll('.'+cardClass).forEach(function(c){
      c.style.display=c.textContent.toLowerCase().includes(v)?'':'none';
    });
  });
}
document.addEventListener('DOMContentLoaded',function(){
  filterCards('search','fcard');
  document.querySelectorAll('.chip').forEach(function(ch){
    ch.addEventListener('click',function(){
      document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on')});
      ch.classList.add('on');
      var t=ch.dataset.topic;
      document.querySelectorAll('.fcard').forEach(function(c){
        c.style.display=(t==='all'||c.dataset.topic===t)?'':'none';
      });
    });
  });
});

document.addEventListener('DOMContentLoaded',function(){
  var rail=document.getElementById('rail'); if(!rail) return;
  var cards=[].slice.call(rail.querySelectorAll('.rail-card'));
  function paint(){
    var mid=rail.scrollLeft+rail.clientWidth/2;
    cards.forEach(function(c){
      var center=c.offsetLeft+c.offsetWidth/2;
      var d=(center-mid)/c.offsetWidth;
      var r=Math.max(-1.4,Math.min(1.4,d));
      c.style.transform='rotateY('+(-r*34)+'deg) scale('+(1-Math.min(.16,Math.abs(r)*.13))+') translateZ('+(-Math.abs(r)*90)+'px)';
      c.style.opacity=String(1-Math.min(.45,Math.abs(r)*.34));
      c.style.zIndex=String(100-Math.round(Math.abs(r)*10));
    });
  }
  rail.addEventListener('scroll',function(){requestAnimationFrame(paint);},{passive:true});
  window.addEventListener('resize',paint);
  function go(dir){
    var w=cards[0].offsetWidth+26;
    rail.scrollBy({left:dir*w,behavior:'smooth'});
  }
  var prev=document.getElementById('rail-prev'), next=document.getElementById('rail-next');
  if(prev)prev.addEventListener('click',function(){go(-1);});
  if(next)next.addEventListener('click',function(){go(1);});
  var down=false,startX=0,startL=0,moved=false;
  rail.addEventListener('pointerdown',function(e){down=true;moved=false;startX=e.clientX;startL=rail.scrollLeft;});
  rail.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-startX;if(Math.abs(dx)>6)moved=true;rail.scrollLeft=startL-dx;});
  ['pointerup','pointercancel','pointerleave'].forEach(function(ev){rail.addEventListener(ev,function(){down=false;});});
  cards.forEach(function(c){
    c.addEventListener('click',function(e){
      if(moved||e.target.closest('a'))return;
      var mid=rail.scrollLeft+rail.clientWidth/2;
      var center=c.offsetLeft+c.offsetWidth/2;
      if(Math.abs(center-mid)>c.offsetWidth*.45){
        rail.scrollTo({left:center-rail.clientWidth/2,behavior:'smooth'});
      }else{
        c.classList.toggle('flipped');
      }
    });
  });
  // start on today's card
  var t=rail.querySelector('[data-today="1"]')||cards[cards.length-1];
  if(t){rail.scrollLeft=t.offsetLeft+t.offsetWidth/2-rail.clientWidth/2;}
  paint();
});
