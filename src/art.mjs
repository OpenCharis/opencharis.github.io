const icons = {
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  up: '<path d="M5 19 19 5M6 5h13v13"/>',
  menu: '<path d="M2 7h20M2 17h20"/>',
  globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.8-.25.8-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.07 1.78 1.19 1.78 1.19 1.04 1.78 2.71 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.46-2.3 1.2-3.12-.12-.29-.52-1.47.12-3.07 0 0 .98-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.74.82 1.2 1.85 1.2 3.12 0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.06.79 2.15v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>'
}
export function icon(name) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
}

const wall = `<path d="M22 94V47H32V54H42V47H52V54H62V47H72L68 58L75 68L69 78L77 94ZM15 94H107"/>
<path stroke-width="1.5" d="M22 64H72M22 74H71M22 84H72M36 64V74M54 64V74M29 74V84M46 74V84M62 74V84M38 84V94M56 84V94M30 54V64M47 54V64M63 54V64"/>
<path d="M42 47V20L60 26L42 33M83 58L95 55L98 66L86 69ZM85 80H100V94H85Z"/>
<path stroke-width="1.4" d="M84 46Q90 43 95 46M104 70L108 76"/>`
const grain = `<path d="M47 104Q65 67 62 30M52 93Q31 75 28 55Q52 72 52 93ZM58 87Q72 64 95 58Q80 76 58 87Z"/>
<path d="M62 36Q52 25 64 11Q72 26 62 36Z"/>
${[0,1,2].map(n=>`<g transform="translate(${-n*n} ${n*14})"><path d="M62 48Q45 44 44 24Q61 31 62 48ZM62 48Q78 44 81 25Q65 29 62 48Z"/></g>`).join('')}`
export function drawing(i) {
  return `<svg class="drawing" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">
  <circle fill="currentColor" opacity=".08" stroke="none" cx="60" cy="60" r="49"/>
  ${[grain,wall][i]}
  <path fill="currentColor" stroke="none" d="M29 12Q30 21 37 22Q30 23 29 32Q28 23 21 22Q28 21 29 12M93 8Q94 14 99 15Q94 16 93 22Q92 16 87 15Q92 14 93 8"/>
  </svg>`
}
