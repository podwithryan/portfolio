// Basic consent mode. No Google tag or event queue until opt-in.
(() => {
  'use strict'
  if (location.origin !== 'https://podwithryan.ca' || window.portfolioAnalytics) return
  const id = 'G-NYWN2L4YBF'
  const key = 'portfolio-analytics-v1'
  const canonical = document.querySelector('link[rel="canonical"]')?.href
  if (!canonical || new URL(canonical).pathname !== location.pathname) return
  window.portfolioAnalytics = true
  const projects = new Set(['inclusion-revolution-radio','live-from-source','lets-go-there','here-for-the-truth','room-for-growth','the-raising-capital-show','secrets-to-abundant-living','where-we-go-next','2-second-decisions'])
  const domains = new Set(['hereforthetruth.com','open.spotify.com','podcast.hospitalitydaily.com','sylviscapital.com','thecoeffect.co','wherewegonext.com','amazon.com','findmoreinvestors.com','instagram.com','linkedin.com','specialolympics.org','telusdigital.com','thesourcecards.com','upwork.com','youtube.com','youtu.be'])
  const privacySignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'
  // Only known search origins, never a raw referring path, query or fragment.
  const engines = ['google.com','google.ca','google.co.uk','google.com.au','bing.com','duckduckgo.com','search.yahoo.com','ecosia.org']
  let referrer = ''
  try {
    const source = new URL(document.referrer)
    const engine = engines.find(host => source.hostname === host || source.hostname === 'www.'+host)
    if (engine && source.protocol === 'https:') referrer = 'https://'+engine+'/'
  } catch {}
  const glossary = location.pathname === '/glossary' || location.pathname.startsWith('/glossary/')
  const page = {
    page_location: canonical,
    page_referrer: referrer,
    page_title: location.pathname === '/' ? 'Portfolio' : glossary ? 'Glossary' : 'Project'
  }
  let active = false, loaded = false
  const tag = function () { window.dataLayer.push(arguments) }
  const send = (event, fields) => {
    if (active) tag('event',event,{...page,...fields,send_to:id})
  }
  function enable() {
    if (privacySignal || active) return
    active = true
    window['ga-disable-'+id] = false
    if (loaded) return
    loaded = true
    window.dataLayer = window.dataLayer || []
    tag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})
    tag('set',{...page,allow_google_signals:false,allow_ad_personalization_signals:false,ads_data_redaction:true})
    tag('js',new Date())
    tag('config',id,{...page,send_page_view:true,cookie_domain:'podwithryan.ca',cookie_flags:'SameSite=Lax;Secure'})
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
  }
  function disable() {
    active = false
    window['ga-disable-'+id] = true
    for (const name of ['_ga','_ga_'+id.slice(2)]) {
      for (const domain of ['', '; Domain=podwithryan.ca']) {
        document.cookie = name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'+domain
      }
    }
  }
  const style = document.createElement('style')
  style.textContent = `
    #analytics-choice{position:fixed;inset:auto 14px 14px auto;z-index:9999;width:min(350px,calc(100% - 28px));max-height:70vh;overflow:auto;background:#fffdfa;border:1px solid #d9d2c9;box-shadow:0 6px 28px #1112;border-radius:16px;padding:16px;color:#111;font:14px/1.45 Inter,Arial,sans-serif}
    #analytics-choice[hidden]{display:none}
    #analytics-choice p{margin:0}
    #analytics-choice details{margin:5px 0 0}
    #analytics-choice summary{cursor:pointer;width:fit-content;text-decoration:underline;text-underline-offset:3px}
    #analytics-choice details p{margin-top:7px;color:#444}
    #analytics-choice :focus-visible{outline:3px solid #a84f00;outline-offset:3px}
    #analytics-choice div{margin-top:12px;display:flex;gap:10px;flex-wrap:wrap}
    #analytics-choice button{flex:1;border:1px solid #111;border-radius:99px;min-height:44px;background:#111;color:#fff;font:700 15px Inter,Arial,sans-serif;cursor:pointer}
    #analytics-choice button:hover{background:#333}
    #analytics-settings{display:block;margin:20px auto 0;font:inherit;font-size:14px;color:#444;background:none;border:0;text-decoration:underline;cursor:pointer;padding:10px}
    html:has(#analytics-choice:not([hidden])){scroll-padding-bottom:220px}
  `
  document.head.append(style)
  const settings = document.createElement('button')
  settings.id = 'analytics-settings'
  settings.textContent = 'Cookie preferences'
  settings.setAttribute('aria-controls','analytics-choice')
  document.querySelector('footer').append(settings)
  const panel = document.createElement('aside')
  panel.id = 'analytics-choice'
  panel.setAttribute('aria-label','Cookie preferences')
  panel.innerHTML = privacySignal
    ? '<p>Analytics is off because of your browser privacy settings.</p><div><button>Close</button></div>'
    : '<p>Optional analytics cookies help measure page visits and link clicks.</p><details><summary>Details</summary><p>This site uses Google Analytics only if you allow it. You can change your choice in Cookie preferences at the bottom of the page.</p></details><div><button>Decline</button><button>Allow</button></div>'
  document.body.append(panel)
  let saved
  try { saved = localStorage.getItem(key) } catch {}
  panel.hidden = privacySignal || ['yes','no'].includes(saved)
  if (!privacySignal && saved === 'yes') enable()
  else if (privacySignal || saved === 'no') disable()
  let fromSettings = false
  settings.onclick = () => {
    fromSettings = true
    panel.hidden = false
    panel.querySelector('button').focus()
  }
  panel.onclick = e => {
    if (!e.target.matches('button')) return
    if (!privacySignal) {
      const yes = e.target.textContent === 'Allow'
      try { localStorage.setItem(key,yes?'yes':'no') } catch {}
      if (yes) enable()
      else disable()
    }
    panel.hidden = true
    if (fromSettings) settings.focus({preventScroll:true})
  }
  window.addEventListener('storage',e=>{
    if ((e.key === key || e.key === null) && e.newValue !== 'yes') disable()
  })
  document.addEventListener('click',e=>{
    if (!active) return
    const a = e.target.closest('a[href]')
    if (!a) return
    if (glossary && a.protocol === 'mailto:') return send('email_click',{contact_method:'mail_app',cta_location:'glossary'})
    if (a.id === 'contactEmail') return send('email_click',{contact_method:'mail_app',cta_location:'contact'})
    if (a.hostname === 'cal.com' && a.pathname === '/podwithryan/discovery-call') {
      const locationKey = glossary ? 'glossary' : ['after_results','after_services','after_testimonials'].includes(a.dataset.cta) ? a.dataset.cta : 'other'
      return send('booking_click',{cta_location:locationKey})
    }
    if (a.origin === location.origin) {
      const slug = a.pathname.split('/')[2]
      if (a.matches('.podcast-tile') && projects.has(slug)) return send('portfolio_click',{project_slug:slug,cta_location:'portfolio'})
      if (a.hash === '#services') return send('service_click',{service_name:'services_overview',cta_location:'navigation'})
      return
    }
    const domain = a.hostname.replace(/^www\./,'')
    if (domains.has(domain)) send('outbound_click',{destination_domain:domain})
  },true)
  document.addEventListener('contact-sent',()=>{
    send('contact_submit',{contact_method:'website_form',cta_location:'contact'})
  })
  const seen = new Set()
  window.addEventListener('scroll',()=>{
    if (!active || window.scrollY <= 0) return
    const percent = 100*(innerHeight+scrollY)/document.documentElement.scrollHeight
    for (const step of [25,50,75]) if (percent >= step && !seen.has(step)) {
      seen.add(step)
      send('scroll_depth',{scroll_percent:step})
    }
  },{passive:true})
})()
