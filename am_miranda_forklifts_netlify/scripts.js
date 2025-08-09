// Language dictionary for UI strings
const UI = {
  en: {
    siteTitle: 'A Miranda Forklifts',
    siteTag: 'Sales • Repairs • Heavy Equipment Services',
    heroTitle: 'Reliable forklifts & expert repairs in Irving, TX',
    heroDesc: 'A Miranda Forklifts buys, sells and repairs forklifts — from inspections to full rebuilds. Browse available forklifts below or contact us to schedule service.',
    listingsTitle: 'Forklifts for Sale',
    servicesTitle: 'Services',
    contactTitle: 'Contact',
    aboutTitle: 'About A Miranda Forklifts',
    aboutDesc: 'Family-run forklift sales and service located in Irving, Texas. We focus on honest transactions and quick, reliable service.',
    services: [
      'Forklift Repairs',
      'Maintenance & Inspections',
      'Parts & Replacements',
      'On-site Service'
    ],
    langButton: 'Español',
    contactButton: 'Contact'
  },
  es: {
    siteTitle: 'A Miranda Montacargas',
    siteTag: 'Ventas • Reparaciones • Servicios de Equipo Pesado',
    heroTitle: 'Montacargas confiables y reparaciones expertas en Irving, TX',
    heroDesc: 'A Miranda Montacargas compra, vende y repara montacargas — desde inspecciones hasta reconstrucciones totales. Vea los montacargas disponibles abajo o contáctenos para programar servicio.',
    listingsTitle: 'Montacargas en Venta',
    servicesTitle: 'Servicios',
    contactTitle: 'Contacto',
    aboutTitle: 'Sobre A Miranda Montacargas',
    aboutDesc: 'Empresa familiar de venta y servicio de montacargas en Irving, Texas. Nos enfocamos en transacciones honestas y servicio confiable.',
    services: [
      'Reparación de Montacargas',
      'Mantenimiento e Inspecciones',
      'Reemplazo de Piezas',
      'Servicio en Sitio'
    ],
    langButton: 'English',
    contactButton: 'Contáctenos'
  }
}

let lang = localStorage.getItem('am_lang') || 'en'

function setText(id, text){ const el = document.getElementById(id); if(el) el.textContent = text }

function renderUI(){
  const d = UI[lang]
  setText('siteTitle', d.siteTitle)
  setText('siteTag', d.siteTag)
  setText('heroTitle', d.heroTitle)
  setText('heroDesc', d.heroDesc)
  setText('listingsTitle', d.listingsTitle)
  setText('servicesTitle', d.servicesTitle)
  setText('aboutTitle', d.aboutTitle)
  setText('aboutDesc', d.aboutDesc)
  setText('contactTitle', d.contactTitle)
  document.getElementById('langToggle').textContent = d.langButton

  const servicesGrid = document.getElementById('servicesGrid'); servicesGrid.innerHTML = ''
  d.services.forEach(s=>{ const div = document.createElement('div'); div.className='card-small'; div.innerHTML = `<strong>${s}</strong><p class="muted"></p>`; servicesGrid.appendChild(div) })
}

function toggleLang(){ lang = (lang==='en')?'es':'en'; localStorage.setItem('am_lang', lang); renderUI(); renderListings() }

document.getElementById('langToggle').addEventListener('click', toggleLang)
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear())

// Fetch listings from data folder (each listing is a JSON file). We try to load a prebuilt index first (data/index.json).
async function loadListings(){
  try{
    // Try index.json first (convenience)
    const res = await fetch('/data/index.json', {cache: 'no-store'})
    if(res.ok){
      const list = await res.json()
      return list
    }
    // Fallback: try example file
    const ex = await fetch('/data/example-forklift.json', {cache: 'no-store'})
    if(ex.ok){
      const item = await ex.json()
      return [item]
    }
    return []
  }catch(e){
    return []
  }
}

function createCard(item, idx){
  const card = document.createElement('div'); card.className='fork-card'
  const img = document.createElement('img'); img.src = (item.image && item.image.length)? item.image[0] : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="%23e8eef8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%239bb0d6" font-size="20">No+image</text></svg>'
  card.appendChild(img)
  const titleText = item['title_'+lang] || item.title_en || item.title || 'Untitled'
  const title = document.createElement('div'); title.innerHTML = `<strong>${titleText}</strong><div class="muted">${item.brand || ''}</div>`
  card.appendChild(title)
  const meta = document.createElement('div'); meta.className='meta'; meta.innerHTML = `<div class="muted">${item.year || ''} • ${item.fuel || ''}</div><div class="price">$${item.price || ''}</div>`
  card.appendChild(meta)
  const descText = item['desc_'+lang] || item.desc_en || item.desc || ''
  const desc = document.createElement('p'); desc.textContent = descText
  card.appendChild(desc)
  const btns = document.createElement('div'); btns.style.marginTop='8px'; btns.style.display='flex'; btns.style.gap='8px'
  const contactBtn = document.createElement('a'); contactBtn.className='btn'; contactBtn.href = `mailto:${item.contact || ''}?subject=${encodeURIComponent('Inquiry about: '+titleText)}`; contactBtn.textContent = UI[lang].contactButton
  btns.appendChild(contactBtn)
  card.appendChild(btns)
  return card
}

async function renderListings(){
  const grid = document.getElementById('listingsGrid'); grid.innerHTML = ''
  const items = await loadListings()
  if(!items.length){ grid.innerHTML = `<div class="muted">${(lang==='en')? 'No listings yet. Use the Admin to add forklifts.' : 'No hay listados todavía. Use Admin para agregar montacargas.'}</div>`; return }
  items.forEach((it, i)=> grid.appendChild(createCard(it,i)))
}

// init
renderUI(); renderListings();
