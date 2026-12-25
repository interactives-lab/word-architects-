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
 /* check-ins (pre, mid, post). They sit in the same order the site unlocks them. */
 if(!window.WA_CONFIG||window.WA_CONFIG.checks!==false){ var ix=function(id){ for(var i=0;i<out.length;i++)if(out[i].id===id)return i; return -1; };
  out.splice(0,0,{id:"t01",kind:"t",n:1,title:"Before you build",bases:"25 questions · not for marks",world:0});
  out.splice(ix("b15")+1,0,{id:"t02",kind:"t",n:2,title:"Halfway",bases:"25 questions · not for marks",world:1});
  out.splice(ix("f30"),0,{id:"t03",kind:"t",n:3,title:"At the end",bases:"25 questions · not for marks",world:3}); }
 /* Level 2: Sentence Architects (more Blueprints are added as they are built) */
 var S2=[["The Sorting Yard","Nouns"],["The Sorting Yard: Night Shift","Adjectives"],["The Sorting Yard: Storm Watch","Verbs"],["The Sorting Yard: First Light","Adverbs"],["The Sorting Yard: Snow Day","Conjunctions"],["The Sorting Yard: Clear Skies","Prepositions"],["The Sorting Yard: Northern Lights","Interjections"],["The Sorting Yard: Golden Hour","Subject and object pronouns"],["The Sorting Yard: Harbour Fog","Possessive and reflexive pronouns"],["The Sorting Yard: Meteor Shower","Relative and demonstrative pronouns"],["The Sorting Yard: After the Rain","Pronouns and antecedents"],["The Sorting Yard: Last Light","Pronoun shifts"],["The Sorting Yard: The Big Shift","Unit 1 review: every part of speech","u01"],["Nightspire","Phrases",null,1]], W2=[[1,12,"THE SORTING YARD","Unit 1: parts of speech. Send every word to the container for the job it does."],[13,19,"NIGHTSPIRE","Unit 2: sentence basics. Climb the spire. Only a complete sentence breaks a seal."]], out2=[];
 for(var k=0,bn=0;k<S2.length;k++){ if(S2[k][2])out2.push({id:S2[k][2],kind:"u",n:"\u2605",title:S2[k][0],bases:S2[k][1],world:S2[k][3]||0}); else { bn++; out2.push({id:"s"+p2(bn),kind:"s",n:bn,title:S2[k][0],bases:S2[k][1],world:S2[k][3]||0}); } }
 return {list:out,worlds:W,list2:out2,worlds2:W2};
})();
