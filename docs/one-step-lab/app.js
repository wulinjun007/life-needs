const $=s=>document.querySelector(s), main=$('#main'),dialog=$('dialog')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const external=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const tools=[
 ['大字沟通板','把想说的话放大，给面前的人看。','#63dcff','#0070f9','<path fill="white" d="M24 6C2 6 -2 29 12 36L9 44L21 40C50 43 52 6 24 6"/><path stroke="#1886fe" stroke-width="3.5" d="M14 23h4m4 0h4m4 0h4"/>'],
 ['清单整理','把零散的事项变成能勾选的清单。','#66eab4','#04ad74','<g fill="none" stroke="white" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14l4 4 7-9m-11 21 4 4 7-9M24 14h16M24 30h16"/></g>'],
 ['表达练习','拒绝、求助或催办，找到合适的说法。','#cb9aff','#7742ee','<path fill="white" d="M7 31L31 7Q34 4 37 7L40 10Q43 13 40 16L16 40L5 42ZM11 32L8 39L15 36Z" fill-rule="evenodd"/><path stroke="#aa71fa" stroke-width="3" d="M26 10l11 11"/><path fill="white" d="M33 26q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9"/>']]
const icon=i=>`<div class="icon" style="--l:${tools[i][2]};--d:${tools[i][3]};--s:${tools[i][3]}30"><svg aria-hidden="true" viewBox="0 0 48 48">${tools[i][4]}</svg></div>`
const cards=()=>`<div class="grid">${tools.map(([name,desc],i)=>`<a class="tile toolcard" href="#tool${i}">${icon(i)}<h3>${name}</h3><p>${desc}</p><span class="more">打开工具 ›</span></a>`).join('')}</div>`
const problem=i=>`<button class="tile" data-need="${i}"><span class="tag">${needs[i][0]} · P${String(i+1).padStart(2,'0')}</span><b>${needs[i][1]}</b><p>${needs[i][2]}</p><span class="more">查看解决思路 ›</span></button>`
function home(){
 const d=new Date(),today=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%needs.length
 main.innerHTML=`<div class="hero"><div><article><div class="eyebrow">轻一点　/　日常工具</div><h1>让沟通，<br>再<span>轻一点。</span></h1><p>在嘈杂的车站，把想说的话放大给对方看。<br>不用登录，打开就能用。</p><div class="actions"><a href="#tool0" class="btn">打开大字沟通板</a><a href="#needs">更多场景 ›</a></div></article>
 <a class="stage" href="#card" aria-label="制作见面卡"><div class="device"><div class="screen"><div class="island"></div><div class="symbol">⌖</div><strong>周五 15:30</strong><b>东门见</b><span>陪同人未定</span><div class="homebar"></div></div></div><div class="slip"><i>✓</i> 见面卡　›</div></a></div></div>
 <section><div class="row"><h2>随手用的小工具</h2><a href="#tools">查看全部 ›</a></div>${cards()}</section>
 <section><div class="row"><h2>今天，谁需要帮忙？</h2><a href="#needs">全部问题 ›</a></div><p style="margin-top:10px">每天从问题库选出三个场景，看看还能怎样帮上忙。</p><div class="grid">${[0,1,2].map(k=>problem((today+k*5)%needs.length)).join('')}</div></section>
 <section><div class="band story"><div><div class="tag">实验室　/　01</div><h2>一条通知，两个地点。</h2><p>见面地点改了，模型却把新旧地点都写在卡片上。看看怎么发现错误，退回重改。</p><div class="actions"><a href="#lab">回放实验 ›</a><a href="#card">制作见面卡 ›</a></div></div><div class="sample"><s>14:00　西门</s><strong>15:30　东门</strong></div></div></section><section><div class="band"><h2>看看世界各地的做法</h2><p>从社区里的路面报修，到一位家人为父亲制作的电话字幕屏。找到相似的问题，看看别人走过的路。</p><div class="actions"><a class="btn" href="#world">12 个全球案例</a><a href="#git">20 个 GitHub 项目 ›</a></div></div></section>`
}
function show(content){$('#dialogbody').innerHTML=content;dialog.showModal();dialog.scrollTop=0}
function detail(i){
 const [tag,title,who,pain,act,test,src,tool,ai]=needs[i],c=cases[src]
 show(`<div class="tag">P${String(i+1).padStart(2,'0')} · ${tag} · 待验证场景</div><h2 id="dt">${title}</h2><p>${who}</p><b>卡在哪里</b><p>${pain}</p><b>先试一小步</b><p>${act}</p><b>AI 可以怎样帮忙</b><p>${ai} 这是可探索的方向。</p><b>怎么知道有用</b><p>${test}</p><small>参考 ${external(c[4],c[0])} · 2026.12.13<br>场景是设计推测，来源仅说明已有做法。</small><div class="actions"><a class="btn" href="#tool${tool}">试试${tools[tool][0]}</a><button data-record="${i}">记录一次尝试</button></div>`)
}
const head=(title,text)=>`<h1>${title}</h1><p class="sub">${text}</p>`
function catalog(tab){
 const gh=tab==='git',prob=tab==='needs',arr=gh?projects:prob?needs:cases
 let [title,intro]=gh?['GitHub 项目','从早前整理的 20 个辅助技术项目中，找可以复用的解决思路。点击条目查看原仓库。']:prob?['问题库','从 12 个生活场景出发，了解谁遇到了困难、已有的做法和验证方法。场景均为待验证假设。']:['全球案例','12 个来自不同领域的实践。先看它怎样帮人，再决定哪些方法适合自己的场景。']
 main.innerHTML=`<section>${head(title,intro)}${gh?`<details><summary>查看选取方法</summary><p>2026.12.13 早期快照 · topic:assistive-technology archived:false，按 Star 降序取前 20。排名随时间变化，热度不代表质量。说明根据各仓库 README 整理，未逐个安装。 ${external(rankURL,'查看动态原榜')}</p></details>`:prob?'<button data-record="-1" class="soft">＋ 记录自己的问题</button>':'<small>资料查阅于 2026.12.13 · 使用条件以各项目官网为准</small>'}
 <div class="lead"><input type="search" aria-label="搜索" placeholder="${gh?'搜索项目、功能或用途':prob?'搜索场景，例如「家人」':'搜索案例，例如「学习」'}">${prob?`<select aria-label="选择情境"><option value="">全部情境</option>${[...new Set(needs.map(r=>r[0]))].map(t=>'<option>'+t+'</option>').join('')}</select>`:''}<small role="status" id="count"></small></div><div id="items"></div></section>`
 function filter(){
 const q=$('input').value.toLowerCase().trim(),f=$('main select')?.value,ids=arr.map((_,i)=>i).filter(i=>(!f||arr[i][0]===f)&&arr[i].filter(x=>typeof x==='string').join(' ').toLowerCase().includes(q))
 $('#count').textContent=ids.length+' / '+arr.length
 $('#items').className=gh?'list':prob?'grid':'grid pair'
 $('#items').innerHTML=ids.map(i=>{let [a,b,c,d,e]=arr[i]
 if(prob)return problem(i)
 return gh?`<a href="https://github.com/${a}" target="_blank" rel="noopener noreferrer"><em>${String(i+1).padStart(2,'0')}</em><div><b>${b}</b><p>${c}</p></div><span>↗</span></a>`:`<article class="tile"><span class="tag">${b}</span><h3>${a}</h3><p>${c}</p><strong>可以借鉴</strong><p>${d}</p><div class="more">${external(e,'查看原文')}　${needs.some(n=>n[6]===i)?`<button data-need="${needs.findIndex(n=>n[6]===i)}">关联问题 ›</button>`:''}</div></article>`}).join('')||'<div class="empty">没找到匹配项。 <button id="reset">清除筛选</button></div>'
 if($('#reset'))$('#reset').onclick=()=>catalog(tab)
 }
 $('input').oninput=filter;if(prob)$('main select').onchange=filter;filter()
}
function tool(i){
 let messages=['请把地址写给我看，谢谢。','我现在不方便说话。','请稍等一下。','可以再说一遍吗？']
 const title=tools[i][0],label=['想给对方看的话','要做的事（换行、逗号或分号分隔）','想沟通的事情'][i]
 main.innerHTML=`<section class="small"><a href="#tools" class="back">‹ 所有工具</a>${icon(i)}${head(title,tools[i][1])}
 <div class="panel"><small>在当前页面处理，离开后清空。不会自动发送。</small>
 ${i===0?'<p><a href="#card">有时间或地点变更？制作见面卡 ›</a></p>':""}<form id="make">${i===2?'<label for="tone">沟通目的</label><select id="tone"><option>婉拒</option><option>求助</option><option>催办</option></select>':''}
 <label for="entry">${label}</label><textarea id="entry" required maxlength="${[160,4000,120][i]}" placeholder="${['例如，请问去东门怎么走？','例如，取快递，带钥匙，给花浇水','例如，周五活动的海报排版'][i]}"></textarea>
 ${!i?`<div class="choice">${messages.map(m=>`<button type="button">${m}</button>`).join('')}</div>`:''}
 ${i===2?'<label for="reason">实际情况（可选）</label><input id="reason" maxlength="160" placeholder="例如，我这周已经排满了"><label for="next">建议的下一步（可选）</label><input id="next" maxlength="160" placeholder="例如，下周一我可以帮你校对">':''}
 <div class="notice" role="alert"></div><div class="actions"><button class="btn">${['放大显示','生成清单','生成表达草稿'][i]}</button><button type="reset">清空</button></div></form><div id="result" aria-live="polite"></div></div>
 <p style="margin-top:20px"><small>${['点击常用句就能展示。长句可上下滑动查看。','按标点分行，合并相同条目。含逗号的长句也会拆开，请检查。','根据你填写的信息套用句式。请核对语气和承诺后再复制。'][i]}</small></p>
 <div class="actions"><button data-record="-1" data-title="${title}">记录使用感受 ›</button><a href="#needs">探索问题库 ›</a></div></section>`
 const form=$('#make'),entry=$('#entry'),result=$('#result'),warn=$('.notice')
 form.oninput=form.onreset=()=>{warn.textContent='';result.innerHTML=''}
 document.querySelectorAll('.choice button').forEach(b=>b.onclick=()=>{entry.value=b.textContent;form.requestSubmit()})
 form.onsubmit=e=>{
 e.preventDefault();warn.textContent=''
 let v=entry.value.trim(),kept=[...new Set(v.split(/[\n,，；;、]+/).map(x=>x.trim()).filter(Boolean))]
 if(!v||i===1&&!kept.length){warn.textContent='请先写一点内容，再试一次。';entry.focus();return}
 if(!i){show(`<b id="dt">大字沟通板</b><div class="result big">${esc(v)}</div><button class="soft" id="edit">返回修改</button>`);$('#edit').onclick=()=>dialog.close();return}
 let draft=''
 if(i===2){
 let reason=$('#reason').value.trim(),next=$('#next').value.trim()
 const sentence=x=>x&&!/[！。？!?]$/.test(x)?x+'。':x
 draft='你好，关于「'+v+'」，'+['这次我没办法接下来。','想请你帮个忙，方便一起看看吗？','想和你确认一下进度，方便告诉我预计什么时候能完成吗？'][$('#tone').selectedIndex]+sentence(reason)+sentence(next)+'谢谢！'
 }
 result.innerHTML=`<hr style="border:0;border-top:1px solid #eee;margin:25px 0"><b tabindex="-1" id="progress">表达草稿</b><div class="result">${i===1?kept.map(t=>`<label class="check"><input type="checkbox"><span>${esc(t)}</span></label>`).join(''):'<textarea aria-label="修改表达草稿" id="draft">'+esc(draft)+'</textarea>'}</div><button class="soft" id="copy">复制${i===1?'清单':'草稿'}</button><p id="copymsg" role="status"></p>`
 const boxes=[...result.querySelectorAll('input')]
 if(i===1){result.onchange=()=>{$('#progress').textContent='已完成 '+boxes.filter(x=>x.checked).length+' / '+kept.length;$('#copymsg').textContent=''};result.onchange()}
 if(i===2)$('#draft').oninput=()=>{$('#copymsg').textContent=''}
 $('#copy').onclick=async()=>{let text=i===1?kept.map((x,k)=>(boxes[k].checked?'☑ ':'☐ ')+x).join('\n'):$('#draft').value
 const message=$('#copymsg');try{await navigator.clipboard.writeText(text);message.textContent='已复制'}catch{message.textContent='请选中结果，手动复制。'}}
 $('#progress').focus();result.scrollIntoView({block:'nearest'})
 }
}
const key='one-step-lab.notes.1'
function read(){try{let a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a:null}catch{return null}}
function save(a){try{localStorage.setItem(key,JSON.stringify(a));return true}catch{return false}}
function note(i,title=''){
 show(`<h2 id="dt">记录一次尝试</h2><p>只在这个浏览器保存。请省略姓名、联系方式等私人信息。</p><form id="record"><label for="issue">遇到的问题</label><input id="issue" maxlength="160" required value="${i>=0?esc(needs[i][1]):esc(title)}"><label for="tried">怎样尝试的</label><input id="tried" maxlength="300" placeholder="可以先只记问题"><label for="outcome">这次的结果</label><select id="outcome"><option>还没试</option><option>独立完成</option><option>有人帮忙才完成</option><option>仍然有困难</option></select><label for="learn">哪些有用，还能怎样改</label><textarea maxlength="1000" id="learn" placeholder="${i>=0?needs[i][5]:'写下实际发生的事'}"></textarea><div class="notice" role="alert"></div><button class="btn">存到我的记录</button></form>`)
 $('#record').onsubmit=e=>{e.preventDefault()
 const a=read(),issue=$('#issue').value.trim()
 if(!issue){$('#record .notice').textContent='请填写问题';return}
 if(!a||!save([{date:new Date().toLocaleDateString('zh-CN'),issue,problem:i>=0?'P'+String(i+1).padStart(2,'0'):'',action:$('#tried').value.trim(),result:$('#outcome').value,feedback:$('#learn').value.trim()},...a])){$('#record .notice').textContent='浏览器无法保存，请复制留存。';return}
 dialog.close();location.hash='notes';notes()}
}
function notes(){
 let a=read()
 main.innerHTML=`<section class="small">${head('我的记录','记下遇到的问题、试过的方法和最后的结果。记录只在当前浏览器中，清理网站数据后会丢失。')}<div class="actions"><button data-record="-1" class="btn">＋ 新记录</button>${a?.length?'<button id="export">导出 JSON</button>':''}</div>
 ${!a?'<p class="notice">浏览器无法读取记录。</p>':a.map((n,i)=>`<article class="panel"><span class="tag">${esc(n.date)} · ${esc(n.result)} ${esc(n.problem)}</span><h3 style="overflow-wrap:anywhere">${esc(n.issue)}</h3><p>${esc([n.action,n.feedback].filter(Boolean).join('\n'))}</p><button class="red" data-del="${i}">删除记录</button></article>`).join('')||'<div class="panel">还没有记录。可以从一次真实的小困难开始。<div><a href="#needs">看看问题库 ›</a></div></div>'}</section>`
 if($('#export'))$('#export').onclick=()=>{let aTag=document.createElement('a');aTag.href=URL.createObjectURL(new Blob([JSON.stringify(a,null,2)],{type:'application/json'}));aTag.download='轻一点-记录.json';aTag.click();setTimeout(()=>URL.revokeObjectURL(aTag.href),5000)}
 main.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{show('<h2 id="dt">删除这条记录？</h2><p>本机删除后无法找回。</p><button id="yes" class="red">确认删除</button>');$('#yes').onclick=()=>{if(JSON.stringify(a)!==JSON.stringify(read())||!save(a.filter((_,i)=>i!==+b.dataset.del))){$('#dialogbody p').textContent='无法保存或记录已变化，请刷新。';return}dialog.close();notes()}})
}
document.addEventListener('click',e=>{
 const d=e.target.closest('button')?.dataset
 if(d?.need!=null)detail(+d.need)
 if(d?.record!=null){dialog.close();note(+d.record,d.title)}
})
dialog.onclose=()=>{if(!dialog.open)$('#dialogbody').innerHTML=''}
function route(){
 let page=location.hash.slice(1)||'home'
 dialog.close()
 if(page==='lab')labPage();else if(page==='card')meeting();else if(['world','git','needs'].includes(page))catalog(page)
 else if(page==='notes')notes()
 else if(/^tool[012]$/.test(page))tool(+page[4])
 else if(page==='tools')main.innerHTML=`<section>${head('小工具','选一件你想做的事。无需登录，输入留在当前页面。')}${cards()}<div class="panel"><h3>用过以后</h3><p>记下有没有帮上忙，或者哪一步仍然不方便。</p><button data-record="-1">写一条记录 ›</button></div></section>`
 else if(page==='about')main.innerHTML=`<section class="small">${head('关于轻一点','我们关心的是，一个人能否更轻松地完成原本困难的事。')}<div class="panel"><h3>助人产品实验室</h3><p>从一件小事开始，观察原来的做法，试一个简单解法，再记录有什么改变。即使下次不用工具也能独立完成，也值得记下来。</p><h3>内容从哪里来</h3><p>全球案例与项目介绍来自链接中的公开资料。问题库由编辑根据这些做法推演，尚未做真实用户测试。首页按设备日期轮换现有场景。</p><h3>输入由你掌握</h3><p>各工具通过本地排版、文本规则和句式模板工作，不连接云端 AI。站点没有分析脚本，工具输入不会上传。只有主动保存的记录会写入浏览器本地存储，其他使用同一浏览器配置的人可能看到。导出文件请自行保管。外部链接由对应网站运营。</p><a href="#notes">管理我的记录 ›</a></div></section>`
 else home()
 document.querySelectorAll('nav a').forEach(a=>{let on=a.hash==='#'+(page.startsWith('tool')?'tools':page);a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 document.title=(main.querySelector('h1')?.innerText.replace('\n','')||'助人产品实验室')+' · 轻一点'
 window.scrollTo(0,0)
}
window.onhashchange=route
route()
