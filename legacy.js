// Old share links used /podcast?show=slug. Preserve other query parameters.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/contact') return contact(request,env)
    if (!['/podcast', '/podcast/', '/podcast.html'].includes(url.pathname)) {
      return env.ASSETS.fetch(request)
    }
    const slug = (url.searchParams.get('show') || '').toLowerCase()
      .replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    url.searchParams.delete('show')
    url.pathname = slug ? '/podcasts/' + slug : '/'
    if (!slug) url.hash = 'podcasts'
    return Response.redirect(url.href, 301)
  }
}

// Only the Worker can choose the recipient. No request data goes into logs or URLs.
const inbox = 'podwithryan@gmail.com'
const sender = 'contact@podwithryan.ca'
const maxBytes = 65536
const messages = {
  200: 'Thanks! Your message was sent.',
  400: 'Check your name, email address and message, then try again.',
  403: 'Please send your message from the contact form on this site.',
  405: 'Use the contact form to send a message.',
  413: 'Please shorten your message to 5,000 characters or fewer.',
  415: 'Please use the contact form on this site.',
  429: 'Too many attempts. Please wait a minute and try again.',
  503: 'Your message could not be sent. Please try again later or email ryan@podwithryan.ca.'
}

function answer(request, status) {
  const message = messages[status]
  const headers = {
    'Cache-Control':'no-store', 'X-Robots-Tag':'noindex',
    'Referrer-Policy':'no-referrer', 'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'"
  }
  if (status === 405) headers.Allow = 'POST'
  if (status === 429) headers['Retry-After'] = '60'
  if (request.headers.get('Accept')?.includes('application/json')) {
    return Response.json({ok:status===200,message},{status,headers})
  }
  headers['Content-Type']='text/html; charset=utf-8'
  const title = status===200 ? 'Message sent' : 'Message not sent'
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${title} | Ryan Thompson</title><style>
    body{margin:0;display:grid;place-items:center;min-height:100svh;background:#fcfbf9;color:#111;font:18px/1.5 Arial,sans-serif}
    main{max-width:30em;margin:24px;border-top:5px solid #e28125;padding-top:20px}
    h1{font-size:clamp(34px,7vw,52px);letter-spacing:-.045em;line-height:1.05}
    a{color:inherit;text-decoration:underline 3px #e28125;text-underline-offset:4px}
    </style></head><body><main><strong>RYAN THOMPSON</strong><h1>${title}</h1><p>${message}</p>
    <a href="/#contact">Back to contact</a></main></body></html>`,{status,headers})
}

async function contact(request,env) {
  const reply = status => answer(request,status)
  if (request.method !== 'POST') return reply(405)
  const url = new URL(request.url)
  if (url.search) return reply(400)
  if (url.origin !== 'https://podwithryan.ca' || request.headers.get('Origin') !== url.origin ||
      ![null,'same-origin'].includes(request.headers.get('Sec-Fetch-Site'))) return reply(403)
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/x-www-form-urlencoded') return reply(415)
  if (Number(request.headers.get('Content-Length')) > maxBytes) return reply(413)
  if (!request.body) return reply(400)
  try {
    // Short-lived per-client bucket. No addresses or message text in rate-limit keys.
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const bytes = new TextEncoder().encode(Math.floor(Date.now()/3600000)+'|'+ip)
    const key = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))))
    if (!(await env.CONTACT_LIMIT.limit({key})).success) return reply(429)
    const reader = request.body.getReader()
    const decoder = new TextDecoder()
    let total=0, body=''
    while (true) {
      const {value,done}=await reader.read()
      if (done) break
      total+=value.byteLength
      if (total>maxBytes) { await reader.cancel(); return reply(413) }
      body+=decoder.decode(value,{stream:true})
    }
    const fields = new URLSearchParams(body+decoder.decode())
    if (fields.get('website') || [...fields.keys()].some(k=>!['name','email','message','website'].includes(k) || fields.getAll(k).length!==1)) return reply(400)
    const name=(fields.get('name')||'').trim()
    const raw=fields.get('email')||''
    const email=raw.trim()
    const message=(fields.get('message')||'').replace(/\r\n?/g,'\n').trim()
    if (!name || name.length>100 || /[\x00-\x1f\x7f]/.test(name) ||
        /[\x00-\x1f\x7f]/.test(raw) || email.length>254 || email.startsWith('.') || email.includes('..') || email.includes('.@') ||
        !/^[a-z0-9.!#$%&'*+\/=?^_{}|~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(email) ||
        !message || /[\x00-\x08\x0b-\x1f\x7f]/.test(message)) return reply(400)
    if (message.length>5000) return reply(413)
    if (!(await env.INBOX_LIMIT.limit({key:'website-enquiries'})).success) return reply(429)
    await env.CONTACT_EMAIL.send({
      from:sender, to:inbox, replyTo:email, subject:'Website enquiry | Pod With Ryan',
      text:'Name: '+name+'\nEmail: '+email+'\n\n'+message
    })
    return reply(200)
  } catch {
    return reply(503)
  }
}
