
(function(){
document.querySelectorAll('.part').forEach(p=>{
  const steps = Array.from(p.querySelectorAll('.step')); let shown = 0;
  const hb = p.querySelector('.bh'), sb = p.querySelector('.bs'), ab = p.querySelector('.ba'), hint = p.querySelector('.hintbox');
  steps.forEach(s=>s.hidden=true); if(hint) hint.hidden=true;
  function upd(){ if(shown>=steps.length){ sb.hidden=true; ab.hidden=true; } else { sb.textContent = shown===0 ? 'أظهر الحلّ خطوة بخطوة' : 'الخطوة التالية ('+(shown+1)+'/'+steps.length+')'; ab.hidden = shown===0 || steps.length<2; } }
  if(hb) hb.onclick = ()=>{ hint.hidden = !hint.hidden; };
  sb.onclick = ()=>{ steps[shown].hidden=false; shown++; upd(); };
  ab.onclick = ()=>{ steps.forEach(s=>s.hidden=false); shown=steps.length; upd(); };
  upd();
});
try{localStorage.setItem('fz_e'+window.EXID, '1');}catch(e){}
})();
