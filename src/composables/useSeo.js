import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/**
 * 统一维护页面 SEO 信息：
 * - 标题 / description / Open Graph / Twitter Card / canonical
 * - 支持传入对象或 getter，getter 内的响应式依赖变化时会自动更新
 */
export function useSeo(meta) {
  const route = useRoute()

  watchEffect(() => {
    const value = (typeof meta === 'function' ? meta() : meta) ?? {}
    const title = value.title ? `${value.title} · ${site.name}` : `${site.name} — ${site.tagline}`
    const description = value.description || site.description
    const url = `${site.url}${route.fullPath === '/' ? '/' : route.fullPath}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', value.type || 'website')
    upsertMeta('property', 'og:url', url)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertCanonical(url)
  })
}
