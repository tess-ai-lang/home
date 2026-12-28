const docModules = import.meta.glob('../../content/docs/*.md', { eager: true })
const toolModules = import.meta.glob('../../content/tools/*.md', { eager: true })

function slugFromPath(path) {
  return path.split('/').pop().replace(/\.md$/, '')
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) return tags.filter(Boolean)
  if (typeof tags === 'string' && tags.trim()) {
    return tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
  }
  return []
}

function normalizeModules(modules, kind) {
  return Object.entries(modules)
    .map(([path, module]) => {
      const { attributes = {}, html = '' } = module.default ?? {}
      const slug = slugFromPath(path)
      return {
        kind,
        slug,
        title: attributes.title || slug,
        date: attributes.date || '',
        summary: attributes.summary || '',
        tags: normalizeTags(attributes.tags),
        order: Number(attributes.order ?? 999),
        html
      }
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh-CN'))
}

export const docs = normalizeModules(docModules, 'doc')
export const tools = normalizeModules(toolModules, 'tool')
export const featuredDocs = docs.slice(0, 3)
export const featuredTools = tools.slice(0, 3)

export function findDoc(slug) {
  return docs.find((doc) => doc.slug === slug) ?? null
}

export function findTool(slug) {
  return tools.find((tool) => tool.slug === slug) ?? null
}

export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}
