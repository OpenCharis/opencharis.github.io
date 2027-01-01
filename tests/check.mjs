import {readFileSync as read, existsSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import assert from 'node:assert/strict'
import '../src/build.mjs'

const pages=['index.html','manifiesto.html','diseno.html','en/index.html','en/manifesto.html','en/design.html']
for (const file of pages) {
  const page=read('docs/'+file,'utf8')
  const lang=file.startsWith('en/')?'en':'es'
  assert(page.includes('<html lang="'+lang+'">'))
  assert.equal(page.match(/<h1>/g)?.length,1)
  assert.equal(page.match(/rel="alternate"/g)?.length,2)
  assert(!page.includes('undefined'))
  for (const [,url] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if(url.startsWith('https://')) continue
    const [path,id]=url.split('#')
    const target=path?resolve('docs',dirname(file),path):resolve('docs',file)
    assert(existsSync(target),file+' → '+url)
    if(id) assert(read(target,'utf8').includes('id="'+id+'"'),file+' → #'+id)
  }
  if(file.endsWith('index.html')) {
    assert(page.includes('https://opencharis.github.io/kairos/#/'+lang+'/home'))
    assert(page.includes('OpenCharis/kairos/releases/download/v1.4.0-beta.1/Kairos-1.4.0-beta.1.apk'))
    assert(page.includes('OpenCharis/kairos/blob/main/PLATFORMS'+(lang==='es'?'':'.en')+'.md'))
    for(const asset of ['journey','phone']){
      assert(page.includes('kairos/'+asset+'-'+lang+'.webp" alt="'))
      assert(!page.includes('kairos/'+asset+'-'+lang+'.webp" alt=""'))
    }
    assert(page.includes('https://opencharis.github.io/ebenezer/#/'+lang+'"'))
    assert(page.includes('https://opencharis.github.io/ebenezer/'+(lang==='es'?'privacidad':'privacy')+'.html'))
    assert(page.includes('OpenCharis/ebenezer'+(lang==='es'?'"':'/blob/main/README.en.md"')))
    assert(page.includes('OpenCharis/ebenezer/releases/download/v0.3.4/Ebenezer-0.3.4.apk'))
    for(const asset of ['today','memories']) assert(new RegExp('ebenezer/'+asset+'-'+lang+'\\.webp" alt="[^"]').test(page))
    assert.equal(page.match(/<article class="card">/g)?.length,2)
    assert.equal(page.match(/issues\/new\?title=/g)?.length,2)
  }
}
for(const sheet of ['site','system']){
  const css=read('docs/assets/'+sheet+'.css','utf8')
  for(const [,asset] of css.matchAll(/url\(([^)]+)\)/g)) assert(existsSync('docs/assets/'+asset),asset)
}
console.log('6 pages · ES + EN · internal links, fragments and assets OK')
