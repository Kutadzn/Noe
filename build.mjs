import { writeFileSync } from 'node:fs'
import { club, courses, programs, rates } from './src/club.mjs'
import { copy } from './src/copy.mjs'
import { legal } from './src/legal.mjs'

const pages = { fr: ['index.html', 'cgv.html', 'mentions-legales.html'], en: ['en.html', 'terms.html', 'legal-notice.html'] }
const wordmark = '<span class="brand" translate="no">Ascension</span>'
writeFileSync(new URL('./public/catalog.js', import.meta.url),
  'const catalog = ' + JSON.stringify({ programs, courses, prices: [rates(false), rates(true)] }, null, 2) + '\n')

function details(label, text) {
  return `<details><summary>${label}</summary><div class="answer">${text}</div></details>`
}

for (const lang of ['fr','en']) {
  const en = lang === 'en'
  const other = en ? 'fr' : 'en'
  const t = (fr, eng) => en ? eng : fr
  const x = copy(en)
  const money = rates(en)
  const path = pages[lang]
  const langLink = (i, full = false) => {
    const text = full ? t('English', 'Français') : other.toUpperCase()
    const label = full ? text : t('EN · Switch to English', 'FR · Passer en français')
    return `<a class="lang" href="${pages[other][i]}" lang="${other}" hreflang="${other}" aria-label="${label}">${text}</a>`
  }
  const login = `<a class="login" href="app.html?l=${lang}">${x.logIn}</a>`
  function save(i, title, body) {
    const home = i === 0
    const absolute = (locale) => club.origin + '/' + pages[locale][i].replace('index.html', '')
    const desc = home ? x.description : title
    const document = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="${home ? '#FCFCFC' : '#0B0C0E'}">
  <link rel="canonical" href="${absolute(lang)}">
  <link rel="alternate" hreflang="fr" href="${absolute('fr')}">
  <link rel="alternate" hreflang="en" href="${absolute('en')}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${t('fr_FR', 'en_GB')}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${absolute(lang)}">
  <meta property="og:image" content="${club.origin}/assets/ascension-${lang}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${t('Noé, créateur d’Ascension Club', 'Noé, founder of Ascension Club')}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="assets/logo-mark.png">
  <link rel="apple-touch-icon" href="assets/icon-180.png">
  <link rel="preload" href="fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css">
  <script src="language.js" defer></script>${home ? '\n  <script src="site.js" defer></script>' : ''}
</head>
<body id="haut"${home ? '' : ' class="document"'}>
  <a class="skip" href="#contenu">${t('Aller au contenu', 'Skip to content')}</a>
${body}
</body>
</html>
`
    writeFileSync(new URL('./public/' + path[i], import.meta.url), document)
  }

  const coursesList = `<ul class="courses">${courses.map(([fr,eng,n]) =>
    `<li><span>${t(fr, eng)}</span><span>${n} ${x.stats[1][1]}</span></li>`).join('')}</ul>`

  const cards = programs.map(([image,fr,eng,weeks]) => `
        <li><figure>
          <img loading="lazy" decoding="async" src="assets/${image}.webp" width="480" height="640" alt="">
          <figcaption><strong>${t(fr,eng)}</strong><span>${weeks} ${t('semaines','weeks')}</span></figcaption>
        </figure></li>`).join('')

  const introLabel = `${x.start} · ${money.month}/${x.month}`
  const plans = Object.entries(club.offers).map(([id,offer]) => {
    const annual = id === 'year'
    const label = annual ? t('Annuel','Yearly') : t('Mensuel','Monthly')
    const note = annual ? `${t('Soit ','Equivalent to ')}${money.equivalent}/${x.month}` : x.flexibility
    const badge = annual ? `<span class="flag">${money.saving} ${t('mois offerts','months free')}</span>` : ''
    return `<label class="offer ${id}">
          <input type="radio" name="plan" value="${id}" data-price="${money[id]}/${x[id]}" data-url="${offer.url}&amp;l=${lang}" ${annual ? '' : 'checked'}>
          <span class="plan-name">${label}</span>
          <span class="price">${money[id]} <small>/${x[id]}</small></span>
          <span class="note">${note}</span>${badge}
        </label>`
  }).join('\n        ')

  save(0, x.title, `  <header class="portrait">
    <img class="photo" src="assets/hero_noe-900.webp" srcset="assets/hero_noe-640.webp 640w, assets/hero_noe-900.webp 900w" sizes="(min-width: 900px) 57vw, (max-width: 480px) 100vw, 900px" width="900" height="1151" fetchpriority="high" alt="${t('Noé, créateur d’Ascension Club', 'Noé, founder of Ascension Club')}">
    <div class="top">${wordmark}<nav aria-label="${t('Accès au Club','Club access')}">${langLink(0)}${login}</nav></div>
    <span class="tag">45 → 75 KG</span>
    <div class="shade"></div>
  </header>
  <main>
    <div class="opening">
      <div class="desktop-brand" aria-hidden="true">${wordmark}</div>
      <div class="intro wrap">
        <h1 id="contenu" tabindex="-1">${x.headline[0]}<br>${x.headline[1]}<br><em>${x.headline[2]}</em></h1>
        <p class="lead">${x.description}</p>
        <div class="start">
          <a class="cta" id="start" href="#prix">${introLabel}</a>
          <p>${x.flexibility}</p>
        </div>
      </div>
    </div>
    <div class="body">
      <div class="wrap">
        <dl class="stats">${x.stats.map(([value, name]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
        <section class="steps">
          <h2>${t('Comment ça <em>marche.</em>', 'How it <em>works.</em>')}</h2>
          <ol>${x.steps.map(([name, text], idx) => `
            <li><h3><span aria-hidden="true">0${idx+1}</span>${name}</h3><p>${text}</p></li>`).join('')}
          </ol>
        </section>

        <section class="programs" aria-labelledby="program-title">
          <div class="section-head">
            <h2 id="program-title">${t('Les <em>programmes.</em>', 'The <em>programs.</em>')}</h2>
            <div class="controls" hidden>
              ${[-1,1].map(n=> `<button type="button" aria-controls="catalogue" aria-label="${n===1 ? t('Programme suivant','Next program') : t('Programme précédent','Previous program')}" data-step="${n}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}
            </div>
          </div>
          <ul id="catalogue" aria-label="${t('Programmes et durées', 'Programs and duration')}">${cards}
          </ul>
          <div class="disclosures">
            ${details(x.levels, `<p>${x.levelAnswer}</p><p>${x.missingLevels} · ${x.missing}</p>`)}
            ${details(x.training, coursesList)}
            ${details(x.more, x.extras.map(([name,p]) => `<p><b>${name}</b> ${p}</p>`).join(''))}
          </div>
        </section>

        <section class="story">
          <div class="bio">
            <h2>${t('Qui je <em>suis.</em>', 'Meet <em>Noé.</em>')}</h2>
            <p>${x.story}</p>
          </div>
          <div class="duo">
            <figure><img src="assets/avant2024_haut.webp" loading="lazy" alt="${t('Noé en 2024', 'Noé in 2024')}" width="440" height="550"><figcaption>2024 <span>45 kg</span></figcaption></figure>
            <figure><img src="assets/physique_apres.webp" loading="lazy" alt="${t('Noé aujourd’hui', 'Noé today')}" width="570" height="713"><figcaption>${t('Aujourd’hui', 'Today')} <span>75 kg</span></figcaption></figure>
          </div>
        </section>

        <section class="reviews">
          <h2>${t('Avis des <em>membres.</em>', 'Member <em>reviews.</em>')}</h2>
          <p>${x.missing}</p>
        </section>
        <section id="prix" tabindex="-1" aria-labelledby="plan-title">
          <h2 id="plan-title">${t('Choisis ton <em>rythme.</em>', 'Choose your <em>pace.</em>')}</h2>
          <fieldset aria-labelledby="plan-title">
            ${plans}
          </fieldset>
          <a class="cta" id="checkout" href="${club.offers.month.url}&amp;l=${lang}">${x.join}</a>
          <noscript><a class="cta" href="${club.offers.year.url}&amp;l=${lang}">${t('Annuel','Yearly')} · ${money.year}</a></noscript>
          <p class="member">${t('Aperçu sans paiement ·', 'Preview without payment ·')} ${login}</p>
        </section>
        <section id="faq">
          <h2>${t('Questions <em>fréquentes.</em>', 'Common <em>questions.</em>')}</h2>
          <div class="disclosures">${x.faq.map(([q,a]) => details(q, `<p>${a}</p>`)).join('')}</div>
        </section>
        <footer>
          <nav aria-label="${t('Pied de page', 'Footer')}"><a href="#faq">FAQ</a><a href="${path[1]}">${x.terms}</a><a href="${path[2]}">${x.notice}</a>${langLink(0,true)}</nav>
          <a class="back" href="#haut" aria-label="Ascension · ${t('Retour en haut', 'Back to top')}">${wordmark}</a>
        </footer>
      </div>
    </div>
  </main>
  <aside class="dock" aria-label="${t('Abonnement','Subscription')}" hidden>
    <a class="cta" href="#prix" data-pay="${x.join}" data-choose="${introLabel}">${introLabel}</a>
  </aside>`)

  for (const i of [1,2]) {
    const title = i === 1 ? t('Conditions générales de vente', 'Terms of sale') : x.notice
    const sibling = i === 1 ? 2 : 1
    save(i, title + ' • Ascension Club', `  <header class="wrap"><a class="back" href="${path[0]}">${wordmark}</a>${langLink(i,true)}</header>
  <main class="wrap" id="contenu" tabindex="-1">
    <h1>${title}</h1>
    <p class="gold">${t('Site vitrine · Aucun achat ni abonnement réel sur cette version.', 'Preview site · No purchases or real subscriptions on this version.')}</p>
    ${legal(en, i===2, x.missing).map(([name, text]) => `<section><h2>${name}</h2><p>${text}</p></section>`).join('\n    ')}
    <footer><a href="${path[0]}#prix">${t('Retour aux tarifs', 'Back to pricing')}</a><a href="${path[sibling]}">${i === 1 ? x.notice : x.terms}</a></footer>
  </main>`)
  }
}
