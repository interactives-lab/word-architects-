/* list of every game, in classroom order */
window.WA_GAMES=(function(){
 var B=["struct","tract, vinc","mob, mot, mov","brev, cede","celer, gress","avi, memor","aqua, mar, pug","act, aud","juven, vent","cogn, termin","scribe, script","capt, tact","dict, rupt","pose, posit","fract, frag","anim, cred, equ","duct, vol","vers, vert","loqu, nomin","manu, scrib, vor","annu, enni, later","tempor, ver","dur, viv","claim, equ, voc","cumul, lumin","nov, voc","clude, herbi, vor","form, son, tort","spect, vis","miss, mit, sect"];
 var T=["Tower Up","Tug of Words","Metro Dash","Go or Yield","Pick Up the Pace","Memory Nest","Deep Dive","Encore!","Convene!","Last Stop","Paper Trail","First Contact","Eruption Watch","Opening Night","Icebreaker","Wild Canopy","Aqueduct","Clockwork","Aurora Ridge","The Scriptorium","The Perennial Garden","The Hourglass Temple","The Evergreen Keep","The Echo Terraces","The Lantern Above the Clouds","Sunset Coast","Jungle Canyon","Neon City","Mirage Canyon","Starlight Final"];
 var R=["Grid City","Grid City","Grid City","Grid City","Skybridge","Lantern Isles","Pearl Reef","Dune Rider","Moon Base","Moonrise Gardens","The Lantern Caverns","The Clockwork Harbour","Storm Pass","Coral Deep","Ember Ridge"];
 var W=[[1,9,"THE WORKSHOP","Card games. Build floors, pull ropes and fill seats."],[10,19,"BLUEPRINT RUN","Run, jump and open gates by building words."],[20,25,"BLUEPRINT MAZE","Quiet puzzle worlds. Find the path."],[26,30,"BLUEPRINT GRAND PRIX","Race five rivals. Every gate is a word part."]];
 var out=[], p2=function(n){ return (n<10?"0":"")+n; };
 for(var n=1;n<=30;n++){ var w=0; while(n>W[w][1])w++; out.push({id:"b"+p2(n),kind:"b",n:n,title:T[n-1],bases:B[n-1],world:w});
  if(n%2===0){ var r=n/2; out.push({id:"r"+p2(r),kind:"r",n:r,title:R[r-1],bases:"Review of Blueprints "+(n-1)+" and "+n,world:w,span:(n-1)+"–"+n}); } }
 out.push({id:"f30",kind:"f",n:31,title:"The Last Blueprint",bases:"All thirty Blueprints",world:4});
 return {list:out,worlds:W};
})();
