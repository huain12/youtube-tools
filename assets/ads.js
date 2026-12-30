/* TubeCraft Studio ad placements.
   10 banner slots per page (centered, in normal flow - never sticky,
   never covering tool buttons) + popunder + social bar.
   Units are the site owner's existing Adsterra units. */
(function(){
  var UNITS=[
    {key:'d90710f9bdbdefa067ce5533aef09953',w:320,h:50},
    {key:'be7ffe4332e1e87ba5976d1004d75a06',w:300,h:250},
    {key:'73de99ec7568f3a08118aeb1ed71efd3',w:468,h:60},
    {key:'3e3b26fb7e9cc0a75297592d825a96c0',w:160,h:600},
    {key:'6755d3ffc65410494851128eed08e20b',w:728,h:90}
  ];
  function fill(el,i){
    var u=UNITS[i%UNITS.length];
    /* On small screens prefer the 320x50 / 300x250 units */
    if(window.innerWidth<520 && u.w>320) u=UNITS[i%2];
    var label=document.createElement('div');label.className='ad-label';label.textContent='Advertisement';
    el.appendChild(label);
    queue.push({el:el,u:u});
  }
  var queue=[];
  function runQueue(){
    var item=queue.shift(); if(!item) return;
    window.atOptions={key:item.u.key,format:'iframe',height:item.u.h,width:item.u.w,params:{}};
    var s2=document.createElement('script');
    s2.src='https://www.highperformanceformat.com/'+item.u.key+'/invoke.js';
    s2.onload=s2.onerror=function(){setTimeout(runQueue,60);};
    item.el.appendChild(s2);
    setTimeout(function(){ if(queue.length && !s2.dataset.done){s2.dataset.done=1;runQueue();} },4000);
  }
  function init(){
    var slots=document.querySelectorAll('.ad-slot');
    slots.forEach(function(el,i){fill(el,i);});
    runQueue();
    /* Popunder + social bar (owner's existing units) */
    ['https://bauval.org/21/9258b3788e7aa8e4cb4f137ccf185dfb',
     'https://bauval.org/14/88e8881042755d8248bdf68f71172ccb'].forEach(function(src){
      var s=document.createElement('script');
      s.async=true;s.setAttribute('data-cfasync','false');s.src=src;
      document.body.appendChild(s);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
