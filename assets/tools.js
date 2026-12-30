
(function(root){
"use strict";
function parseYouTubeId(input){
  if(!input) return null;
  var s=String(input).trim();
  if(/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  var patterns=[
    /(?:youtube\.com|youtube-nocookie\.com)\/(?:watch\?[^#]*\bv=|shorts\/|live\/|embed\/|v\/|clip\/)([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /[?&]v=([A-Za-z0-9_-]{11})/
  ];
  for(var i=0;i<patterns.length;i++){var m=s.match(patterns[i]);if(m)return m[1];}
  return null;
}
function thumbnailUrls(id){
  var base="https://i.ytimg.com/vi/"+id+"/";
  return [
    {key:"maxres",label:"Maxres HD",size:"1280 × 720",url:base+"maxresdefault.jpg"},
    {key:"sd",label:"SD",size:"640 × 480",url:base+"sddefault.jpg"},
    {key:"hq",label:"HQ",size:"480 × 360",url:base+"hqdefault.jpg"},
    {key:"mq",label:"MQ",size:"320 × 180",url:base+"mqdefault.jpg"}
  ];
}
function cleanTopic(t){return String(t||"").trim().replace(/\s+/g," ").replace(/[.!?]+$/,"");}
function titleCase(s){return s.replace(/\b\w/g,function(c){return c.toUpperCase();});}
function words(t){return cleanTopic(t).toLowerCase().split(/[^a-z0-9]+/).filter(function(w){return w.length>2;});}
function generateTags(topic,extra){
  var t=cleanTopic(topic).toLowerCase(); if(!t) return [];
  var out=[],seen={};
  function add(tag){tag=String(tag).trim().toLowerCase().replace(/\s+/g," ");
    if(tag&&tag.length<=60&&!seen[tag]){seen[tag]=1;out.push(tag);}}
  (extra||"").split(",").forEach(add);
  add(t);
  ["how to "+t,t+" tutorial",t+" for beginners",t+" step by step",t+" guide",
   t+" tips",t+" explained","best "+t,t+" 2026","learn "+t,t+" full tutorial",
   t+" mistakes to avoid",t+" at home","easy "+t,t+" basics"].forEach(add);
  var w=words(t);
  if(w.length>1){add(w.join(" "));add(w.slice(0,2).join(" "));add(w[w.length-1]+" tutorial");}
  w.forEach(function(x){add(x);});
  /* trim to YouTube's 500-char limit (tags + separators) */
  var total=0,result=[];
  for(var i=0;i<out.length;i++){
    var cost=out[i].length+(result.length?2:0);
    if(total+cost>500) continue;
    total+=cost;result.push(out[i]);
  }
  return result;
}
function generateTitles(topic,style){
  var t=cleanTopic(topic); if(!t) return [];
  var T=titleCase(t), low=t.toLowerCase();
  var sets={
    tutorial:["How to "+T+" (Step by Step)","How to "+T+" for Beginners","The Easiest Way to "+T,
      T+": A Complete Beginner's Guide","How I "+titleCase(low.replace(/^how to /,""))+" — Full Tutorial",
      "Stop Struggling: How to "+T+" the Right Way"],
    list:["7 "+T+" Tips Nobody Tells You","5 Mistakes to Avoid With "+T,"10 "+T+" Ideas You Can Try Today",
      "3 Simple Ways to "+T,"9 "+T+" Tricks That Actually Work","6 Things I Wish I Knew About "+T],
    question:["Why Is Everyone Talking About "+T+"?","Is "+T+" Actually Worth It?",
      "What Happens When You Try "+T+"?","Can a Beginner Really "+T+"?",
      "Why Does "+T+" Work So Well?","Are You Doing "+T+" Wrong?"],
    story:["I Tried "+T+" for 30 Days — Here's What Happened","My First Attempt at "+T+" (Honest Results)",
      "I Built This With "+T+" and It Changed Everything","From Zero to Done: My "+T+" Journey",
      "Nobody Believed This "+T+" Would Work","I Almost Gave Up on "+T+" — Then This Happened"],
    bold:[T+" Like You've Never Seen It Before","This "+T+" Trick Changes Everything",
      "The "+T+" Nobody Expected","Watch This Before You Try "+T,
      T+" — The Result Speaks for Itself","You Won't Believe This "+T+" Transformation"]
  };
  return sets[style]||sets.tutorial;
}
function generateHashtags(topic,format){
  var w=words(topic); if(!w.length) return {topic:[],niche:[],format:[]};
  function tag(s){return "#"+s.replace(/[^a-z0-9]/g,"");}
  var joined=w.join("");
  var topicTags=[tag(joined)];
  if(w.length>1)topicTags.push(tag(w.slice(0,2).join("")));
  topicTags.push(tag(w[w.length-1]));
  var niche=[tag(w[0]+"tips"),tag(w[0]+"community"),"#howto","#tutorial","#learnontoutube".replace("ontoutube","onyoutube")];
  var fmt=format==="shorts"?["#shorts","#youtubeshorts","#shortsvideo"]:["#youtube","#newvideo","#watchnow"];
  function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i&&x.length>1;});}
  return {topic:uniq(topicTags),niche:uniq(niche),format:uniq(fmt)};
}
function generateDescription(opts){
  opts=opts||{};
  var t=cleanTopic(opts.topic); if(!t) return "";
  var details=cleanTopic(opts.details||"");
  var channel=cleanTopic(opts.channel||"");
  var tags=generateHashtags(t,"video");
  var hashLine=tags.topic.concat(tags.niche.slice(0,2)).slice(0,5).join(" ");
  var lines=[];
  lines.push(titleCase(t)+" — "+(details?details.charAt(0).toLowerCase()+details.slice(1):"everything you need to know, explained step by step")+".");
  lines.push("");
  lines.push("In this video we walk through "+t.toLowerCase()+" from start to finish, so you can follow along and get the same result. Watch till the end for the part most people miss.");
  lines.push("");
  lines.push("⏱ CHAPTERS");
  lines.push("0:00 Intro");
  lines.push("0:45 What you need");
  lines.push("2:00 Step by step");
  lines.push("5:30 Tips and common mistakes");
  lines.push("7:00 Final result");
  lines.push("(Replace these with your real timestamps.)");
  lines.push("");
  lines.push("🔗 LINKS MENTIONED");
  lines.push("Website: [your link here]");
  lines.push("Related video: [paste video link]");
  lines.push("Follow along: [your social link]");
  lines.push("");
  lines.push("If this helped you, subscribe"+(channel?" to "+channel:"")+" for a new video every week, and tell me in the comments what you want to see next.");
  lines.push("");
  lines.push(hashLine);
  return lines.join("\n");
}
var api={parseYouTubeId:parseYouTubeId,thumbnailUrls:thumbnailUrls,generateTags:generateTags,
  generateTitles:generateTitles,generateHashtags:generateHashtags,generateDescription:generateDescription,cleanTopic:cleanTopic};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.TubeCraft=api;
})(typeof window!=="undefined"?window:globalThis);
