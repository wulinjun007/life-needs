"""Build the no-dependencies static site using Python 3.9+."""
from pathlib import Path
import json,html,os,re,hashlib
from collections import Counter
os.chdir(Path(__file__).resolve().parent)
def load(k): return json.loads(Path('content',k+'.json').read_text(encoding='utf8'))
items,refs,projects,stages,needs=map(load,['articles','sources','projects','stages','needs'])
A={i['id']:i for i in items}
letters='ABCDEFG'
S=dict(zip(letters,stages))
assert len(A)==len(items)==51 and Counter(i['kind'] for i in items)=={'发展':16,'焦虑':35}
assert all(len(x['steps'])>=3 and len(x['checks'])>=3 and x['needs'] and x['refs'] and all(k in refs for k in x['refs']) and all(k in A for k in x['links']) for x in items)
def esc(t):return html.escape(str(t),quote=True)
def icons(key,size=20):
 data={'search':'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>','save':'<path d="M5 20.6V5q0-2 2-2h10q2 0 2 2v15.6L12 16z"/>','moon':'<path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z"/>','sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>','menu':'<path d="M4 8h16M4 16h16"/>','close':'<path d="m6 6 12 12M6 18 18 6"/>','left':'<path d="m15 5-7 7 7 7"/>','right':'<path d="m9 5 7 7-7 7"/>','go':'<path d="M4 12h16m-7-7 7 7-7 7"/>','down':'<path d="M12 3v17m-7-7 7 7 7-7"/>','plus':'<path d="M5 12h14M12 5v14"/>','out':'<path d="M5 19 19 5M7 5h12v12"/>','share':'<path d="M8 9H4v12h16V9h-4M12 15V2M7 7l5-5 5 5"/>','check':'<path d="m4 12 5 5L20 6"/>'}
 return f'<svg aria-hidden="true" class="icon i-{key}" viewBox="0 0 24 24" height="{size}" width="{size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{data[key]}</svg>'
I=icons
def art(i):
 return f'<span class="art" aria-hidden="true" style="--x:{(i%4)*100/3:.4f}%;--y:{int(i/4)*100}%"></span>'
def navlink(label,url,active):
 return f'<a href="{url}"'+(' aria-current="page"' if active else '')+'>'+label+'</a>'
def fingerprint(file):
 return hashlib.sha256(Path('docs/assets',file).read_bytes()).hexdigest()[:10]
def write(file,title,body,where='home',desc='从婴幼儿到晚年，探索 7 个人生阶段的 51 个生活问题。用马斯洛的五层需求理解每个年龄的期待与担忧。'):
 nav=''.join(navlink(l,u,where==c) for l,u,c in [('首页','./index.html','home'),('人生阶段','index.html#stages','stages'),('问题库','library.html','library'),('五层需求','index.html#needs','needs'),('参考资料','sources.html','sources')])
 logo='<a href="./index.html" class="brand"><img src="assets/map.svg" alt="" width="33" height="32">人生需求地图</a>'
 url='https://wulinjun007.github.io/life-needs/'+('' if file=='index' else file+'.html')
 t=(esc(title)+' · ' if title else '')+'人生需求地图'
 page=f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t}</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{url}">
<meta property="og:title" content="{t}"><meta property="og:description" content="{esc(desc)}"><meta property="og:image" content="https://wulinjun007.github.io/life-needs/assets/journey.webp">
<link rel="icon" type="image/svg+xml" href="assets/map.svg"><script>try{{if(localStorage.getItem('needs.theme')==='dark')document.documentElement.dataset.theme='dark'}}catch(e){{}}</script>
<link rel="stylesheet" href="assets/site.css?v={fingerprint("site.css")}"><script defer src="assets/app.js?v={fingerprint("app.js")}"></script></head>
<body class="{where}"><a href="#content" class="skip">跳至主要内容</a>
<header><div class="wrap bar">{logo}<nav id="nav" aria-label="主导航">{nav}</nav><div class="tools">
<a class="tool" aria-label="搜索问题" title="搜索问题" href="library.html#search">{I('search',21)}</a>
<a class="tool" aria-label="我的收藏" title="我的收藏" href="saved.html">{I('save',20)}</a>
<button class="tool theme" aria-label="切换深浅模式" title="切换深浅模式">{I('moon')}{I('sun')}</button>
<button class="tool menu" aria-label="导航菜单" aria-controls="nav" aria-expanded="false">{I('menu',22)}{I('close',22)}</button></div></div><div id="progress"></div></header>
<main id="content">{body}</main>
<footer><div class="wrap"><div class="footbar">{logo}<div><a href="sources.html">资料与方法</a><a href="sources.html#support">寻求帮助</a><a href="https://github.com/wulinjun007/life-needs" target="_blank" rel="noopener">GitHub {I('out',14)}</a></div></div>
<p>年龄分组仅方便查阅。需求可以同时存在，个体经历各不相同。本站提供生活科普，不能替代专业评估与诊疗。</p>
<p>如遇紧急危险，请立即联系所在地紧急服务。收藏与主题偏好保存在当前浏览器，可随时更改。</p></div></footer>
<div id="toast" role="status"></div><dialog aria-labelledby="copy-heading"><h2 id="copy-heading">复制文章链接</h2><input readonly aria-label="文章地址"><button class="primary">关闭</button></dialog>
</body></html>"""
 Path('docs',file+'.html').write_text(page,encoding='utf8')
def source(id):
 r=refs[id]
 return f'<a target="_blank" rel="noopener noreferrer" class="source" href="{esc(r["url"])}"><span><small>{esc(r["org"])}</small><b>{esc(r["title"])}</b><span>{esc(r["note"])}</span></span>{I("out",19)}</a>'
def neednames(x):return '、'.join(needs[i][0].replace('需求','') for i in x['needs'])
def row(id,fast=False):
 x=A[id]; l=id[0]; s=S[l]; n=letters.index(l)
 extra=' '.join([x['keyword'],x['topic'],x['scene'],x['meaning'],neednames(x),s[0],s[1],id])
 return f"""<a href="{id}.html" class="row" data-id="{id}" data-stage="{l}" data-type="{x['kind']}" data-needs="{','.join(map(str,x['needs']))}" data-terms="{esc(extra)}">
 <span class="tile" style="--base:{s[6]}">{art(n)}</span>
 <span class="overview"><small>{s[0]+' · ' if fast else ''}{x['topic']}<i></i>{x['kind']}课题</small><b>{esc(x['title'])}</b></span>{I('right',17)}</a>"""
def group(ids,fast=False):return '<div class="rows">'+''.join(row(id,fast) for id in ids)+'</div>'
def link(url,text):return f'<a class="more" href="{url}">{text}{I("right",16)}</a>'
def back(url,text):return f'<a class="back" href="{url}">{I("left",15)}{text}</a>'
def stagecard(i):
 st=stages[i]
 return f'<a class="stage" href="stage-{letters[i]}.html" style="--base:{st[6]}"><b>{st[0]}</b><span class="age">{st[1]}</span>{art(i)}<span class="plus">{I("plus",17)}</span></a>'
def level(i):
 n=needs[i]
 return f'<button class="level" data-level="{i}" style="--tone:{n[5]};--w:{45+13.75*(4-i)}%" aria-pressed="{str(i==1).lower()}">{n[0]}</button>'
def panel(i):
 n=needs[i]
 off=' hidden' if i!=1 else ''
 return f'''<div class="need-panel"{off}><small style="--tone:{n[5]}">{n[0]}</small><h3>{n[1]}</h3><p>{n[2]}</p><p>{n[3]}</p><div class="duo">{link('library.html#need='+str(i),'查看相关问题')}{link(n[4]+'.html','读一个例子')}</div></div>'''
def home():
 write('index','',f"""
<section class="hero"><div class="wrap hero-inner">
<h1>每个年纪，<br>都有在意的事。</h1>
<p>从马斯洛的五层需求出发，<span>读懂人生各阶段的期待与担忧。</span></p>
<div class="actions"><a class="primary" href="#stages">探索人生阶段 {I('down',18)}</a><a href="library.html" class="secondary">浏览问题库 {I('right',16)}</a></div>
</div></section>
<section class="wrap rail-block" id="stages"><div class="head"><h2>人生阶段</h2><div class="arrows"><button class="railbtn prev" aria-label="上一个阶段" disabled>{I('left')}</button><button class="railbtn next" aria-label="下一个阶段">{I('right')}</button></div></div>
<div class="rail" role="region" aria-label="七个人生阶段，可左右滑动">{''.join(stagecard(i) for i in range(7))}</div>
</section>
<section class="tint"><div class="wrap picks"><div class="head"><h2>从一个问题开始</h2>{link('library.html','全部 51 个问题')}</div>
{group(['A-03','D-03','B-03','E-01','C-04','F-02','E-05','G-02'],True)}</div></section>
<section class="wrap theory" id="needs"><div class="head"><h2>马斯洛的五层需求</h2>{link('sources.html#theory','理论来源')}</div>
<div class="theory-box"><div class="pyramid" role="group" aria-label="选择一个需求层次">{''.join(level(i) for i in range(4,-1,-1))}</div>
<div class="panels" aria-live="polite">{''.join(panel(i) for i in range(5))}</div></div>
<p class="fine">图形用来区分类别，宽度不代表比重。多种需求可以并存，也会随处境改变。即使工作还没稳定，一个人也可以追求创造和亲密关系。</p></section>""")
def stage(l):
 s=S[l];k=letters.index(l); ids=[i for i in A if i[0]==l]
 def part(kind,title):
  choose=[i for i in ids if A[i]['kind']==kind]
  return f'<section class="part"><h2>{title}<span>{len(choose)}</span></h2>'+group(choose)+'</section>'
 write('stage-'+l,s[0],f"""
 <div class="wrap slim">{back('index.html#stages','全部人生阶段')}
 <section class="banner" style="--base:{s[6]}"><div><small>{s[1]}</small><h1>{s[0]}</h1><p>{s[2]}</p></div>{art(k)}</section>
 <div class="points"><div><h2>在意什么</h2><p>{s[3]}</p></div><div><h2>担心什么</h2><p>{s[4]}</p></div></div>
 <p class="observe">{s[5]}</p>
 {part('焦虑','那些担心的事')}{part('发展','想要获得的成长')}
 <div class="head nextstage">{back('stage-'+letters[k-1]+'.html',stages[k-1][0]) if k else back('index.html#stages','全部阶段')}{link('stage-'+letters[k+1]+'.html',stages[k+1][0]) if k<6 else link('library.html','全部问题')}</div></div>""",'stages',s[5])
def library(saved=False):
 picker=''
 for key,label,vals in [('stage','全部阶段',[(l,S[l][0]) for l in letters]),('type','全部课题',[('发展','发展课题'),('焦虑','焦虑课题')]),('need','全部需求',[(k,n[0]) for k,n in enumerate(needs)])]:
  picker+='<select aria-label="'+label+'" data-filter="'+key+'"><option value="">'+label+'</option>'+''.join(f'<option value="{k}">{v}</option>' for k,v in vals)+'</select>'
 title='我的收藏' if saved else '问题库'
 hint='收藏只保存在当前浏览器。打开文章，点按书签即可取消。' if saved else '输入关键词，或按阶段、课题和需求筛选。'
 empty='还没有收藏' if saved else '没有找到匹配的问题'
 emptytxt='在文章标题旁点按书签，就能在这里继续阅读。' if saved else '试试更短的关键词，或者减少一个筛选条件。'
 write('saved' if saved else 'library',title,f"""
 <div class="wrap slim directory"><h1>{title}</h1><p class="lead">{hint}</p>
 <div class="filters"{' hidden' if saved else ''}><div class="query">{I('search',23)}<input type="search" id="search" placeholder="搜分离焦虑、职业迷茫等" aria-label="搜索问题" autocomplete="off" maxlength="80"></div>
 <div class="selects">{picker}</div></div>
 <div class="count"><span role="status" id="total">共 51 个问题</span><button id="reset" hidden>清除筛选</button></div>
 <div class="empty" hidden>{I('save' if saved else 'search',36)}<h2>{empty}</h2><p>{emptytxt}</p>{link('library.html','浏览全部问题')}</div>
 {group(A.keys(),True)}
 </div>""",'saved' if saved else 'library')
def article(id):
 x=A[id]; s=S[id[0]]
 parts=[('scene','生活中的一幕'),('meaning','在意的是什么'),('why','可能的原因'),('signs','可以观察的信号'),('impact','可能带来的影响'),('steps','可以怎么做'),('pitfall','容易踩的坑'),('help','何时寻求帮助'),('checks','自查清单'),('read','延伸阅读')]
 outline=''.join(f'<a href="#{k}">{label}</a>' for k,label in parts)
 def section(k,label):
  if k=='steps':
   detail='<ol>'+''.join('<li>'+esc(t)+'</li>' for t in x[k])+'</ol>'
  elif k=='checks':
   detail='<p class="fine">勾选想过的问题，不计分。刷新后清空。</p>'+''.join('<label><input type="checkbox" autocomplete="off">'+esc(t)+'</label>' for t in x[k])
  elif k=='read':
   detail=group(x['links'],True)+'<h3>本篇参考</h3>'+''.join(source(i) for i in x['refs'])+'<p class="fine">资料为相关主题提供背景。情境、对话、需求归类与练习由本站编写。</p>'+link('sources.html','全部资料与方法')
  else:detail='<p>'+esc(x[k])+'</p>'
  return f'<section id="{k}"><h2>{label}</h2>{detail}</section>'
 tag=''.join(f'<a href="library.html#need={i}">{needs[i][0]}</a>' for i in x['needs'])
 write(id,x['title'],f"""
 <div class="wrap reader"><div class="crumb">{back('stage-'+id[0]+'.html',s[0])}<span>/</span><a href="library.html">问题库</a><span>/</span>{id}</div>
 <div class="reader-grid"><article><div class="label">{esc(x['topic'])} · {x['kind']}课题</div><h1>{esc(x['title'])}</h1>
 <div class="article-tools"><div class="tags">{tag}</div><div><button data-save="{id}" class="round" aria-label="收藏文章" title="收藏文章" aria-pressed="false">{I('save')}</button><button id="share" class="round" aria-label="复制链接" title="复制链接">{I('share')}</button></div></div>
 {''.join(section(*part) for part in parts)}</article><aside><div class="toc"><b>本篇目录</b>{outline}</div></aside></div></div>""",'reading',x['scene'])
def sources():
 top=['theory','global','history']
 hits={k:set() for k in refs}
 for x in items:
  for k in x['refs']:hits[k].add(x['id'][0])
 def block(i):
  if i=='all': keys=[k for k in refs if k not in top and (len(hits[k])!=1 or k in ['stress','support'])]
  else: keys=[k for k in refs if k not in top+['stress','support'] and hits[k]=={i}]
  return (f'<details><summary>{S[i][0] if i!="all" else "跨阶段与求助"}<small>{len(keys)} 篇</small></summary>'+''.join(source(k) for k in keys)+'</details>') if keys else ''
 projectlist=''.join(f"""<li><a href="{x['url']}" target="_blank" rel="noopener noreferrer">{x['title']} {I("out",15)}</a><small>★ {x['stars']:,}</small><p>{x['note']}</p></li>""" for x in projects)
 write('sources','参考资料',f"""
 <div class="wrap slim references"><h1>参考资料</h1><p class="lead">从理论原文、跨国研究到生活指南。每条资料都附有用途说明。</p>
 <div class="tags"><a href="#theory">理论与证据</a><a href="#guides">生活指南</a><a href="#github">开源项目</a><a href="#support">寻求帮助</a></div>
 <section id="theory"><h2>理论与证据</h2>
 <p>马斯洛讨论过需求的相对优先次序，也承认存在例外。比如一个人会一边为房租焦虑，一边为自己的创作感到自豪。五层图可以帮我们提问，却不能用来判断一个人发展到了哪一层。</p>
 {''.join(source(i) for i in top)}
 <h3>怎样使用年龄分组</h3>
 <p>七个年龄段是本站编排问题的方式，年龄交界处可两边都看。职业变动、照护家人或进入新环境，在不同年纪都可能发生。请优先选符合当下处境的文章。</p>
 <p>文章中的“焦虑课题”指人们在生活里可能有的担忧，并不等于医学上的焦虑障碍。“发展课题”指希望逐渐获得的能力和体验。自查只用来整理想法，不产生健康评分。</p></section>
 <section id="guides"><h2>生活指南</h2><p>资料按涉及的阶段归类，标题和用途以中文概述。原文可能为外语，涉及公共服务时以所在地的规定为准。</p>
 {''.join(block(i) for i in ['all',*letters])}</section>
 <section id="github"><h2>开源项目</h2><p>2026 年 12 月 13 日，按 Star 数从高到低查看了 GitHub 心理健康主题下 3,656 个非归档、非派生仓库中的前 20 个。把它们列在这里，方便研究资源如何组织、怎样保护隐私。关注度不代表效果，本站没有用这些项目提供诊断或咨询服务。</p>
 <p>其中 Quirk 已停止维护，仍可参考它对自助记录负担的讨论。if-me 提醒我们在写给当事人之外，也给陪伴的人一些具体方法。</p>
 <details><summary>GitHub 项目与适用范围<small>20 个</small></summary><ol>{projectlist}</ol><a class="more" href="https://api.github.com/search/repositories?q=topic%3Amental-health%20archived%3Afalse%20fork%3Afalse&amp;sort=stars&amp;order=desc&amp;per_page=20" target="_blank" rel="noopener noreferrer">查看动态检索结果 {I('out',17)}</a></details></section>
 <section id="support"><h2>寻求帮助</h2><p>如果困扰持续影响睡眠、进食、上学、工作或日常照护，可以先联系当地医疗机构或心理专业人员。说清发生了什么、什么时候开始、生活中哪些事变难了。儿童与青少年也可以先找可信赖的成人、老师或学校支持人员。</p>
 <p>有紧急身体症状、正在遭受伤害，或担心自己或他人马上会有危险时，请优先确保安全，立即联系当地紧急服务或就近急诊，不必等到做完自查。</p>
 <h3>隐私与编写说明</h3><p>本站由 AI 辅助整理，尚未经过临床同行评审。站内搜索在浏览器中完成，本站不收集搜索词或自查结果。收藏仅记录文章编号，不跨设备同步。使用共享设备时可取消收藏。访问 GitHub Pages 与外部链接时，相应服务可能保留常规访问日志。</p></section></div>""",'sources')
home()
for l in letters:stage(l)
library()
library(True)
for k in A:article(k)
sources()
Path('docs/sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>https://wulinjun007.github.io/life-needs/'+('' if f.name=='index.html' else f.name)+'</loc></url>' for f in sorted(Path('docs').glob('*.html')) if f.name!='saved.html')+'</urlset>')
