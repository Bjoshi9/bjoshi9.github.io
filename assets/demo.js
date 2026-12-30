
(function(){
 var grid=document.getElementById('sprint-grid'); if(!grid) return;
 var msg=document.getElementById('demo-msg'), findEl=document.getElementById('find-next'),
     timeEl=document.getElementById('demo-time'), bestEl=document.getElementById('demo-best'),
     shareBtn=document.getElementById('share-time');
 var next=1,start=null,timer=null,playing=false,finished=false,lastTime=null;
 var best=localStorage.getItem('sprint30-best');
 if(best) bestEl.textContent=Number(best).toFixed(2)+'s';
 function fmt(ms){return (ms/1000).toFixed(2)+'s';}
 function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
 function stop(){playing=false;if(timer)clearInterval(timer);timer=null;}
 function build(){
   stop();next=1;start=null;finished=false;lastTime=null;grid.innerHTML='';
   findEl.textContent='1';timeEl.textContent='0.00s';
   msg.textContent='Ready? Tap 1 to start the clock. My best is 17.81s.';
   if(shareBtn)shareBtn.style.display='none';
   shuffle(Array.from({length:30},function(_,i){return i+1;})).forEach(function(n){
     var b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-label','Number '+n);
     b.onclick=function(){tap(n,b);};grid.appendChild(b);
   });
 }
 function tap(n,b){
   if(finished||b.classList.contains('done'))return;
   if(!playing){
     if(n!==1){msg.textContent='Find 1 first. The clock has not started, your dignity is safe.';return;}
     playing=true;start=Date.now();
     timer=setInterval(function(){
       var el=Date.now()-start;timeEl.textContent=fmt(el);
       if(el>=30000){stop();finished=true;msg.textContent='Time up at '+next+'. So close. One more try?';}
     },31);
   }
   if(n!==next){
     b.classList.add('wrong');stop();finished=true;
     msg.textContent='Ouch. You tapped '+n+'. You needed '+next+'. One more try?';return;
   }
   b.classList.add('done');next++;
   if(next>30){
     var el=Date.now()-start;stop();finished=true;lastTime=el/1000;timeEl.textContent=fmt(el);
     msg.textContent='You cleared 1 to 30 in '+fmt(el)+'. Screenshot it, send it to a friend, make them suffer too.';
     if(!best||lastTime<Number(best)){best=lastTime;localStorage.setItem('sprint30-best',best);bestEl.textContent=fmt(el);}
     if(shareBtn)shareBtn.style.display='inline-block';
   } else {findEl.textContent=next;msg.textContent='Find '+next+'.';}
 }
 document.getElementById('demo-restart').onclick=build;
 if(shareBtn)shareBtn.onclick=function(){
   var text='I cleared Sprint 30 in '+lastTime.toFixed(2)+'s on Brain Rusher 60. Brijesh best is 17.81s. Your turn: https://bjoshi9.github.io';
   if(navigator.share){navigator.share({title:'Sprint 30',text:text,url:'https://bjoshi9.github.io'});}
   else if(navigator.clipboard){navigator.clipboard.writeText(text);shareBtn.textContent='Copied. Send it to a friend';}
 };
 var d=document.getElementById('today-date');
 if(d)d.textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 build();
})();
