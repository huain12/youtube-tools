
(function(){
"use strict";
var root=document.documentElement;
var saved=null; try{saved=localStorage.getItem("tc-theme");}catch(e){}
if(saved)root.setAttribute("data-theme",saved);
else if(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)root.setAttribute("data-theme","dark");
document.addEventListener("DOMContentLoaded",function(){
  var btn=document.getElementById("themeBtn");
  function label(){if(btn)btn.textContent=root.getAttribute("data-theme")==="dark"?"☀ Light":"☾ Dark";}
  label();
  if(btn)btn.addEventListener("click",function(){
    var next=root.getAttribute("data-theme")==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("tc-theme",next);}catch(e){}
    label();
  });
  /* remember recently used tool */
  var slug=document.body.getAttribute("data-tool");
  if(slug){try{
    var r=JSON.parse(localStorage.getItem("tc-recent")||"[]").filter(function(x){return x!==slug;});
    r.unshift(slug);localStorage.setItem("tc-recent",JSON.stringify(r.slice(0,3)));
  }catch(e){}}
  /* homepage search + recent */
  var search=document.getElementById("toolSearch");
  if(search){
    search.addEventListener("input",function(){
      var q=search.value.toLowerCase();
      document.querySelectorAll("[data-search]").forEach(function(card){
        card.classList.toggle("hidden",card.getAttribute("data-search").indexOf(q)===-1);
      });
      var none=document.getElementById("noResults");
      if(none)none.classList.toggle("hidden",!!document.querySelector("[data-search]:not(.hidden)"));
    });
  }
  var recentBox=document.getElementById("recentTools");
  if(recentBox){try{
    var rec=JSON.parse(localStorage.getItem("tc-recent")||"[]");
    if(rec.length){
      recentBox.querySelector(".recent-list").innerHTML=rec.map(function(s){
        var el=document.querySelector('[data-slug="'+s+'"] h3');
        return el?'<li><a href="'+s+'.html">'+el.textContent+"</a></li>":"";
      }).join("");
      recentBox.classList.remove("hidden");
    }
  }catch(e){}}
  function copyText(text,btnEl){
    function done(){if(btnEl){var o=btnEl.textContent;btnEl.textContent="Copied ✓";setTimeout(function(){btnEl.textContent=o;},1600);}}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){fallback();});
    else fallback();
    function fallback(){var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();
      try{document.execCommand("copy");}catch(e){}ta.remove();done();}
  }
  window.tcCopy=copyText;
  document.querySelectorAll("[data-copy-target]").forEach(function(b){
    b.addEventListener("click",function(){
      var t=document.getElementById(b.getAttribute("data-copy-target"));
      if(t)copyText(t.value||t.textContent,b);
    });
  });
});
})();
