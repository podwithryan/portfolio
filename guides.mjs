import {readdirSync,readFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {parseHTML} from 'linkedom'

export function guides({host,pages,redirects,write}){
 const root='guides',path='/guides'
 mkdirSync('dist/guides',{recursive:true})
 const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const all=readdirSync(root).filter(f=>f.endsWith('.json')).map(f=>{
  const g=JSON.parse(readFileSync(root+'/'+f,'utf8'))
  assert(/^[a-z0-9-]+\.json$/.test(f)&&/^\d{4}-\d\d-\d\d$/.test(g.date))
  for(const field of ['title','summary','category','body','art'])assert(g[field]?.trim(),field)
  return {...g,url:path+'/'+f.slice(0,-5)}
 }).sort((a,b)=>b.date.localeCompare(a.date))
 assert(all.length&&new Set(all.map(g=>g.date)).size===all.length)
 const date=g=>new Date(g.date+'T12:00Z').toLocaleDateString('en-CA',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})
 const meta=g=>'<p class="by">Ryan Thompson · '+date(g)+' · '+Math.max(1,Math.ceil(g.body.replace(/<[^>]*>/g,' ').trim().split(/\s+/).length/210))+' min read</p>'
 const art=g=>'<div class="graphic">'+g.art+'</div>'
 const card=g=>'<section class="guide" data-topic="'+esc(g.category)+'">'+art(g)+'<div><p class="eyebrow">'+esc(g.category)+'</p><h2><a href="'+g.url+'">'+esc(g.title)+'</a></h2><p>'+esc(g.summary)+'</p>'+meta(g)+'</div></section>'
 const css=`
 main{padding-bottom:3rem}.intro{padding:3.4rem 0 2.5rem}.intro p{max-width:43rem}
 .guide{display:grid;grid-template-columns:2fr 3fr;align-items:center;gap:5%;padding:2rem 0;border-top:1px solid var(--line)}
 .graphic{overflow:hidden;border-radius:1.25rem;background:#ffe2c3}
 .guide h2{font-size:clamp(1.7rem,3vw,2.65rem)}.guide h2 a{font-weight:400;text-decoration:none}
 .by{font-size:1rem;color:#60594f}article{max-width:47rem;margin:auto}
 article h1{font-size:clamp(2.5rem,5.15vw,4rem)}article h2{font-size:clamp(1.65rem,3vw,2.2rem);margin:2.7rem 0 1rem}
 article h3{margin:1.7rem 0 .5rem}article li{margin:.6rem 0}
 article .graphic{margin:2rem 0}article ul,article ol{padding-left:1.35rem}
 .brief{background:#fff1e2;padding:1.35rem;border-radius:1rem;margin:1.5rem 0}
 .brief p:first-child{margin:0}.brief button,select,input{background:white;border:1px solid #958a80;color:inherit;font:inherit;padding:.6rem .9rem;border-radius:.6rem;max-width:100%}
 .brief button{cursor:pointer;margin-top:1rem;font-weight:650}.filters{display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:2rem}
 .filters input{flex:auto;min-width:0}.related{border-top:1px solid var(--line);margin-top:3rem;padding-top:1rem}
 @media(max-width:700px){.guide{grid-template-columns:1fr;gap:1.3rem}.intro{padding:2rem 0}.filters>*{width:100%}header .mail{font-size:14px;padding:10px 14px}}
 `
 const js=`const q=document.querySelector('#find'),cat=document.querySelector('#topic');
 function filter(){let n=0;for(const card of document.querySelectorAll('.guide')){card.hidden=(cat.value&&card.dataset.topic!==cat.value)||!card.textContent.toLowerCase().includes(q.value.trim().toLowerCase());if(!card.hidden)n++}document.querySelector('#empty').hidden=n>0}
 if(q){q.parentElement.hidden=false;q.oninput=cat.onchange=filter}
 const copy=document.querySelector('#copy');if(copy){copy.hidden=false;copy.onclick=async()=>{try{await navigator.clipboard.writeText(document.querySelector('#brief').innerText);copy.textContent='Brief copied'}catch{copy.textContent='Select the text above to copy'}}}`
 function page(url,title,summary,main,g){
 const canonical=host+url
 const schema={'@context':'https://schema.org','@type':g?'Article':'CollectionPage',name:title,url:canonical,description:summary,...(g?{headline:title,datePublished:g.date,author:{'@type':'Person',name:'Ryan Thompson',url:host+'/'},mainEntityOfPage:canonical}:{})}
 const html=`<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${esc(title)} | podwithryan</title><meta name="description" content="${esc(summary)}"><link rel="canonical" href="${canonical}">
 <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(summary)}"><meta property="og:url" content="${canonical}">
 <link rel="icon" href="/assets/images/favicon.svg"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&amp;family=Inter:wght@400;550;650;750&amp;display=swap"><link rel="stylesheet" href="/glossary.css"><style>${css}</style>
 <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script><script defer src="/assets/js/analytics.js"></script></head>
 <body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/">Ryan Thompson<span>.</span></a><a class="mail" href="/#contactForm">Contact Ryan</a></header>
 <main id="main">${main}</main><footer><a href="/">podwithryan</a><a href="/glossary">Podcast glossary</a></footer><script>${js}</script></body></html>`
 const {document}=parseHTML(html)
 assert.equal(document.querySelectorAll('h1').length,1)
 for(const a of document.querySelectorAll('a[href^="/"]')){const href=a.getAttribute('href').split('#')[0];assert(pages.includes(href)||href===path||all.some(x=>x.url===href),href)}
 write(url.slice(1)+'.html',html);pages.push(url);redirects.push(url+'/ '+url+' 301',url+'.html '+url+' 301')
 }
 page(path,'Podcast guides','Practical editing, recording and production advice for independent podcast hosts and teams.',`<div class="intro"><p class="eyebrow">From the edit room</p><h1>Podcast guides</h1><p class="lead">Recording your own interviews or handing them off to an editor? Start with the part that’s slowing you down.</p></div>${all.length>1?'<div class="filters" hidden><input id="find" type="search" aria-label="Search guides" placeholder="Search guides"><select id="topic" aria-label="Filter by topic"><option value="">All topics</option>'+[...new Set(all.map(g=>g.category))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></div><p id="empty" hidden>No matching guides. Try another topic.</p>':''}${all.map(card).join('')}`)
 for(const g of all){
 const more=all.filter(x=>x!==g).sort((a,b)=>Number(b.category===g.category)-Number(a.category===g.category)).slice(0,2)
 page(g.url,g.title,g.summary,`<article><p class="crumb"><a href="/guides">Podcast guides</a> / ${esc(g.category)}</p><div class="intro">${g.publicationLabel?'<p class="eyebrow">'+esc(g.publicationLabel)+'</p>':''}<h1>${esc(g.title)}</h1>${meta(g)}</div>${g.body.replaceAll('href="/#contact"','href="/#contactForm"').replace('<!--art-->',art(g))}${more.length?'<div class="related"><strong>Keep reading</strong>'+more.map(x=>'<p><a href="'+x.url+'">'+esc(x.title)+'</a></p>').join('')+'</div>':''}</article>`,g)
 }
}
