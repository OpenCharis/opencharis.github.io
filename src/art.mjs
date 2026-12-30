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

const cairn = `<path d="M20 88Q18 76 35 71Q85 63 100 80Q110 94 87 95L32 95Q21 95 20 88Z
M29 61Q33 49 67 48Q94 47 93 58Q90 68 64 68Q22 73 29 61Z
M43 40Q44 31 68 29Q81 29 78 38Q75 46 52 46Q41 46 43 40Z"/>
<path stroke-width="1.4" d="M29 85q4-7 17-8m-14 11 6-4m-1 6 5-4m-2-26 13-6m-9 9 10-5m-2-19 10-5M9 96h101M36 102h45"/>`
const book = `<path d="M60 92Q46 79 15 79V30Q47 27 60 41Q73 27 105 30V79Q74 79 60 92ZM60 41V92"/>
<path d="M15 37H8V87Q37 84 54 94H66Q79 85 112 87V37H105M85 31V61L92 55L98 59V30"/>
<path stroke-width="1.5" d="M24 43Q38 42 51 49M24 51Q38 50 51 57M24 59Q38 58 51 65M24 67Q38 66 44 69M70 73Q80 68 96 67M70 65L78 62M70 57L78 54M70 49L78 46"/>`
const grain = `<path d="M47 104Q65 67 62 30M52 93Q31 75 28 55Q52 72 52 93ZM58 87Q72 64 95 58Q80 76 58 87Z"/>
<path d="M62 36Q52 25 64 11Q72 26 62 36Z"/>
${[0,1,2].map(n=>`<g transform="translate(${-n*n} ${n*14})"><path d="M62 48Q45 44 44 24Q61 31 62 48ZM62 48Q78 44 81 25Q65 29 62 48Z"/></g>`).join('')}`
export function drawing(i) {
  return `<svg class="drawing" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">
  <circle fill="currentColor" opacity=".08" stroke="none" cx="60" cy="60" r="49"/>
  ${[cairn,grain,book][i]}
  <path fill="currentColor" stroke="none" d="M29 12Q30 21 37 22Q30 23 29 32Q28 23 21 22Q28 21 29 12M93 8Q94 14 99 15Q94 16 93 22Q92 16 87 15Q92 14 93 8"/>
  </svg>`
}
