// ======================================================
// CYBER SECURITY ACADEMY PRO
// sound.js
// ======================================================

// ==========================
// AUDIO SYSTEM (WebAudio synth placeholders)
// ==========================

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let _ctx = null;

function getCtx(){
  if(!_ctx){
    _ctx = new AudioCtx();
  }
  return _ctx;
}

const freqMap = {
  click: 880,
  correct: 660,
  wrong: 220,
  level: 1100,
  win: 1320,
  login: 880
};

function playSound(type){
  try{
    const ctx = getCtx();
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freqMap[type] || 440;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.25, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.18);
  }catch(e){
    // fallback no-op
  }
}


// ==========================
// BUTTON SOUND
// ==========================

document.addEventListener('click', function(e){
  if(e && e.target && e.target.tagName === 'BUTTON'){
    playSound('click');
  }
});
