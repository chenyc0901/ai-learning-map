const UNITS=[
 {id:'math',no:'00',t:'AI 必備數學'},
 {id:'ml',no:'01',t:'Machine Learning'},
 {id:'dl',no:'02',t:'Deep Learning'},
 {id:'context',no:'03',t:'Context Engineering'},
 {id:'rag',no:'04',t:'LLM & RAG'},
 {id:'agentic',no:'05',t:'AI Agent'},
 {id:'ts',no:'06',t:'TypeScript'},
 {id:'system',no:'07',t:'Full Stack AI'},
 {id:'git',no:'08',t:'Git & GitHub'},
 {id:'docker',no:'09',t:'Docker'},
 {id:'medai',no:'10',t:'Medical AI'}];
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
  $$('pre',main).forEach(p=>{if(p.classList.contains('out'))return;const b=document.createElement('button');b.className='copy';b.textContent='複製';b.onclick=()=>{const t=p.querySelector('code').innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='已複製';setTimeout(()=>b.textContent='複製',1200)}).catch(()=>{b.textContent='請手動選取'})};p.append(b)});
  const i=UNITS.findIndex(u=>u.id===cur),pn=document.createElement('div');pn.className='pn';
  const a=(u,l)=>u?`<a href="${u.id}.html"><small>${l}</small>${u.no} ${u.t}</a>`:`<a href="index.html"><small>${l}</small>回首頁</a>`;
  pn.innerHTML=a(UNITS[i-1],'← 上一單元')+a(UNITS[i+1],'下一單元 →');main.append(pn);
})();

/* generic stepper: <div class="stepper"><script type="application/json">[{on:[0],t:"html"}]</script> */
$$('.stepper').forEach(w=>{
  const steps=JSON.parse($('script',w).textContent),nodes=$$('.node',w),txt=$('.stxt',w),nx=$('.next',w),rs=$('.reset',w),ct=$('.cnt',w);let i=-1;
  const show=()=>{nodes.forEach((n,k)=>n.classList.toggle('on',i>=0&&steps[i].on.includes(k)));txt.innerHTML=i<0?'按「下一步」開始。':steps[i].t;ct.textContent=i<0?'':`步驟 ${i+1} / ${steps.length}`;nx.disabled=i>=steps.length-1};
  nx.onclick=()=>{i++;show()};rs.onclick=()=>{i=-1;show()};show();
});

/* annotated code: <div class="anno"><script type="application/json">[["code","note"],...]</script><div class="acode"></div><div class="stxt"></div></div> */
$$('.anno').forEach(w=>{
  const rows=JSON.parse($('script',w).textContent),box=$('.acode',w),txt=$('.stxt',w);
  box.innerHTML=rows.map((r,i)=>`<div class="aline${r[1]?' has':''}" data-i="${i}"><span class="ano">${r[1]?'●':''}</span><code>${esc(r[0])||' '}</code></div>`).join('');
  const sel=i=>{$$('.aline',box).forEach(l=>l.classList.toggle('on',+l.dataset.i===i));txt.innerHTML=`<code>${esc(rows[i][0].trim())}</code><br>${esc(rows[i][1])}`};
  $$('.aline.has',box).forEach(l=>l.onclick=()=>sel(+l.dataset.i));
  const first=rows.findIndex(r=>r[1]);if(first>=0)sel(first);
});
