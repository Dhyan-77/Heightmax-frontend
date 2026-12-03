import { useEffect } from 'react'

interface HeadOptions {
  title: string
  description: string
  canonicalPath?: string
}

const SITE_URL = 'https://www.heightmax.example'

export function useDocumentHead({ title, description, canonicalPath = '/' }: HeadOptions) {
  useEffect(() => {
    document.title = title

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', `${SITE_URL}${canonicalPath}`)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', `${SITE_URL}${canonicalPath}`)

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [title, description, canonicalPath])
}
