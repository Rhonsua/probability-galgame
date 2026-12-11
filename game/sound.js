/* Original, quiet piano-like ostinato. Starts only after a tap. */
window.Score=(()=>{
 let ctx,bus,timer,step=0,enabled=false,scene='day',volume=.33;
 const scores={day:[[62,66,69,73],[59,62,66,69],[55,59,62,66],[57,62,64,69]],
 night:[[59,62,66,69],[55,59,62,66],[62,66,69,73],[57,61,64,69]],
 snow:[[62,66,69,74],[61,64,69,73],[59,62,66,71],[55,59,62,69]]};
 function note(n,d,g){if(!ctx||ctx.state!=='running')return;const at=ctx.currentTime,o=ctx.createOscillator(),a=ctx.createGain();o.type='sine';o.frequency.value=440*Math.pow(2,(n-69)/12);a.gain.setValueAtTime(.00001,at);a.gain.exponentialRampToValueAtTime(g,at+.02);a.gain.exponentialRampToValueAtTime(.00001,at+d);o.connect(a);a.connect(bus);o.start(at);o.stop(at+d+.04);}
 function tick(){if(!enabled||document.hidden)return;const ch=scores[scene][Math.floor(step/8)%4],p=[1,2,3,2,1,3,2,0][step%8];if(step%8===0)note(ch[0]-12,2.8,.18);if(step%8!==6)note(ch[p]+(step%8===5?12:0),1.65,.15);step++;}
 function start(){try{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();bus=ctx.createGain();bus.connect(ctx.destination);}ctx.resume().catch(()=>{});bus.gain.value=volume*.48;if(!enabled){enabled=true;tick();timer=setInterval(tick,520);}}catch{}}
 function stop(){enabled=false;clearInterval(timer);if(bus)bus.gain.value=0;}
 return {start,stop,scene:(s)=>{scene=s==='night'?'night':s==='snow'?'snow':'day';},volume:v=>{volume=v;if(enabled&&bus)bus.gain.value=v*.48;}};
})();
