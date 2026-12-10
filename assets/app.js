const UNITS=[
 {id:'ml',no:'01',t:'Machine Learning',zh:'機器學習'},
 {id:'dl',no:'02',t:'Deep Learning',zh:'深度學習'},
 {id:'context',no:'03',t:'Context Engineering',zh:'脈絡工程'},
 {id:'rag',no:'04',t:'LLM & RAG',zh:'檢索增強知識庫'},
 {id:'agentic',no:'05',t:'AI Agent',zh:'代理式工作流'},
 {id:'system',no:'06',t:'Full Stack AI',zh:'系統設計與評估'},
 {id:'git',no:'07',t:'Git & GitHub',zh:'版本控制'},
 {id:'docker',no:'08',t:'Docker',zh:'容器化'},
 {id:'medai',no:'09',t:'Medical AI & MLOps',zh:'醫療 AI 與維運'}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return JSON.parse(localStorage.getItem('ailearn:'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('ailearn:'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cur=document.body.dataset.unit||'';

/* top nav + footer */
(function(){
  const top=document.createElement('div');top.className='top';
  top.innerHTML=`<div class="in"><a class="brand" href="index.html"><b>AI</b> 系統學習地圖</a><nav class="navl">${UNITS.map(u=>`<a href="${u.id}.html" class="${u.id===cur?'on':''}">${u.no} ${u.t}</a>`).join('')}</nav></div><div class="bar" id="bar"></div>`;
  document.body.prepend(top);
  const on=top.querySelector('.navl a.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
  const f=document.createElement('footer');
  f.innerHTML='AI 系統學習地圖 · 互動教材 · 內容查證日期 2026-12-10 · 技術變動快，版本與規格請以各頁「資料來源」的官方文件為準';
  document.body.append(f);
  addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'},{passive:true});
})();

/* lesson: toc, prev/next, copy */
(function(){
  const main=$('main.body');if(!main)return;
  const toc=$('.toc');const hs=$$('h2',main);
  hs.forEach((h,i)=>{if(!h.id)h.id='s'+(i+1)});
  if(toc){toc.innerHTML=hs.map(h=>`<a href="#${h.id}">${esc(h.childNodes[h.childNodes.length-1].textContent.trim())}</a>`).join('');
    const links=$$('a',toc);
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}}),{rootMargin:'-80px 0px -70% 0px'});
    hs.forEach(h=>io.observe(h));}
  $$('pre',main).forEach(p=>{const b=document.createElement('button');b.className='copy';b.textContent='複製';b.onclick=()=>{const t=p.querySelector('code').innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='已複製';setTimeout(()=>b.textContent='複製',1200)}).catch(()=>{b.textContent='請手動選取'})};p.append(b)});
  const i=UNITS.findIndex(u=>u.id===cur),pn=document.createElement('div');pn.className='pn';
  const a=(u,l)=>u?`<a href="${u.id}.html"><small>${l}</small>${u.no} ${u.t}</a>`:`<a href="index.html"><small>${l}</small>回首頁</a>`;
  pn.innerHTML=a(UNITS[i-1],'← 上一單元')+a(UNITS[i+1],'下一單元 →');main.append(pn);
})();

/* quiz */
(function(){
  const el=$('#quiz'),data=$('#quiz-data');if(!el||!data)return;
  const qs=JSON.parse(data.textContent);let right=0,ans=0;
  el.classList.add('quiz');
  qs.forEach((q,qi)=>{
    const d=document.createElement('div');d.className='qq';
    d.innerHTML=`<p>Q${qi+1}. ${esc(q.q)}</p>`+q.o.map((o,oi)=>[o,oi]).sort(()=>Math.random()-.5).map(([o,oi])=>`<button class="o" data-i="${oi}">${esc(o)}</button>`).join('')+`<div class="ex" hidden>${esc(q.e)}</div>`;
    $$('button',d).forEach(b=>b.onclick=()=>{
      const ok=+b.dataset.i===q.a;ans++;if(ok)right++;
      $$('button',d).forEach(x=>{x.disabled=true;if(+x.dataset.i===q.a)x.classList.add('y')});
      if(!ok)b.classList.add('x');
      const ex=$('.ex',d);ex.hidden=false;ex.textContent=(ok?'✔ 答對了。':'✘ 再想想。')+q.e;
      if(ans===qs.length){sc.textContent=`得分 ${right} / ${qs.length}`+(right===qs.length?'　全對！':'');store.set('quiz:'+cur,{right,total:qs.length})}
    });
    el.append(d)});
  const sc=document.createElement('div');sc.className='score';el.append(sc);
  const prev=store.get('quiz:'+cur);if(prev)sc.textContent=`上次得分 ${prev.right} / ${prev.total}（可重新作答）`;
})();

/* generic stepper: <div class="stepper"><script type="application/json">[{on:[0],t:"html"}]</script> */
$$('.stepper').forEach(w=>{
  const steps=JSON.parse($('script',w).textContent),nodes=$$('.node',w),txt=$('.stxt',w),nx=$('.next',w),rs=$('.reset',w),ct=$('.cnt',w);let i=-1;
  const show=()=>{nodes.forEach((n,k)=>n.classList.toggle('on',i>=0&&steps[i].on.includes(k)));txt.innerHTML=i<0?'按「下一步」開始。':steps[i].t;ct.textContent=i<0?'':`步驟 ${i+1} / ${steps.length}`;nx.disabled=i>=steps.length-1};
  nx.onclick=()=>{i++;show()};rs.onclick=()=>{i=-1;show()};show();
});

/* index badges */
$$('[data-badge]').forEach(b=>{const r=store.get('quiz:'+b.dataset.badge);if(r){b.innerHTML=`<span class="done">測驗 ${r.right}/${r.total}</span>`}});
