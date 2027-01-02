/* Word Architects: student number, progress recording and menu link. No login. No names. */
(function(){
  var CFG=window.WA_CONFIG||{}, origSet=Storage.prototype.setItem;
  var game=window.WA_GAME||(location.pathname.match(/\/play\/([a-z]\d+)\//)||[])[1]||"menu";
  var HOME=window.WA_GAME?"index.html":"../../index.html";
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
  /* ---- locking: a game opens when the one before it is finished ---- */
  var ORDER=(function(){ var o=[], p=function(n){ return (n<10?"0":"")+n; }, n; for(n=1;n<=30;n++){ o.push("b"+p(n)); if(n%2===0)o.push("r"+p(n/2)); } o.push("f30");
    /* check-ins: before Blueprint 1, after Blueprint 15, and before the finale (config: checks:false leaves them out) */
    if(CFG.checks!==false){ o.unshift("t01"); o.splice(o.indexOf("b15")+1,0,"t02"); o.splice(o.indexOf("f30"),0,"t03"); } return o; })();
  /* Level 2, Sentence Architects: its own order, unlocked on its own */
  var ORDER2=["s01","s02","s03","s04","s05","s06","s07","s08","s09","s10","s11","s12","u01","s13","s14","s15","s16","s17","s18","s19","u02","s20","s21","s22","s23","u03","s24","s25","s26","s27","s28","s29","u04","s30","s31","s32","u05","s33","s34","s35","s36","s37","u06","s38"];
  if(CFG.checks!==false){ ORDER2.unshift("k01"); ORDER2.splice(ORDER2.indexOf("u02")+1,0,"k02"); ORDER2.push("k03"); } ORDER2.push("f38");
  /* Level 3, Paragraph Architects */
  var ORDER3=["p01","p02","p03","p04","p05","q01","p06","p07","p08","p09","p10","q02","p11","p12","p13","p14","p15","q03","p16","p17","p18","p19","p20","q04"];
  if(CFG.checks!==false){ ORDER3.unshift("c01"); ORDER3.splice(ORDER3.indexOf("q02")+1,0,"c02"); ORDER3.push("c03"); } ORDER3.push("f20");
  var ORDER4=["e01","e02","e03","e04","e05","v01","e06","e07","e08","e09","e10","v02","e11","e12","e13","e14","e15","v03","e16","e17","e18","e19","e20","v04"];
  if(CFG.checks!==false){ ORDER4.unshift("d01"); ORDER4.splice(ORDER4.indexOf("v02")+1,0,"d02"); ORDER4.push("d03"); } ORDER4.push("f40");
  function ordOf(id){ return ORDER4.indexOf(id)>=0?ORDER4:ORDER3.indexOf(id)>=0?ORDER3:ORDER2.indexOf(id)>=0?ORDER2:ORDER; }
  function bpOf(id){ if(id[0]==="t")return id==="t01"?0:id==="t02"?15.5:30.5; return id==="f30"?31:id[0]==="r"?+id.slice(1)*2:+id.slice(1); }
  function isTeacher(){ var t=CFG.teachers||[99], s=student(), i; for(i=0;i<t.length;i++)if(String(t[i])===s)return true; return /[?&]teacher/.test(location.search); }
  function doneMap(){ try{ return JSON.parse(get("wa-done")||"{}"); }catch(e){ return {}; } }
  function unlocked(id){ var O=ordOf(id), i=O.indexOf(id); if(i<=0||CFG.lock===false||isTeacher())return true; if(O===ORDER&&bpOf(id)<=(+CFG.openUpTo||0))return true; if(O===ORDER2&&id[0]==="s"&&+id.slice(1)<=(+CFG.openUpTo2||0))return true; if(O===ORDER3&&id[0]==="p"&&+id.slice(1)<=(+CFG.openUpTo3||0))return true; if(O===ORDER4&&id[0]==="e"&&+id.slice(1)<=(+CFG.openUpTo4||0))return true; var d=doneMap(); if(id==="u01"&&d["s10"])return true; return !!(d[id]||d[O[i-1]]); }
  /* ---- progress follows the player number to any device (reads the published results sheet) ---- */
  var RES=String(CFG.results||"");
  /* new class: clear every player's saved progress on this device (the player number and sound settings stay) */
  function wipe(){ try{ var keys=[], i; for(i=0;i<localStorage.length;i++)keys.push(localStorage.key(i)); keys.forEach(function(k){ if(k==="wa-student"||k==="wa-music"||k==="wa-sound"||k==="wa-reset")return; if(k.indexOf("wa-")===0)localStorage.removeItem(k); }); snap={}; }catch(e){} }
  function sync(cb,force){ var st=student(), fin=function(ok){ if(cb)try{ cb(ok); }catch(e){} };
    if(!RES||!st||!/^https:\/\/docs\.google\.com\//.test(RES))return fin(false);
    var stamp=0; try{ stamp=+sessionStorage.getItem("wa-sync-"+st)||0; }catch(e){}
    if(!force&&Date.now()-stamp<120000)return fin(true);
    var done=false, timer=setTimeout(function(){ if(!done){ done=true; fin(false); } },7000);
    fetch(RES+(RES.indexOf("?")<0?"?":"&")+"t="+Math.floor(Date.now()/60000),{cache:"no-store"}).then(function(r){ return r.ok?r.text():Promise.reject(); }).then(function(txt){
      var rr=/WA1\|RESET\|menu\|done\|[0-9]+\|([a-z0-9]+)/g, rm, rid="", cut=0; while((rm=rr.exec(txt))){ rid=rm[1]; cut=rr.lastIndex; }
      if(rid!==(get("wa-reset")||"")){ wipe(); put("wa-reset",rid); }
      txt=txt.slice(cut);
      var re=/WA1\|([0-9]+)\|([a-z][0-9]+)\|(done|pass)\|[0-9]+\|([^"\r\n]*)/g, m, d=doneMap(), p={}, ch=false; try{ p=JSON.parse(get("wa-passport")||"{}"); }catch(e){}
      while((m=re.exec(txt))){ if(m[1]!==st)continue; if(m[3]==="done"){ if(!d[m[2]]){ d[m[2]]=1; ch=true; } } else { var a=m[4].split("~"), id=a[0], sc=+a[1]||0, bd=+a[2]||0, o=p[id]||(p[id]={game:"",badges:0,score:0,unit:""}); if(sc>(o.score||0)){ o.score=sc; ch=true; } if(bd>(o.badges||0)){ o.badges=bd; ch=true; } } }
      if(ch){ put("wa-done",JSON.stringify(d)); put("wa-passport",JSON.stringify(p)); snap=p; }
      try{ sessionStorage.setItem("wa-sync-"+st,String(Date.now())); }catch(e){}
      if(!done){ done=true; clearTimeout(timer); fin(true); } }).catch(function(){ if(!done){ done=true; clearTimeout(timer); fin(false); } }); }
  var WAT=window.WAT={ sync:sync, roams:!!RES, order:ORDER, unlocked:unlocked, order2:ORDER2, order3:ORDER3, order4:ORDER4, before:function(id){ var O=ordOf(id), i=O.indexOf(id); return i>0?O[i-1]:null; }, isTeacher:isTeacher, game:game, connected:!!action, student:student,
    setStudent:function(n){ n=String(n); var old=student(); if(old&&old!==n)swap(old,n); put("wa-student",n); started=0; begin(); bar(); },
    /* item = what was asked; ok = was this try right? The first try for each item is what the teacher sees. */
    ans:function(item,ok){ try{ var k=clean(item); if(!k)return; var r=items[k]||(items[k]={f:null,w:0,d:0}); if(r.f===null)r.f=ok?1:0; if(ok)r.d=1; else r.w++; if(!dirty[k]){ dirty[k]=1; nDirty++; } if(nDirty>=6)flush(); }catch(e){} },
    done:function(){ try{ if(Date.now()-lastDone<60000)return; lastDone=Date.now(); flush(); var d=JSON.parse(get("wa-done")||"{}"); d[game]=(d[game]||0)+1; put("wa-done",JSON.stringify(d)); send("done",""); setTimeout(home,2600); }catch(e){} },
    key:function(o,fb){ if(o==null)return fb||"item"; if(typeof o==="string")return o; var f=["word","q","def","label","w","clue","name"],i; for(i=0;i<f.length;i++)if(typeof o[f[i]]==="string"&&o[f[i]])return o[f[i]]; return (fb||"Choice")+(o.i!=null?" "+(o.i+1):""); },
    test:function(){ return send("test","Test row from the teacher page","TEST"); },
    newClass:function(){ var id=Date.now().toString(36); if(!send("done",id,"RESET"))return ""; wipe(); put("wa-reset",id); try{ var ks=[], i; for(i=0;i<sessionStorage.length;i++)ks.push(sessionStorage.key(i)); ks.forEach(function(k){ if(k.indexOf("wa-sync-")===0)sessionStorage.removeItem(k); }); }catch(e){} return id; },
    /* teacher page: record a paper check-in for one student (unlocks the next game for that number) */
    sendAs:function(who,g,type,payload){ if(!action||!/^\d{1,3}$/.test(String(who))||!/^[a-z]\d+$/.test(String(g)))return false; var line=["WA1",String(+who),g,type,0,payload||""].join("|"); try{ var body=new URLSearchParams(); body.append(field,line); fetch(action,{method:"POST",mode:"no-cors",body:body,keepalive:true}); return true; }catch(e){ return false; } },
    clean:clean,
    teacherOk:function(n){ var t=CFG.teachers||[99], i; for(i=0;i<t.length;i++)if(String(t[i])===String(n))return true; return false; },
    flush:flush, items:items };
  /* passport updates (score and badges) are picked up automatically */
  Storage.prototype.setItem=function(k,v){ origSet.apply(this,arguments); try{ if(k==="wa-passport"){ var p=JSON.parse(v), id; for(id in p){ var a=p[id], b=snap[id]||{}; if(a.score!==b.score||a.badges!==b.badges){ send("pass",id+"~"+(a.score||0)+"~"+(a.badges||0)); } } snap=p; } }catch(e){} };
  addEventListener("pagehide",flush); document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="hidden")flush(); });
  /* small bar: back to the menu, and who is playing */
  var barEl=null;
  function bar(){ if(game==="menu")return; if(!barEl){ barEl=document.createElement("div"); barEl.style.cssText="position:fixed;left:50%;bottom:3px;transform:translateX(-50%);z-index:9998;font:600 12.5px Poppins,Arial,sans-serif;color:rgba(255,255,255,.85);background:rgba(8,12,28,.78);border-radius:12px;padding:5px 14px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.35)"; document.body.appendChild(barEl); }
    barEl.innerHTML='<a href="'+HOME+'" style="color:#FFC629;text-decoration:none">&#8962; Home: all games</a>'+(student()?' &nbsp;·&nbsp; Player '+clean(student()):''); }
  var homeEl=null;
  function home(){ if(game==="menu"||homeEl)return; if(!document.getElementById("waKf")){ var st=document.createElement("style"); st.id="waKf"; st.textContent="@keyframes waPop{0%{transform:translateY(40px);opacity:0}100%{transform:translateY(0);opacity:1}}@keyframes waPulse{0%,100%{box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 0 rgba(255,198,41,.7)}50%{box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 14px rgba(255,198,41,0)}}"; document.head.appendChild(st); }
    homeEl=document.createElement("a"); homeEl.href=HOME; homeEl.innerHTML="&#10003; FINISHED! &nbsp; BACK TO ALL GAMES &#9656;"; homeEl.style.cssText="position:fixed;right:18px;bottom:18px;z-index:10000;font:400 21px Anton,Impact,sans-serif;letter-spacing:1.5px;background:#FFC629;color:#1B2430;text-decoration:none;border-radius:16px;padding:14px 28px;white-space:nowrap;animation:waPop .5s ease-out both,waPulse 1.8s ease-in-out .5s infinite"; document.body.appendChild(homeEl); if(barEl)barEl.style.display="none"; }
  function ask(){ if(student()||CFG.askNumber===false)return; var o=document.createElement("div"); o.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(6,10,26,.86);display:flex;align-items:center;justify-content:center;font-family:Poppins,Arial,sans-serif";
    o.innerHTML='<div style="background:#fff;border-radius:18px;padding:26px 30px;max-width:380px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5)"><div style="font:400 30px Anton,Impact,sans-serif;color:#12335E;letter-spacing:1px">WHO IS PLAYING?</div><div style="font-size:14px;color:#3a4656;margin:8px 0 14px">Type the number your teacher gave you.</div><input id="waNum" inputmode="numeric" maxlength="3" style="width:120px;font:400 34px Anton,Impact,sans-serif;text-align:center;border:2px solid #12335E;border-radius:12px;padding:6px;color:#12335E"><div><button id="waGo" style="margin-top:14px;font:400 18px Anton,Impact,sans-serif;letter-spacing:1px;background:#FFC629;color:#1B2430;border:0;border-radius:10px;padding:10px 26px;cursor:pointer">START</button></div><div id="waErr" style="font-size:12px;color:#c0392b;min-height:16px;margin-top:6px"></div></div>';
    document.body.appendChild(o); var inp=o.querySelector("#waNum"); setTimeout(function(){ inp.focus(); },50);
    function go(){ var v=inp.value.trim(); if(!/^\d{1,3}$/.test(v)||+v<1){ o.querySelector("#waErr").textContent="Type a number, like 7 or 21."; return; } WAT.setStudent(String(+v)); o.remove(); sync(function(){ if(!unlocked(game))location.replace(HOME+"?locked="+game); },true); }
    o.querySelector("#waGo").onclick=go; inp.addEventListener("keydown",function(e){ e.stopPropagation(); if(e.key==="Enter")go(); }); inp.addEventListener("keyup",function(e){ e.stopPropagation(); }); }
  function ready(){ if(game!=="menu"&&student()&&!unlocked(game)){ sync(function(){ if(!unlocked(game))location.replace(HOME+"?locked="+game); },true); } if(game!=="menu"){ ask(); bar(); } begin(); }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready); else ready();
})();
