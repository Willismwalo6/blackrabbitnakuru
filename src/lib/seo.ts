import { useEffect } from 'react'

type Seo = { title: string; description: string; image?: string }

export function useSeo({ title, description, image }: Seo) {
  useEffect(() => {
    document.title = title
    const set = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector)
      if (!el) {
        el = document.createElement('meta')
        const [key, val] = selector.replace(/[[\]"']/g, '').split('=')
        el.setAttribute(key, val)
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('meta[name="twitter:title"]', 'content', title)
    set('meta[name="twitter:description"]', 'content', description)
    if (image) {
      set('meta[property="og:image"]', 'content', image)
      set('meta[name="twitter:image"]', 'content', image)
    }
  }, [title, description, image])
}
