// Run on GitHub Actions with the public profile repository's own token.
// Keep daily snapshots off main. Do not request private contribution counts.
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const query = `query($login: String!, $endCursor: String) {
  user(login: $login) {
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      totalPullRequestReviewContributions
    }
    repositories(first: 50, after: $endCursor, ownerAffiliations: [OWNER], privacy: PUBLIC, isFork: false) {
      pageInfo { hasNextPage endCursor }
      nodes {
        visibility
        stargazerCount
        languages(first: 100, orderBy: {field: SIZE, direction: DESC}) {
          totalSize
          edges { size node { name } }
        }
      }
    }
  }
}`

function count(value) {
  assert(Number.isSafeInteger(value) && value >= 0, 'Missing or invalid GitHub count')
  return value
}

function collect(pages) {
  const totals = new Map()
  let repos = 0, stars = 0, totalBytes = 0
  for (const page of pages) {
    assert(!page.errors?.length, 'Incomplete GitHub response')
    for (const repo of page.data.user.repositories.nodes) {
      assert.equal(repo.visibility, 'PUBLIC')
      repos++
      stars += count(repo.stargazerCount)
      totalBytes += count(repo.languages.totalSize)
      for (const { size, node } of repo.languages.edges) {
        totals.set(node.name, (totals.get(node.name) ?? 0) + count(size))
      }
    }
  }
  assert(!pages.at(-1).data.user.repositories.pageInfo.hasNextPage)
  assert(totalBytes > 0, 'No language data. Keep the existing cards.')

  const activity = pages[0].data.user.contributionsCollection
  const stats = [
    ['Commits', count(activity.totalCommitContributions)],
    ['Pull requests', count(activity.totalPullRequestContributions)],
    ['Issues opened', count(activity.totalIssueContributions)],
    ['Code reviews', count(activity.totalPullRequestReviewContributions)],
    ['Repositories', repos],
    ['Stars earned', stars],
  ]
  const languages = [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5)
  // totalSize includes small languages omitted by the per-repository page limit.
  const remainder = totalBytes - languages.reduce((sum, [, size]) => sum + size, 0)
  assert(remainder >= 0)
  if (remainder) languages.push(['Other', remainder])
  // Allocate the final tenths by largest remainder so the displayed shares add to 100%.
  const shares = languages.map(([label, bytes]) => {
    const units = bytes * 1000 / totalBytes
    return { label, tenths: Math.floor(units), fraction: units % 1 }
  })
  const extra = 1000 - shares.reduce((sum, item) => sum + item.tenths, 0)
  const byFraction = [...shares].sort((a, b) => b.fraction - a.fraction)
  for (const item of byFraction.slice(0, extra)) item.tenths++
  return { stats, languages: shares.map(({ label, tenths }) => [label, tenths / 10]) }
}

function escapeXml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

const icons = [
  '<circle cx="12" cy="12" r="5"/><path d="M1 12h6m10 0h6"/>',
  '<circle cx="5" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M5 8v13M18 16V9q0-4-4-4h-3m3-3-3 3 3 3"/>',
  '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
  '<path d="M2 3h20v15H10l-5 4v-4H2zM8 10l3 3 5-6"/>',
  '<path d="M20 17V2H6a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h14m-17 3q0 3 3 3h14v-2m-12-14v6"/>',
  '<path d="M12 1l3.4 7 7.6 1-5.5 5.5L19 22l-7-3.6L5 22l1.5-7.5L1 9l7.6-1Z"/>',
]
const colors = ['#ffb283', '#afabff', '#67dfcc', '#fb8cb1', '#ffe29d', '#9caac9']

function statRows(stats) {
  return stats.map(([name, value], i) => `
    <g transform="translate(0 ${88 + 32 * i})">
      <g transform="translate(27 -17) scale(.83)" color="#ffb283" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" fill="none">${icons[i]}</g>
      <text x="61">${name}</text>
      <path d="M216 -6H365" stroke="#9486b2" stroke-width="2" stroke-dasharray="2 6" opacity=".48"/>
      <text class="value" x="451">${value.toLocaleString('en-US')}</text>
    </g>`).join('')
}

function percent(value) {
  return value < .1 ? '&lt;0.1%' : value.toFixed(1) + '%'
}

function languageRows(languages) {
  return languages.map(([name, share], i) => `
    <g transform="translate(0 ${88 + 32 * i})">
      <circle cx="35" cy="-7" r="6" fill="${colors[i]}"/>
      <text x="54" ${name.length > 13 ? 'textLength="151" lengthAdjust="spacingAndGlyphs"' : ''}>${escapeXml(name)}</text>
      <rect x="216" y="-12" width="149" height="10" rx="5" fill="#474267"/>
      <rect x="216" y="-12" width="${(1.49 * share).toFixed(2)}" height="10" rx="5" fill="${colors[i]}"/>
      <text class="value" x="451">${percent(share)}</text>
    </g>`).join('')
}

// The two skylines share a horizon with the Osaka cover.
function card(title, description, rows, night = false) {
  const accent = night ? '#a8abff' : '#ffad7b'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="398" height="272" viewBox="0 0 480 328" role="img" aria-labelledby="title description">
  <title id="title">${title}</title>
  <desc id="description">${description}</desc>
  <style>
    text{font:500 21px "Helvetica Neue",Arial,sans-serif;fill:#fff8ed}
    .heading{font-size:33px;letter-spacing:-1px;font-weight:700}
    .value{font-weight:700;font-variant-numeric:tabular-nums;text-anchor:end}
    @keyframes glow{50%{opacity:.3}}
    @keyframes travel{from{transform:translateX(480px)}to{transform:translateX(-148px)}}
    @media(prefers-reduced-motion:no-preference){
      .spark{animation:glow 4s ease-in-out infinite}
      .train{animation:travel 12s -${night ? 8 : 3}s linear infinite}
    }
  </style>
  <defs>
    <linearGradient id="dusk" x2="0" y2="1">
      <stop stop-color="#101530"/><stop offset=".63" stop-color="#1f2046"/>
      <stop offset=".8" stop-color="${night ? '#32366b' : '#523361'}"/>
      <stop offset=".94" stop-color="${night ? '#977bb8' : '#f48a82'}"/>
    </linearGradient>
    <pattern id="lit" width="24" height="13" patternUnits="userSpaceOnUse">
      <path fill="#222044" d="M0 0h24v13H0z"/>
      <path fill="${accent}" d="M2 2h3v4H2zM13 2h3v4h-3zM18 8h3v3h-3z"/>
      <path fill="#826797" d="M8 8h3v3H8zM19 2h3v4h-3z"/>
    </pattern>
  </defs>
  <rect width="480" height="328" fill="url(#dusk)"/>
  <g fill="#ffe2aa" class="spark">
    <path d="M320 23l1 5 5 1-5 1-1 5-1-5-5-1 5-1zM370 32h3v3h-3zM391 14h2v2h-2zM458 21h3v3h-3zM347 44h2v2h-2zM356 14h2v2h-2z"/>
  </g>
  ${night ? '<path fill="#fff1c7" d="M436 15a19 19 0 1 0 13 32 20 20 0 0 1-13-32Z"/>' :
    '<circle cx="424" cy="37" r="20" fill="#ffd397"/><path d="M392 40h45m-32 7h53m-50 7h31" stroke="#171b3b" stroke-width="3"/>'}
  <text class="heading" x="26" y="48">${title}</text>
  ${rows}
  <g transform="${night ? 'translate(480) scale(-1 1)' : 'translate(0)'}">
    <path fill="#4d4379" d="M0 292h26v-9h24v6h33v-14h29v20h29v-6h35v-8h24v9h69v-10h16v-10h18v25h54v-10h32v-7h16v18h54v-10h21v30H0z"/>
    <path fill="url(#lit)" d="M0 310v-15h9v-21h18v9h12v26h9v-13h18v-7h10v19h35v-21h16v7h21v14h12v-17h40v13h36v-14h17v-7h16v28h31v-16h26v12h34v-14h17v18h64v-24h15v8h24v18H0z"/>
    <path d="M397 311l9-29v-15h8v15l10 29m-23-13 16-9m2 9-16-9m7-23v-6" fill="none" stroke="#191939" stroke-width="3"/>
    <path fill="#191939" d="M401 264h18v7h-18zM399 285h22v4h-22z"/>
    <path fill="#ffaf82" d="M403 266h14v2h-14zM404 286h12v1h-12zM409 271h2v12h-2z"/>
    <path class="spark" fill="#ff9474" d="M408 258h4v4h-4z"/>
  </g>
  <path fill="#12162f" d="M0 311h480v17H0z"/>
  <g transform="translate(120 0)"><g class="train"><g transform="translate(-120 0)">
    <path fill="#f18a7a" d="M0 311v-5l5-6h140v11z"/>
    <path stroke="#fff1c1" d="M8 305h135" stroke-width="5" stroke-dasharray="7 3"/>
    <path stroke="#352341" d="M50 300v11m48-11v11" stroke-width="2"/>
  </g></g></g>
  <path stroke="${accent}" d="M0 312h480" opacity=".55"/>
  <path stroke="#49436c" stroke-width="4" stroke-dasharray="21 10 7 14" d="M5 321h470"/>
</svg>\n`
}

const owner = process.env.GITHUB_REPOSITORY_OWNER
assert(owner && process.env.GH_TOKEN, 'Run from the profile workflow')
const pages = JSON.parse(execFileSync('gh', [
  'api', 'graphql', '--paginate', '--slurp', '-f', 'query=' + query, '-f', 'login=' + owner,
], { encoding: 'utf8' }))

const { stats, languages } = collect(pages)
const counts = stats.map(([key, value]) => key + ' ' + value).join(', ')
const shares = languages.map(([key, value]) => escapeXml(key) + ' ' + percent(value)).join(', ')
const dir = process.env.RUNNER_TEMP
writeFileSync(join(dir, 'stats.svg'), card('GitHub Stats', counts, statRows(stats)))
writeFileSync(join(dir, 'languages.svg'), card('Top Languages', shares, languageRows(languages), true))
