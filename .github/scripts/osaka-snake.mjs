// Frame the SVG produced by Platane/snk. Its calendar, path and timing stay intact.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const [, , input, output] = process.argv
const source = readFileSync(input, 'utf8')
const parsed = source.match(/^<svg [^>]*viewBox="-16 -32 (\d+) 192"[^>]*>([\s\S]+)<\/svg>\s*$/)
assert(parsed, 'Unexpected snk viewport')
const width = Number(parsed[1]) - 32
const body = parsed[2]
assert(width % 16 === 0 && width >= 52 * 16 && width <= 54 * 16)
assert.equal(body.match(/<rect class="c[ "]/g)?.length, 7 * width / 16, 'Incomplete grid')
assert(body.includes('@keyframes s0') && body.includes('class="s s0"'))
assert(!/<(?!\/?(?:desc|style|rect)\b)|\bon\w+\s*=|@import|url\s*\(/i.test(body), 'Unexpected SVG content')

// Place the original collection bar along the bridge, below the snake's path.
const grid = body.replace(/(?:<rect class="u [^>]*\/>)+/, bars =>
  '<g transform="translate(0 140) scale(1 .5)">' + bars + '</g>')
const colors = ['#34375c', '#8076c1', '#c78dd0', '#ff977f', '#ffe099']
const legend = colors.map((color, i) =>
  `<rect x="${i * 22}" y="-14" width="16" height="16" rx="3" fill="${color}"/>`).join('')
const spokes = Array.from({ length: 16 }, (_, i) => `
  <g transform="rotate(${i * 22.5})">
    <path stroke="#ef91a2" d="M0 0V-30"/>
    <circle cy="-31" r="2.7" fill="${i % 2 ? '#ffad7b' : '#ffe7a4'}"/>
  </g>`).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width + 48} 338" width="800" role="img" aria-labelledby="title detail">
<title id="title">Contribution Snake</title>
<desc id="detail">A mint snake follows the GitHub contribution calendar above Osaka Castle and a riverside Ferris wheel. Brighter tiles represent more contributions.</desc>
<defs>
  <linearGradient id="sky" x2="0" y2="1">
    <stop stop-color="#101530"/><stop offset=".52" stop-color="#1f2046"/>
    <stop offset=".69" stop-color="#5b4076"/><stop offset=".87" stop-color="#fa907e"/>
  </linearGradient>
  <linearGradient id="river" x2="0" y2="1">
    <stop stop-color="#825381"/><stop offset="1" stop-color="#161938"/>
  </linearGradient>
  <pattern id="windows" patternUnits="userSpaceOnUse" width="27" height="19">
    <path fill="#222044" d="M0 0h27v19H0z"/>
    <path fill="#ad92ce" d="M2 2h4v4H2zM20 2h4v4h-4zM8 11h4v4H8z"/>
    <path fill="#ffbf8a" d="M2 11h4v4H2zM14 2h4v4h-4zM20 11h4v4h-4z"/>
  </pattern>
  <pattern id="face" width="1" height="1" viewBox="0 0 16 16">
    <path fill="#9affdc" d="M0 0h16v16H0z"/>
    <path fill="#17213d" d="M3 5h3v4H3zM10 5h3v4h-3z"/>
  </pattern>
  <g id="roof">
    <path fill="#ffd4a0" d="M-19 0h38v10h-38z"/>
    <path fill="#382d52" d="M-14 2h5v7h-5zM-2 2h4v7h-4zM9 2h5v7H9z"/>
    <path fill="#172043" d="M-31 1l10-4 13-6L0-16 8-9 21-3 31 1Z"/>
    <path fill="none" stroke="#66c9b3" stroke-width="2" d="M-31-2l6 2h14L0-9 11 0h14l6-2"/>
  </g>
</defs>
<style>
  text{font:500 20px "Helvetica Neue",Arial,sans-serif;fill:#fff8ed}
  .heading{font-size:32px;font-weight:700;letter-spacing:-1px}
  @keyframes turn{to{transform:rotate(360deg)}}
  @keyframes shimmer{50%{opacity:.42;transform:translateX(6px)}}
  @media(prefers-reduced-motion:no-preference){
    .wheel{animation:turn 42s linear infinite}
    .reflection{animation:shimmer 4s ease-in-out infinite}
  }
</style>
<rect width="100%" height="338" fill="url(#sky)"/>
<text class="heading" x="24" y="46">Contribution Snake</text>
<path fill="#ffe1a3" d="M355 27l2 5 5 2-5 1-2 6-1-6-6-1 6-2zM458 17h3v3h-3zM536 39h3v3h-3zM605 21l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>
<g transform="translate(${width - 140} 42)">
  <text x="-13" text-anchor="end">Less</text>${legend}<text x="116">More</text>
</g>
<g transform="scale(${(width + 48) / 896} 1)">
  <!-- Dusk over the river -->
  <circle cx="569" cy="282" r="41" fill="#ffd99a"/>
  <path fill="#dc859b" d="M512 257h37v-3h42v4h-79zM561 265h81v3h-81zM287 245h94v2h-94z"/>
  <path fill="#784e85" d="M0 277l85-14 92 9 79-11 27 5 65-10 98 20 92-7 49 6 113-12 96 13 100-21v50H0Z"/>
  <path fill="#4a3b71" d="M0 291v-23h90v21h96v-29h25v14h41v-26h21v21h14v-11h25v26h58v-12h39v-20h29v17h22v-6h28v18h46v-10h14v13h61v-18h36v-18h16v-9h6v9h9v29h74v12h71v-27h30v-15h25v54H0Z"/>
  <g transform="translate(124 236)">
    <path fill="#171b3b" d="M-34 37h68l16 22H-50Z"/>
    <path stroke="#ffd286" stroke-width="3" d="M-7-13v7M7-13v7"/>
    <use href="#roof" transform="scale(.67)"/>
    <use href="#roof" transform="translate(0 11) scale(.92)"/>
    <use href="#roof" transform="translate(0 24) scale(1.16)"/>
    <use href="#roof" transform="translate(0 38) scale(1.4)"/>
  </g>
  <g transform="translate(767 253)">
    <circle r="31" fill="none" stroke="#ffb88a" stroke-width="2"/>
    <g class="wheel">${spokes}</g>
    <path d="M-17 42L0 0l17 42" fill="none" stroke="#372951" stroke-width="5"/>
    <circle r="5" fill="#ffe5a6"/>
  </g>
  <path fill="url(#windows)" d="M0 299V250H29V265H46V275H62V284H94V299H159V285H183V271H209V282H228V263H248V286H282V272H302V255H329V263H345V290H363V274H395V263H407V278H429V283H463V252H486V267H502V289H530V280H557V289H586V284H618V272H638V289H683V253H709V265H721V284H751V294H789V282H818V252H840V263H860V239H883V268H896V300Z"/>
  <rect y="303" width="896" height="35" fill="url(#river)"/>
  <path stroke="#181b3b" stroke-width="11" stroke-dasharray="16 66" d="M30 307H880M30 315H880"/>
  <path fill="#141931" d="M0 294h896v11H0z"/>
  <path stroke="#a97ca5" d="M0 304h896"/>
  <g class="reflection" stroke-width="2" fill="none">
    <path stroke="#ffa57c" d="M42 323h18m45-11h31m-41 5h49m-22 6h11m68 4h25m42-14h20m35 8h27m76-8h17m94 4h60m-47 5h31m-14 6h16m92-17h17m38 14h16m19-13h42m-38 7h26m-14 5h13m73-10h20"/>
    <path stroke="#a89acf" d="M0 318h23m93 10h10m51-8h18m88 4h15m55-13h31m11 15h23m63-10h25m-17 8h27m93-4h18m32 5h14m29-12h19m90 12h26m20-5h33"/>
  </g>
</g>
<g transform="translate(24 84)">${grid}</g>
<style>
  :root{--ce:${colors[0]};--cb:#151a39;--cs:#63edce;${colors.map((c, i) => '--c' + i + ':' + c).join(';')}}
  .s{stroke:#121b36;stroke-width:1.3}
  .s.s0{fill:url(#face)}
  @media(prefers-reduced-motion:reduce){.s,.c,.u{animation:none!important}}
</style>
</svg>\n`

writeFileSync(output, svg)
