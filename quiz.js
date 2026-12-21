
(function(){
const D = window.QUIZ, root = document.getElementById('quiz');
const KEYS = ['أ','ب','ج','د'];
let i = 0, firstTry = 0, tries = 0;
function save(o){try{localStorage.setItem('fz_q'+D.id, JSON.stringify(o));}catch(e){}}
function shuffle(a){for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]];}return a;}
function bar(){const b=document.getElementById('pbar');b.innerHTML='';D.stages.forEach((_,k)=>{const e=document.createElement('i');if(k<i)e.className='done';else if(k===i)e.className='cur';b.appendChild(e);});}
function stage(){
  bar();
  const S = D.stages[i]; tries = 0;
  const c = document.createElement('section'); c.className='card stage';
  c.innerHTML = '<div class="sn">المرحلة '+(i+1)+' من '+D.stages.length+'</div><div class="q">'+S.q+'</div><div class="opts"></div><div class="fbw"></div>';
  const box = c.querySelector('.opts'), fbw = c.querySelector('.fbw');
  const order = shuffle(S.opts.map((o,k)=>k));
  order.forEach((k,pos)=>{
    const b = document.createElement('button'); b.type='button'; b.className='opt';
    b.innerHTML = '<span class="k">'+KEYS[pos]+'</span><span class="t">'+S.opts[k].h+'</span>';
    b.onclick = ()=>{
      tries++;
      if(k===S.ok){
        b.classList.add('ok'); box.querySelectorAll('.opt').forEach(x=>x.disabled=true);
        if(tries===1) firstTry++;
        fbw.innerHTML = '<div class="fb ok"><b>✔ '+(tries===1?'أحسنت! إجابة صحيحة من أول محاولة.':'صحيح.')+'</b>'+S.why+'</div>';
        const nx = document.createElement('div'); nx.className='row';
        const bt = document.createElement('button'); bt.className='btn pri'; bt.type='button';
        bt.textContent = (i < D.stages.length-1) ? 'المرحلة التالية ←' : 'أنهِ نقطة التفتيش ←';
        bt.onclick = ()=>{ nx.remove(); i++; if(i<D.stages.length) stage(); else finish(); };
        nx.appendChild(bt); fbw.appendChild(nx); bt.focus({preventScroll:true});
      } else {
        b.classList.add('bad'); b.disabled = true;
        fbw.innerHTML = '<div class="fb bad"><b>✘ ليست هذه الإجابة.</b>'+(S.opts[k].f||'')+'<br>حاول مرة أخرى.</div>';
      }
    };
    box.appendChild(b);
  });
  root.appendChild(c);
  if(i>0) c.scrollIntoView({behavior:'smooth',block:'start'});
}
function finish(){
  bar(); document.querySelectorAll('#pbar i').forEach(e=>e.className='done');
  const n = D.stages.length, r = firstTry/n, st = r===1?3:(r>=0.6?2:1);
  save({done:true, score:firstTry, total:n});
  const c = document.createElement('section'); c.className='card done-card';
  const msg = st===3 ? 'ممتاز! أنت جاهز للمحطة التالية.' : (st===2 ? 'جيد جدًّا. راجع المراحل التي أخطأت فيها ثم أعد المحاولة.' : 'لا بأس، ارجع إلى الأمثلة المحلولة في الكتاب ثم أعد المحاولة.');
  c.innerHTML = '<div class="stars">'+'★'.repeat(st)+'<span style="color:#DCE5EB">'+'★'.repeat(3-st)+'</span></div>'
    + '<h2 style="margin:6px 0">أنهيت نقطة التفتيش '+D.id+'</h2><p>إجابات صحيحة من أول محاولة: <b>'+firstTry+' من '+n+'</b></p><p>'+msg+'</p>'
    + '<div class="row" style="justify-content:center"><a class="btn sec" href="">أعد المحاولة</a><a class="btn pri" href="./">كل نقاط التفتيش</a></div>';
  root.appendChild(c); c.scrollIntoView({behavior:'smooth',block:'start'});
}
stage();
})();
