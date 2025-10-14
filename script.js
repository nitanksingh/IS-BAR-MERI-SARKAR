let count = 0;
const counter = document.getElementById('voteCounter');
const banner = document.getElementById('victoryBanner');
const victorySound = document.getElementById('victorySound');
const replayBtn = document.getElementById('replayBtn');

function triggerVictory(){
  banner.style.display='flex';
  victorySound.play();
  for(let i=0;i<100;i++){
    const conf = document.createElement('div');
    conf.className='confetti';
    document.body.appendChild(conf);
    conf.style.left=Math.random()*100+'%';
    conf.style.top='-10px';
    conf.style.background=['#ff9933','#ffffff','#138808','#ff2d95','#ff0044'][Math.floor(Math.random()*5)];
    conf.animate([{transform:`translateY(0)`},{transform:`translateY(100vh)`}],
    {duration:3000+Math.random()*2000,iterations:1});
    setTimeout(()=>conf.remove(),4000);
  }
}

setInterval(()=>{
  count += Math.floor(Math.random()*20)+5;
  counter.textContent='Votes Counted: '+count.toLocaleString();
  if(count>=2000 && banner.style.display!=='flex'){
    triggerVictory();
  }
},800);

replayBtn.addEventListener('click',()=>{triggerVictory();});
