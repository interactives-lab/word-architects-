/* Word Architects: student number, progress recording and menu link. No login. No names. */
(function(){
  var CFG=window.WA_CONFIG||{}, origSet=Storage.prototype.setItem;
  var game=(location.pathname.match(/\/play\/([a-z]\d+)\//)||[])[1]||"menu";
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function put(k,v){ try{ origSet.call(localStorage,k,v); }catch(e){} }
  var action=null, field=null, mm=String(CFG.form||"").match(/forms\/d\/e\/([\w-]+)\/viewform[^#]*?[?&](entry\.\d+)=/);
  if(mm){ action="https://docs.google.com/forms/d/e/"+mm[1]+"/formResponse"; field=mm[2]; }
  var snap={}; try{ snap=JSON.parse(get("wa-passport")||"{}"); }catch(e){}
  var t0=Date.now(), items={}, dirty={}, nDirty=0, started=0, lastDone=0;
  function student(){ return get("wa-student")||""; }
  function clean(s){ return String(s==null?"":s).replace(/<[^>]*>/g,"").replace(/[|;~\n\r]/g," ").replace(/\s+/g," ").trim().slice(0,96); }
  function send(type,payload,who){ var st=who||student(); if(!action||!st)return false;
    var line=["WA1",st,game,type,Math.round((Date.now()-t0)/1000),payload||""].join("|");
    try{ var body=new URLSearchParams(); body.append(field,line); if(navigator.sendBeacon&&navigator.sendBeacon(action,body))return true; fetch(action,{method:"POST",mode:"no-cors",body:body,keepalive:true}); return true; }catch(e){ return false; } }
  function flush(){ if(!nDirty)return; var parts=[], k; for(k in dirty){ var r=items[k]; parts.push(k+"~"+r.f+"~"+r.w+"~"+r.d); } dirty={}; nDirty=0; while(parts.length)send("ans",parts.splice(0,8).join(";")); }
  function begin(){ if(started||!student())return; started=1; if(game!=="menu")send("start",""); }
  /* shared devices: each player number keeps its own badges and saved games */
  function swap(old,nw){ try{ var keep={}, i, k, keys=[]; for(i=0;i<localStorage.length;i++)keys.push(localStorage.key(i)); keys.forEach(function(k){ if(k==="wa-student"||k==="wa-music"||k==="wa-sound"||k.indexOf("wa-store-")===0)return; keep[k]=localStorage.getItem(k); localStorage.removeItem(k); });
    put("wa-store-"+old,JSON.stringify(keep)); var inb=JSON.parse(get("wa-store-"+nw)||"{}"); for(k in inb)put(k,inb[k]); snap={}; try{ snap=JSON.parse(get("wa-passport")||"{}"); }catch(e){} }catch(e){} }
  var WAT=window.WAT={ game:game, connected:!!action, student:student,
    setStudent:function(n){ n=String(n); var old=student(); if(old&&old!==n)swap(old,n); put("wa-student",n); started=0; begin(); bar(); },
    /* item = what was asked; ok = was this try right? The first try for each item is what the teacher sees. */
    ans:function(item,ok){ try{ var k=clean(item); if(!k)return; var r=items[k]||(items[k]={f:null,w:0,d:0}); if(r.f===null)r.f=ok?1:0; if(ok)r.d=1; else r.w++; if(!dirty[k]){ dirty[k]=1; nDirty++; } if(nDirty>=6)flush(); }catch(e){} },
    done:function(){ try{ if(Date.now()-lastDone<60000)return; lastDone=Date.now(); flush(); var d=JSON.parse(get("wa-done")||"{}"); d[game]=(d[game]||0)+1; put("wa-done",JSON.stringify(d)); send("done",""); }catch(e){} },
    key:function(o,fb){ if(o==null)return fb||"item"; if(typeof o==="string")return o; var f=["word","q","def","label","w","clue","name"],i; for(i=0;i<f.length;i++)if(typeof o[f[i]]==="string"&&o[f[i]])return o[f[i]]; return (fb||"Choice")+(o.i!=null?" "+(o.i+1):""); },
    test:function(){ return send("test","Test row from the teacher page","TEST"); },
    flush:flush, items:items };
  /* passport updates (score and badges) are picked up automatically */
  Storage.prototype.setItem=function(k,v){ origSet.apply(this,arguments); try{ if(k==="wa-passport"){ var p=JSON.parse(v), id; for(id in p){ var a=p[id], b=snap[id]||{}; if(a.score!==b.score||a.badges!==b.badges){ send("pass",id+"~"+(a.score||0)+"~"+(a.badges||0)); } } snap=p; } }catch(e){} };
  addEventListener("pagehide",flush); document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="hidden")flush(); });
  /* small bar: back to the menu, and who is playing */
  var barEl=null;
  function bar(){ if(game==="menu")return; if(!barEl){ barEl=document.createElement("div"); barEl.style.cssText="position:fixed;left:50%;bottom:3px;transform:translateX(-50%);z-index:9998;font:600 11px Poppins,Arial,sans-serif;color:rgba(255,255,255,.72);background:rgba(8,12,28,.55);border-radius:10px;padding:3px 10px;white-space:nowrap"; document.body.appendChild(barEl); }
    barEl.innerHTML='<a href="../../index.html" style="color:#FFC629;text-decoration:none">&#9666; All games</a>'+(student()?' &nbsp;·&nbsp; Player '+clean(student()):''); }
  function ask(){ if(student()||CFG.askNumber===false)return; var o=document.createElement("div"); o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(6,10,26,.86);display:flex;align-items:center;justify-content:center;font-family:Poppins,Arial,sans-serif";
    o.innerHTML='<div style="background:#fff;border-radius:18px;padding:26px 30px;max-width:380px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5)"><div style="font:400 30px Anton,Impact,sans-serif;color:#12335E;letter-spacing:1px">WHO IS PLAYING?</div><div style="font-size:14px;color:#3a4656;margin:8px 0 14px">Type the number your teacher gave you.</div><input id="waNum" inputmode="numeric" maxlength="3" style="width:120px;font:400 34px Anton,Impact,sans-serif;text-align:center;border:2px solid #12335E;border-radius:12px;padding:6px;color:#12335E"><div><button id="waGo" style="margin-top:14px;font:400 18px Anton,Impact,sans-serif;letter-spacing:1px;background:#FFC629;color:#1B2430;border:0;border-radius:10px;padding:10px 26px;cursor:pointer">START</button></div><div id="waErr" style="font-size:12px;color:#c0392b;min-height:16px;margin-top:6px"></div></div>';
    document.body.appendChild(o); var inp=o.querySelector("#waNum"); setTimeout(function(){ inp.focus(); },50);
    function go(){ var v=inp.value.trim(); if(!/^\d{1,3}$/.test(v)||+v<1){ o.querySelector("#waErr").textContent="Type a number, like 7 or 21."; return; } WAT.setStudent(String(+v)); o.remove(); }
    o.querySelector("#waGo").onclick=go; inp.addEventListener("keydown",function(e){ e.stopPropagation(); if(e.key==="Enter")go(); }); inp.addEventListener("keyup",function(e){ e.stopPropagation(); }); }
  function ready(){ if(game!=="menu"){ ask(); bar(); } begin(); }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready); else ready();
})();
