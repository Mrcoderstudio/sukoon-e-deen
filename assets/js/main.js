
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
