/* Christmas lock: the arcade opens for everyone at 10 a.m. Eastern on Dec 25, 2026.
   Cindy can preview on any device by opening the site once with ?peek=cindy (undo with ?peek=off). */
(function(){
  /* A page left open overnight (or a home-screen app) still thinks it is yesterday. Reload the daily games when the date has changed. */
  if(/\/(words|five|globe|garden|dirt)\.html$/.test(location.pathname)){
    var born=new Date().toDateString(),fresh=function(){if(!document.hidden&&new Date().toDateString()!==born)location.reload()};
    document.addEventListener('visibilitychange',fresh);addEventListener('pageshow',fresh);addEventListener('focus',fresh);
  }
  var OPEN=Date.UTC(2026,11,25,15,0,0);
  try{
    var q=location.search;
    if(/[?&]peek=cindy\b/.test(q))localStorage.setItem('arcadePeek','1');
    if(/[?&]peek=off\b/.test(q))localStorage.removeItem('arcadePeek');
    if(localStorage.getItem('arcadePeek')==='1')return;
  }catch(e){}
  if(Date.now()>=OPEN)return;
  var p=location.pathname, home=/\/(index\.html)?$/.test(p);
  if(!home){location.replace('./');return}
  document.documentElement.classList.add('locked');
  window.ARCADE_OPEN=OPEN;
})();
