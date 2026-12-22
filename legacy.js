// Old share links used /podcast?show=slug. Preserve other query parameters.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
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
