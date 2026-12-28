import MarkdownIt from 'markdown-it'
import { parseFrontmatter } from './frontmatter.js'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false
})

/**
 * 按标题文本生成页内锚点 id，口径与常见 Markdown 目录一致：
 * 保留中英文与数字、去标点、空格转 `-`、转小写。
 * 同一文档内重复标题追加 `-1`、`-2` 后缀。
 */
function headingId(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\- ]+/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
  const inline = tokens[idx + 1]
  const text = inline && inline.type === 'inline' ? inline.content : ''
  const id = headingId(text)

  if (id) {
    const seen = env.headingIds || (env.headingIds = new Map())
    const count = seen.get(id) || 0
    seen.set(id, count + 1)
    tokens[idx].attrSet('id', count ? `${id}-${count}` : id)
  }

  return self.renderToken(tokens, idx, options)
}

/**
 * 构建时把 `.md` 编译为「属性 + HTML」模块。
 * 运行时不再包含 Markdown 解析逻辑，产物为纯静态资源。
 */
export default function markdownPlugin() {
  return {
    name: 'tess:markdown',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('.md')) return null

      const { data, content } = parseFrontmatter(code)
      const html = md.render(content)

      return {
        code: [
          `export const attributes = ${JSON.stringify(data)}`,
          `export const html = ${JSON.stringify(html)}`,
          'export default { attributes, html }'
        ].join('\n'),
        map: null
      }
    }
  }
}
