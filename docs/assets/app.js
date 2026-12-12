'use strict';
(() => {
  const $ = (s, el=document) => el.querySelector(s);
  const all = (s, el=document) => [...el.querySelectorAll(s)];
  const html = document.documentElement;
  const toast = $('#toast');
  let timer;
  function hint(msg) {
    clearTimeout(timer);
    toast.textContent = msg;
    toast.classList.add('show');
    timer = setTimeout(() => toast.classList.remove('show'), 2100);
  }
  function load(key) {
    try { return localStorage.getItem('needs.'+key) } catch { return null }
  }
  function store(key,value) {
    try { localStorage.setItem('needs.'+key,value); return true }
    catch { hint('浏览器未允许保存，请检查隐私设置'); return false }
  }
  $('.theme').onclick = () => {
    const theme=html.dataset.theme==='dark' ? 'light' : 'dark';
    html.dataset.theme=theme;
    store('theme',theme);
  };
  window.addEventListener('pageshow',()=>{
    html.dataset.theme=load('theme')==='dark'?'dark':'light';
  });
  const menu=$('.menu'),nav=$('#nav');
  function showMenu(open) {
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  menu.onclick=()=>showMenu(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) showMenu(false) });
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && nav.classList.contains('open')) {showMenu(false); menu.focus()}
  });
  function saved() {
    try {
      const v=JSON.parse(load('saved'));
      if(Array.isArray(v))return new Set(v);
    } catch {}
    return new Set();
  }
  const save=$('[data-save]');
  if(save) {
    const id=save.dataset.save;
    const update=()=>{
      const on=saved().has(id);
      save.setAttribute('aria-pressed',String(on));
      save.title=on?'取消收藏':'收藏文章';
      save.setAttribute('aria-label',save.title);
    };
    save.onclick=()=>{
      const list=saved(), on=list.has(id);
      if(on)list.delete(id);else list.add(id);
      if(store('saved',JSON.stringify([...list])))hint(on?'已取消收藏':'已加入我的收藏');
      update();
    };
    update();
    window.addEventListener('pageshow',update);
    window.addEventListener('storage',update);
    $('#share').onclick=async()=>{
      const url=$('link[rel=canonical]').href;
      try { await navigator.clipboard.writeText(url);hint('已复制文章链接') }
      catch {
        const dialog=$('dialog'),input=$('dialog input');
        input.value=url; dialog.showModal();input.select();
        $('dialog button').onclick=()=>dialog.close();
      }
    };
    const parts=all('article section'), links=all('.toc a');
    function read() {
      const top=Math.max(window.scrollY,0);
      $('#progress').style.transform='scaleX('+Math.min(1,top/Math.max(1,html.scrollHeight-innerHeight))+')';
      let active=0;
      parts.forEach((s,i)=>{ if(s.getBoundingClientRect().top<150) active=i });
      links.forEach((s,i)=>s.classList.toggle('active',i===active));
    }
    read(); window.addEventListener('scroll',read,{passive:true});
  }
  const rail=$('.rail');
  if(rail) {
    const prev=$('.prev'), next=$('.next');
    function move(dir) {
      const cards=all('.stage',rail);
      const distance=cards[1].offsetLeft-cards[0].offsetLeft;
      rail.scrollBy({left:dir*distance,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    function flip(){
      prev.disabled=rail.scrollLeft<=2;
      next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
    }
    next.onclick=()=>move(1);prev.onclick=()=>move(-1);
    rail.addEventListener('scroll',flip,{passive:true});
    window.addEventListener('resize',flip);
    rail.addEventListener('click',e=>{
      const card=e.target.closest('.stage');
      if(card) {
        try { history.replaceState({stage:all('.stage',rail).indexOf(card)},'') } catch {}
      }
    });
    function restoreRail(){
      const card=all('.stage',rail)[history.state?.stage];
      if(card) {
        const b=card.getBoundingClientRect(),r=rail.getBoundingClientRect();
        if(b.right>r.right)rail.scrollLeft+=b.right-r.right+4;
        if(b.left<r.left)rail.scrollLeft-=r.left-b.left+4;
      }
      flip();
    }
    window.addEventListener('pageshow',restoreRail);
    restoreRail();
    const levels=all('.level'),panels=all('.need-panel');
    levels.forEach(b=>b.onclick=()=>{
      levels.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
      panels.forEach((panel,i)=>panel.hidden=i!==+b.dataset.level);
    });
    const homeLinks=all('nav a');
    const locate=()=>{
      const active=$('#needs').getBoundingClientRect().top<innerHeight*.55?3:
        $('#stages').getBoundingClientRect().top<innerHeight*.4?1:0;
      homeLinks.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
    };
    locate();window.addEventListener('scroll',locate,{passive:true});
  }
  const field=$('#search');
  if(field){
    const shelf=document.body.classList.contains('saved');
    const rows=all('.directory .row'), filters=all('select'),reset=$('#reset'),counter=$('#total');
    const simplify=t=>t.normalize('NFKC').toLowerCase().replace(/[\s“”‘’、，。！？：,.?!:「」—-]/g,'');
    const synonyms=[['职业迷茫','工作迷茫','转行','择业','入错行'],['退休','晚年','老年'],['上幼儿园','入园','幼儿园'],['分手','失恋','婚恋'],['长相','容貌','外貌'],['霸凌','欺凌','欺负','排挤','孤立'],['入学','上学'],['死亡','离世','去世'],['衰老','变老','老去'],['宝宝','婴儿','婴幼儿']];
    const keys=rows.map(r=>simplify(r.textContent+' '+r.dataset.terms));
    function filter(write=false) {
      const bookmarks=saved();
      const params=new URLSearchParams();
      const q=field.value.trim();
      const terms=q.split(/\s+/).map(simplify).map(t=>synonyms.find(set=>set.includes(t))||[t]);
      if(q)params.set('q',q);
      const [stage,type,need]=filters.map(s=>{
        if(s.value)params.set(s.dataset.filter,s.value);
        s.classList.toggle('chosen',!!s.value);
        return s.value;
      });
      let n=0;
      rows.forEach((r,i)=>{
        const d=r.dataset;
        const show=shelf?bookmarks.has(d.id):
          (!stage||stage===d.stage) && (!type||type===d.type) && (!need||d.needs.split(',').includes(need)) &&
          terms.every(group=>group.some(t=>keys[i].includes(t)));
        r.hidden=!show; if(show)n++;
      });
      counter.textContent=(shelf?'已收藏 ':'共 ')+n+' 个问题';
      $('.empty').hidden=n!==0;
      reset.hidden=shelf||!params.toString();
      // A fragment keeps search terms out of HTTP requests. No account or server storage.
      if(write && !shelf) {
        try { history.replaceState(null,'',location.href.split('#')[0]+(params.toString()?'#'+params:'')) }catch{}
      }
    }
    function restore() {
      const params=new URLSearchParams(location.hash.slice(1));
      filters.forEach(s=>{s.value=params.get(s.dataset.filter)||''; if(s.selectedIndex<0)s.selectedIndex=0});
      field.value=(params.get('q')||'').slice(0,80);
      filter();
      if(location.hash==='#search')field.focus({preventScroll:true});
    }
    reset.onclick=()=>{field.value='';filters.forEach(s=>s.value='');filter(true);field.focus({preventScroll:true})};
    field.addEventListener('input',()=>filter(true));
    filters.forEach(s=>s.addEventListener('change',()=>filter(true)));
    restore();
    window.addEventListener('hashchange',restore);
    window.addEventListener('pageshow',restore);
    if(shelf) window.addEventListener('storage',()=>filter());
  }
})();
