// Paste into a https://www.google.com/maps tab (see README.md). One iframe at a time; Worker timers keep pace in background tabs.
window.GM = {
  sleep(ms) {
    return new Promise((r) => {
      const w = new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(1),e.data)'])))
      w.onmessage = () => {
        w.terminate()
        r()
      }
      w.postMessage(ms)
    })
  },
  km(a, b, c, d) {
    const t = (x) => (x * Math.PI) / 180
    const h = Math.sin(t(c - a) / 2) ** 2 + Math.cos(t(a)) * Math.cos(t(c)) * Math.sin(t(d - b) / 2) ** 2
    return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * 10) / 10
  },
  // feature id "0x..:0x.." -> place_id (20 bytes: 0a 12 09 + LE64 + 11 + LE64)
  pid(h) {
    const [a, b] = h.split(':').map((x) => BigInt(x))
    const u = new Uint8Array(20)
    u.set([0x0a, 0x12, 0x09])
    const dv = new DataView(u.buffer)
    dv.setBigUint64(3, a, true)
    u[11] = 0x11
    dv.setBigUint64(12, b, true)
    return btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  },
  frame(src) {
    document.querySelectorAll('iframe.gmt').forEach((x) => x.remove())
    const f = document.createElement('iframe')
    f.className = 'gmt'
    f.style.cssText = 'position:fixed;left:0;top:0;width:1000px;height:800px;z-index:99999;background:#fff'
    f.src = src
    document.body.appendChild(f)
    return f
  },
  async one([id, q, clat, clng]) {
    const f = GM.frame('https://www.google.com/maps/search/?api=1&query=' + q)
    await GM.sleep(7000)
    try {
      const href = f.contentWindow.location.href
      const doc = f.contentDocument
      const txt = (doc.body && doc.body.innerText) || ''
      if (href.includes('/sorry/') || txt.includes('unusual traffic') || txt.includes('비정상적인 트래픽')) return { s: 'SORRY' }
      if (href.includes('/maps/place/')) {
        const m = href.match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/) || href.match(/@(-?[\d.]+),(-?[\d.]+)/)
        const h1 = doc.querySelector('h1')
        const r = { s: 'P', t: h1 ? h1.innerText.trim() : '' }
        if (m) {
          r.d = GM.km(clat, clng, +m[1], +m[2])
          r.ll = [+(+m[1]).toFixed(5), +(+m[2]).toFixed(5)]
        }
        const c = txt.match(/영구\s*폐업|폐업함|Permanently closed|임시\s*휴업|Temporarily closed/)
        if (c) r.c = c[0]
        return r
      }
      const as = [...doc.querySelectorAll('a[href*="/maps/place/"]')]
      const r = {
        s: 'L',
        n: as.length,
        c: as.slice(0, 5).map((a) => [(a.getAttribute('aria-label') || '').slice(0, 50), (a.href.match(/!1s(0x[0-9a-f]+:0x[0-9a-f]+)/) || [])[1] || '']),
      }
      if (txt.includes('찾을 수 없')) r.nf = 1
      return r
    } catch (e) {
      return { s: 'ERR', e: String(e).slice(0, 80) }
    }
  },
  async run(key, list) {
    GM.stop = false
    GM.done = false
    const R = JSON.parse(localStorage.getItem(key) || '{}')
    for (const it of list) {
      if (GM.stop) break
      if (R[it[0]]) continue
      const r = await GM.one(it)
      if (r.s === 'SORRY') {
        GM.sorry = true
        document.title = 'SORRY'
        return
      }
      R[it[0]] = r
      localStorage.setItem(key, JSON.stringify(R))
      document.title = key + ' ' + Object.keys(R).length + '/' + list.length
      await GM.sleep(1500)
    }
    GM.done = true
    document.title = key + ' DONE ' + Object.keys(R).length
  },
  // suspicious results -> localStorage.gmOut (lists, closed, >15 km, place title sharing no word with the search text)
  flag(key, list, fromId) {
    const R = JSON.parse(localStorage[key])
    const Q = Object.fromEntries(list.map((x) => [x[0], decodeURIComponent(x[1])]))
    const ids = list.map((x) => x[0])
    const nm = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    const tk = (s) => new Set(nm(s).match(/[a-z0-9]{3,}/g) || [])
    const out = []
    let ok = 0
    for (const k of ids.slice(fromId ? ids.indexOf(fromId) : 0)) {
      const v = R[k]
      if (!v) {
        out.push([k, 'MISSING'])
        continue
      }
      let bad = v.s !== 'P' || v.c || v.d > 15
      if (!bad) bad = ![...tk(v.t || '')].some((x) => tk(Q[k]).has(x))
      if (bad) out.push([k, v.s, v.t || '', v.d || '', v.c || '', v.n || '', v.nf || '', Q[k].slice(0, 60)])
      else ok++
    }
    localStorage.gmOut = ok + ' OK\n' + out.map((x) => JSON.stringify(x)).join('\n')
    return out.length
  },
  // candidates: [label, searchText, featureId?] -> title + address
  async chk(key, items) {
    const R = JSON.parse(localStorage[key] || '{}')
    for (const [lab, q, h] of items) {
      if (R[lab]) continue
      const f = GM.frame('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + (h ? '&query_place_id=' + GM.pid(h) : ''))
      await GM.sleep(7000)
      let r
      try {
        const href = f.contentWindow.location.href
        const doc = f.contentDocument
        if (href.includes('/sorry/')) {
          document.title = 'SORRY'
          return
        }
        const a = doc.querySelector('[data-item-id="address"]')
        const h1 = doc.querySelector('h1')
        const place = href.includes('/maps/place/')
        r = {
          s: place ? 'P' : 'L',
          t: h1 ? h1.innerText : '',
          a: a ? a.innerText.replace(/\s+/g, ' ').trim() : '',
          c: (doc.body.innerText.match(/폐업함|임시 휴업/) || [''])[0],
          x: place ? '' : [...doc.querySelectorAll('a[href*="/maps/place/"]')].slice(0, 4).map((a) => [(a.getAttribute('aria-label') || '').slice(0, 40), (a.href.match(/!1s(0x[0-9a-f]+:0x[0-9a-f]+)/) || [])[1]]),
        }
      } catch (e) {
        r = { s: 'ERR' }
      }
      R[lab] = r
      localStorage[key] = JSON.stringify(R)
      document.title = key + ' ' + Object.keys(R).length + '/' + items.length
      await GM.sleep(1500)
    }
    document.title = key + ' DONE'
  },
}
