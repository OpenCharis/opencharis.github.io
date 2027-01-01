import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs'
import {deepStrictEqual} from 'node:assert'
import {drawing, icon} from './art.mjs'

const org = 'https://github.com/OpenCharis'
const ideas = org + '/.github/issues/new'
const source = org + '/opencharis.github.io'
const paths = {
  es: {home:'index.html', manifesto:'manifiesto.html', design:'diseno.html'},
  en: {home:'en/index.html', manifesto:'en/manifesto.html', design:'en/design.html'}
}
const languages = Object.keys(paths)
const texts = Object.fromEntries(languages.map(lang=>[lang,JSON.parse(read('src/'+lang+'.json','utf8'))]))
function shape(value) {
  if (typeof value !== 'object') return typeof value
  return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,shape(v)]))
}
deepStrictEqual(shape(texts.es),shape(texts.en))
mkdirSync('docs/en',{recursive:true})
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

// Render the small Markdown subset used by the two Charis manifestos.
function manifesto(lang) {
  const name = lang==='es'?'MANIFIESTO':'MANIFESTO'
  const blocks = read('src/'+name+'.md','utf8').trim().split(/\n\n+/)
  return blocks.map(block => {
    const s = escape(block).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
      .replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2">$1</a>')
    if(s.startsWith('# ')) return '<h1>'+s.slice(2)+'</h1>'
    if(s.startsWith('## ')) return '<h2>'+s.slice(3)+'</h2>'
    if(s.startsWith('- ')) return '<ul>'+s.split('\n').map(l=>'<li>'+l.slice(2)+'</li>').join('')+'</ul>'
    return '<p>'+s+'</p>'
  }).join('\n')
}

function page(lang, key) {
  const es = lang==='es', home = key==='home', t = texts[lang]
  const root = es?'':'../', assets = root+'assets/'
  const link = (id,l=lang)=>root+paths[l][id]
  const anchor = id=>(home?'':link('home'))+'#'+id
  const title = home?t.title:t[key]+' · Charis'
  const nav = `<a href="${anchor('projects')}">${t.projects}</a>
  <a href="${link('manifesto')}"${key==='manifesto'?' aria-current="page"':''}>${t.manifesto}</a>
  <a href="${anchor('join')}">${t.join}</a>`
  const brand = org+'/brand'+(es?'':'/blob/main/README.en.md')
  const guide = org+'/.github/blob/main/CONTRIBUTING.md'+(es?'':'#english')
  const button = (url,text,arrow='up',cls='button')=>`<a class="${cls}" href="${escape(url)}">${text} ${icon(arrow)}</a>`
  const actions = `<div class="actions">${button(anchor('projects'),t.explore,'down')}${button(link('manifesto'),t.read,'right','text-link')}</div>`
  const header = `<a class="skip" href="#main">${t.skip}</a>
    <header class="wrap mast">
    <a class="logo" href="${link('home')}" aria-label="Charis · ${t.home}"><img width="144" height="36" src="${assets}brand/charis.svg" alt="Charis"></a>
    <nav class="wide" aria-label="${t.nav}">${nav}</nav>
    <div class="utilities">
    <nav class="languages" aria-label="${t.lang}">${icon('globe')}${languages.map(l=>`<a href="${link(key,l)}" lang="${l}" hreflang="${l}" aria-label="${l==='es'?'ES · Español':'EN · English'}"${l===lang?' aria-current="page"':''}>${l.toUpperCase()}</a>`).join('<span aria-hidden="true">/</span>')}</nav>
    <a class="github" href="${org}">${icon('github')} GitHub ${icon('up')}</a>
    <details class="mobile"><summary aria-label="${t.menu}">${icon('menu')}</summary><nav aria-label="${t.nav}">${nav}<a href="${org}">GitHub ${icon('up')}</a></nav></details>
    </div></header>`
  const cards = t.projectList.map(({name,type,copy},i)=>{
    const url = ideas+'?'+new URLSearchParams({title:t.ideaSubject+' '+name,body:t.ideaBody})
    return `<article class="card">${drawing(i)}<h3>${name}</h3><div class="label">${type}</div>
    <p>${copy}</p><a class="text-link" href="${escape(url)}">${t.discuss}<span class="sr"> · ${name}</span> ${icon('up')}</a></article>`
  }).join('\n')
  const repo = name=>org+'/'+name
  const doc = (name,file)=>repo(name)+'/blob/main/'+file+(es?'':'.en')+'.md'
  const readme = name=>es?repo(name):doc(name,'README')
  const k = t.kairos, e = t.ebenezer
  const apk = {kairos:repo('kairos')+'/releases/download/v1.4.0-beta.1/Kairos-1.4.0-beta.1.apk', ebenezer:repo('ebenezer')+'/releases/download/v0.3.4/Ebenezer-0.3.4.apk'}
  const feature = ({id,name,text,actions,links,screens})=>`<section class="launch ${id}" aria-labelledby="${id}">
    <div class="wrap feature">
      <div class="feature-copy">
        <p class="label">${text.category}</p>
        <h2 id="${id}"><img width="66" height="66" src="${assets}${id}/${id}.svg" alt="">${name}</h2>
        <h3>${text.headline}</h3>
        <p>${text.body}</p><p>${text.features}</p>
        <div class="actions">${actions}</div>
        <div class="feature-links">${links.map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</div>
      </div>
      <div class="screens">
        ${screens.map(([file,height,alt])=>`<img loading="lazy" decoding="async" width="540" height="${height}" src="${assets}${id}/${file}-${lang}.webp" alt="${escape(alt)}">`).join('\n        ')}
      </div>
    </div>
    </section>`
  const featured = '<div id="projects">'+[
    feature({id:'kairos',name:'Kairós',text:k,
      actions:button('https://opencharis.github.io/kairos/#/'+lang+'/home',k.open)+button(apk.kairos,k.android,'down','text-link'),
      links:[[doc('kairos','PLATFORMS'),k.install],[readme('kairos'),k.source]],
      screens:[['journey',1171,k.altMap],['phone',1171,k.altHome]]}),
    feature({id:'ebenezer',name:'Ebenezer',text:e,
      actions:button('https://opencharis.github.io/ebenezer/#/'+lang,e.open)+button(apk.ebenezer,e.android,'down','text-link'),
      links:[[readme('ebenezer')+(es?'#instalar':'#install'),e.install],['https://opencharis.github.io/ebenezer/'+(es?'privacidad':'privacy')+'.html',e.privacy],[readme('ebenezer'),e.source]],
      screens:[['memories',1080,e.altMemories],['today',1080,e.altToday]]})
  ].join('\n')+'</div>'
  const landing = `<main id="main">
    <section class="hero"><div class="wrap intro">
    <h1>${t.headline[0]}<br><em>${t.headline[1]}</em></h1>
    <p>${t.description}</p>${actions}</div>
    <a class="verse" href="${escape(t.verseLink)}"><span class="sr">${t.inspired} </span>${t.verse}</a></section>
    ${featured}
    <section class="wrap projects" id="ideas">
    <div class="eyebrow">${t.projects}</div><h2>${t.ideas}</h2><p class="lead">${t.intro}</p>
    <div class="grid">${cards}</div><p class="note">${t.public}</p></section>
    <section id="join" class="join"><div class="wrap"><img width="58" height="58" alt="" src="${assets}brand/simbolo.svg">
    <div class="eyebrow">${t.participate}</div><h2>${t.invitation}</h2><p class="lead">${t.invitationBody}</p>
    <div class="actions">${button(guide,t.contribute)}${button(ideas,t.suggest,'up','text-link')}</div></div></section>
    </main>`
  const design = `<h1>${t.guideTitle}</h1><p>${t.guideIntro}</p>
    <h2>${t.colors}</h2><div class="palette">${['#173F34','#ACB69B','#F3E2C4','#FBF4E6','#C2562B'].map((hex,i)=>`<div><div style="background:${hex}"></div>${t.palette[i]}<br><code>${hex}</code></div>`).join('')}</div>
    <p>${t.colorUse}</p><h2>${t.type}</h2><p>${t.typeUse}</p>
    <div class="sample">Fraunces <em>${es?"Cursiva":"Italic"}</em></div><p>Inter · Aa Bb Ññ ¿? ¡! 123</p>
    <h2>${t.components}</h2><p>${t.componentUse}</p>${actions}
    <h2>${t.spacing}</h2><p>${t.spacingUse}</p><img src="${assets}brand/charis.svg" alt="Charis" width="200" height="50">
    <p>${button(org+'/brand/archive/refs/heads/main.zip',t.download,'down','text-link')}</p>`
  const content = home?landing:`<main id="main" class="reading">${key==='manifesto'?manifesto(lang):design}
    <hr>${button(link('home'),t.back,'right','text-link')}</main>`
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${t.description}">
<meta name="theme-color" content="#FBF4E6">
<link rel="icon" href="${assets}brand/simbolo.svg">
${languages.map(l=>`<link rel="alternate" hreflang="${l}" href="${link(key,l)}">`).join('\n')}
<link rel="preload" as="font" type="font/woff2" crossorigin href="${assets}fonts/Fraunces.woff2">
<link rel="stylesheet" href="${assets}system.css"><link rel="stylesheet" href="${assets}site.css">
</head>
<body class="${key}">
${header}
${content}
<footer><div class="wrap"><div class="closing"><a class="logo" href="${link('home')}"><img src="${assets}brand/charis-inverso.svg" alt="Charis" width="136" height="34"></a><em>${t.tagline}</em></div>
<nav aria-label="${t.footer}"><a href="${link('manifesto')}">${t.manifesto}</a><a href="${link('design')}">${t.design}</a><a href="${brand}">${t.brand}</a><a href="${source}">${t.source} ${icon('up')}</a></nav>
<details><summary>${t.privacy}</summary><p>${t.privacyText} <a href="${t.privacyURL}">${t.privacyLink}</a></p></details></div></footer>
</body></html>\n`
}

for (const lang of languages) {
  for (const [key,path] of Object.entries(paths[lang])) write('docs/'+path,page(lang,key))
}
