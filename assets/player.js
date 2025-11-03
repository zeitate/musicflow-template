/**
 * MusicFlow Embedded Player
 * - Minimal, no external libs
 * - Supports: play/pause, prev/next, seek, volume, shuffle, repeat
 * Replace track URLs and metadata in `window.MUSICFLOW_TRACKS`
 */
(function(){
  const tracks = (window.MUSICFLOW_TRACKS = window.MUSICFLOW_TRACKS || [
    { id:'t1', title:'Neon Skyline', artist:'MusicFlow', cover:'https://images.unsplash.com/photo-1520975618311-44a2b91555f2?q=80&w=1000&auto=format&fit=crop', url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration:0 },
    { id:'t2', title:'Midnight Echoes', artist:'MusicFlow', cover:'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop', url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration:0 },
    { id:'t3', title:'Lunar Drift', artist:'MusicFlow', cover:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1000&auto=format&fit=crop', url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration:0 }
  ]);

  // elements
  const audio = new Audio();
  audio.preload = 'metadata';
  let index = 0;
  let repeat = 'off'; // 'off' | 'one' | 'all'
  let shuffle = false;
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  function setTrack(i){
    index = i;
    const t = tracks[index];
    if(!t) return;
    audio.src = t.url;
    $('.js-cover')?.setAttribute('src', t.cover);
    $('.js-title') && ($('.js-title').textContent = t.title);
    $('.js-artist') && ($('.js-artist').textContent = t.artist);
    $$('.js-track').forEach(el => el.classList.toggle('active', el.dataset.id===t.id));
  }

  function play(){ audio.play(); $('.js-play')?.classList.add('playing'); }
  function pause(){ audio.pause(); $('.js-play')?.classList.remove('playing'); }
  function toggle(){ audio.paused ? play() : pause(); }
  function next(){
    if(shuffle){ index = Math.floor(Math.random() * tracks.length); }
    else { index = (index + 1) % tracks.length; }
    setTrack(index); play();
  }
  function prev(){
    index = (index - 1 + tracks.length) % tracks.length;
    setTrack(index); play();
  }
  function fmt(sec){
    if(isNaN(sec)) return '0:00';
    const m = Math.floor(sec/60); const s = Math.floor(sec%60);
    return m + ':' + String(s).padStart(2,'0');
  }

  // wire controls
  document.addEventListener('click', (e)=>{
    if(e.target.closest('.js-play')) toggle();
    if(e.target.closest('.js-next')) next();
    if(e.target.closest('.js-prev')) prev();
    if(e.target.closest('.js-shuffle')){
      shuffle = !shuffle;
      e.target.closest('.js-shuffle').classList.toggle('active', shuffle);
    }
    if(e.target.closest('.js-repeat')){
      repeat = repeat==='off' ? 'all' : repeat==='all' ? 'one' : 'off';
      const label = repeat==='off' ? 'Repeat: Off' : repeat==='all' ? 'Repeat: All' : 'Repeat: One';
      e.target.closest('.js-repeat').setAttribute('data-mode', repeat);
      e.target.closest('.js-repeat').title = label;
    }
    const sel = e.target.closest('[data-jump]');
    if(sel){
      const id = sel.getAttribute('data-jump');
      const i = tracks.findIndex(x=>x.id===id);
      if(i>-1){ setTrack(i); play(); }
    }
  });

  const seek = $('.js-seek');
  const cur = $('.js-cur');
  const dur = $('.js-dur');
  const vol = $('.js-vol');

  seek && seek.addEventListener('input', () => {
    if(audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  });
  vol && vol.addEventListener('input', () => {
    audio.volume = vol.value;
  });

  audio.addEventListener('timeupdate', () => {
    cur && (cur.textContent = fmt(audio.currentTime));
    if(seek && audio.duration){
      seek.value = (audio.currentTime / audio.duration) * 100;
    }
  });
  audio.addEventListener('loadedmetadata', () => {
    dur && (dur.textContent = fmt(audio.duration));
  });
  audio.addEventListener('ended', () => {
    if(repeat==='one'){ setTrack(index); play(); return; }
    if(repeat==='all' || shuffle){ next(); return; }
    // off: stop at end of list
    if(index < tracks.length - 1){ next(); } else { pause(); audio.currentTime = 0; }
  });

  // init
  setTrack(0);
  // auto-wire track list buttons
  $$('.js-track [data-play]').forEach(btn => btn.addEventListener('click', (e)=>{
    const id = btn.closest('.js-track')?.dataset.id;
    const i = tracks.findIndex(x=>x.id===id);
    if(i>-1){ setTrack(i); play(); }
  }));
})();
