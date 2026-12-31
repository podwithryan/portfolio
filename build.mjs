// Pre-render the existing CMS templates. Only dist is served by Workers.
import { readFileSync, writeFileSync, cpSync, mkdirSync, rmSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { parseHTML } from 'linkedom'
import sharp from 'sharp'
import assert from 'node:assert/strict'

const read = file => readFileSync(file,'utf8')
const write = (file, value) => writeFileSync('dist/'+file, value)
const host = 'https://podwithryan.ca'
const site = JSON.parse(read('data/site.json'))
const shows = JSON.parse(read('data/podcasts.json'))
const owner = site.hero.name
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/podcasts',{recursive:true})
for (const file of ['assets','data','robots.txt','404.html','2cd649021de784d7dbf674fe135cee76.txt']) cpSync(file,'dist/'+file,{recursive:true})

// Retain original URLs for CMS media and optimize their delivered copies.
const hero = 'assets/images/hero-ryan.jpg'
const logo = 'assets/images/podwithryan-wordmark.png'
const responsive = site.hero.image === '/'+hero
if (responsive) {
  for (const width of [960,1600,2400]) {
    await sharp(hero).resize({width,withoutEnlargement:true}).webp({quality:86})
      .toFile('dist/assets/images/hero-'+width+'.webp')
  }
}
await sharp(logo).webp({lossless:true}).toFile('dist/assets/images/wordmark.webp')
let main = read('assets/js/main.js')
if (responsive) main = main.replace('if (heroBg && heroImg)', 'if (heroBg && heroImg && heroImg !== "/'+hero+'")')
main = main.replace('src: logo, alt: heading','src: logo === "/'+logo+'" ? "/assets/images/wordmark.webp" : logo, alt: heading')
write('assets/js/main.js',main)
write('assets/js/analytics.js',read('analytics.js'))

const alt = {
  'reel-stats-1.jpg':'20.7K views, 13.5K reach, 231 interactions and 5 days 12 hours of watch time',
  'reel-stats-2.jpg':'16.4K views, 14.4K reach, 57 interactions and 1 day 3 hours of watch time',
  'reel-stats-3.jpg':'7.1K views, 3.7K reach, 511 interactions and 1 day 8 hours of watch time',
  'post-stats-original-1.jpg':'332 likes and 42 comments',
  'post-stats-original-2.jpg':'560 likes and 92 comments',
  'post-stats-original-3.jpg':'393 likes and 115 comments',
  'thumbnail-1.jpg':'Episode 22 thumbnail featuring Jacob Vogel in a red marching band uniform',
  'thumbnail-2.jpg':'Thrive 2025 thumbnail for the RPM method and bonus tips',
  'thumbnail-3.jpg':'Episode 20 thumbnail with Bob Burg and The Go-Giver book cover'
}
const pages = ['/']
const redirects = read('_redirects').trim().split(/\r?\n/).filter(line=>!line.startsWith('/podcasts/*'))
redirects.push('/index.html / 301','/index / 301')
for (const line of [...redirects]) {
  const [from,to] = line.split(/\s+/)
  if (from.startsWith('/podcasts/')) redirects.push(from+'/ '+to+' 301',from+'.html '+to+' 301')
}
const scripts = ['video-embed','podcasts'].map(s=>read('assets/js/'+s+'.js'))
const person = {'@type':'Person','@id':host+'/#ryan',name:owner,url:host+'/'}
async function render(path) {
  const project=path!=="/"
  const {document} = parseHTML(read(project?'podcast.html':'index.html'))
  const window = { location:{pathname:path,origin:host,search:''} }
  const fetch = async url => ({ok:true,json:async()=>({'/data/site.json':site,'/data/podcasts.json':shows})[url]})
  // Reuse the same grid, player, gallery, credits and text renderer as the browser.
  const context = {document, window, fetch, URL, URLSearchParams, console}
  for (const code of scripts) runInNewContext(code,context)
  await new Promise(resolve=>setImmediate(resolve))
  const one = s=>document.querySelector(s)
  const all = s=>Array.from(document.querySelectorAll(s))
  one('script[src="/assets/js/podcasts.js"]').remove()
  assert.equal(all('h1').length,1,path)
  const url = host+path
  assert.equal(one('link[rel=canonical]').getAttribute('href'),url)
  const meta = (property,content)=>{
    let el = one('meta[property="'+property+'"]')
    if (!el) { el=document.createElement('meta'); el.setAttribute('property',property); document.head.append(el) }
    el.setAttribute('content',content)
  }
  const show=project && shows.find(s=>s.name.trim()===one('#headerLabel').textContent)
  if (project) assert(show,path)
  if (!show) {
    document.title = site.seo.title || document.title
    if (site.seo.description) one('meta[name=description]').setAttribute('content',site.seo.description)
    if (responsive) {
      const style=document.createElement('style')
      style.textContent = '#heroBg{background-image:url(/assets/images/hero-960.webp)}@media(min-width:601px),(min-resolution:2.5dppx){#heroBg{background-image:url(/assets/images/hero-1600.webp)}}@media(min-width:1601px),(min-width:900px) and (min-resolution:1.5dppx){#heroBg{background-image:url(/assets/images/hero-2400.webp)}}'
      document.head.append(style)
      one('#heroBg').setAttribute('aria-label',site.hero.image_description || owner)
    }
    // The parent link already has its accessible name.
    for (const img of all('.podcast-tile img')) img.setAttribute('alt','')
  } else {
    for (const [i,img] of all('.podcast-gallery img').entries()) {
      const text=alt[img.getAttribute('src').split('/').pop()] || 'Gallery image '+(i+1)
      img.setAttribute('alt',show.name+' — '+text)
      if(img.closest('a')) img.closest('a').setAttribute('aria-label',img.alt+' (opens in a new tab)')
    }
  }
  const description=one('meta[name=description]').getAttribute('content')
  meta('og:url',url)
  meta('og:title',document.title)
  meta('og:description',description)
  const image=show ? show.image : site.hero.image
  if (image) meta('og:image',new URL(image,host).href)
  const schema=document.createElement('script')
  schema.type='application/ld+json'
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':show?'WebPage':'ProfilePage',
    name:document.title,url,description,mainEntity:show?{'@type':path==='/podcasts/2-second-decisions'?'Audiobook':'PodcastSeries',name:show.name}:person,
    ...(show?{author:person}:{})}).replaceAll('<','\\u003c')
  document.head.append(schema)
  const analytics=document.createElement('script')
  analytics.src='/assets/js/analytics.js'
  analytics.setAttribute('defer','')
  document.head.append(analytics)
  return document
}
const home=await render('/')
const hint = home.createElement('p')
hint.className='lead'
hint.style.cssText='text-align:center;margin:28px auto 0'
hint.innerHTML='New to podcast production? Explore the <a class="text-link" href="/glossary">podcast glossary</a>.'
home.querySelector('#servicesGrid').after(hint)
// Long animated anchor jumps can stop before the form when media loads.
const contactStyle=home.createElement('style')
contactStyle.textContent='html:has(#contactForm:target){scroll-behavior:auto}'
home.head.append(contactStyle)
// Re-align after late font and badge layout, unless the visitor already interacted.
const formLanding=home.createElement('script')
formLanding.textContent=`if(location.hash==='#contactForm'){
  let untouched=true
  for(const event of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(event,()=>{untouched=false},{once:true,passive:true})
  window.addEventListener('load',async()=>{
    await document.fonts.ready
    requestAnimationFrame(()=>{
      if(untouched&&location.hash==='#contactForm')document.getElementById('contactForm').scrollIntoView({behavior:'instant',block:'start'})
    })
  },{once:true})
}`
home.body.append(formLanding)
write('index.html',home.toString())
const links=Array.from(home.querySelectorAll('a.podcast-tile'),a=>a.getAttribute('href'))
assert.equal(links.length,shows.filter(s=>s.name && s.show!==false).length)
for (const path of links) {
  assert.match(path,/^\/podcasts\/[a-z0-9-]+$/)
  assert(!pages.includes(path),'Duplicate project '+path)
  const rendered=await render(path)
  write(path.slice(1)+'.html',rendered.toString())
  pages.push(path)
  redirects.push(path+'/ '+path+' 301',path+'.html '+path+' 301')
}
// The approved glossary is separate from draft articles and the CMS project list.
const glossary = JSON.parse(read('glossary.json'))
mkdirSync('dist/glossary',{recursive:true})
assert(glossary['/glossary'] && glossary['/glossary.css'])
assert.equal(Object.keys(glossary).length,69)
write('glossary.css',glossary['/glossary.css'])
for (const [path,html] of Object.entries(glossary)) {
  if (path==='/glossary.css') continue
  assert.match(path,/^\/glossary(?:\/[a-z0-9-]+)?$/)
  assert(html.includes('<link rel="canonical" href="'+host+path+'">'),path)
  assert(!html.includes('/podcast-editing'))
  assert(!html.includes('analytics.js'))
  const linked=path==='/glossary'?html.replace('</main>','<p>Putting these terms into practice? Browse the <a href="/guides">podcast guides</a>.</p></main>'):html
  write(path.slice(1)+'.html',linked.replace('</head>','<script defer src="/assets/js/analytics.js"></script></head>'))
  pages.push(path)
  redirects.push(path+'/ '+path+' 301',path+'.html '+path+' 301')
}
import {guides} from './guides.mjs'
guides({host,pages,redirects,write})
const key='2cd649021de784d7dbf674fe135cee76'
assert.equal(read(key+'.txt').trim(),key)
write(key+'.txt',key)
write('_redirects',redirects.join('\n')+'\n')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+host+p+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log('Generated',pages.length,'canonical pages')
