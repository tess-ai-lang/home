<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { formatDate } from '@/data/content'

const props = defineProps({
  content: { type: Object, required: true },
  eyebrow: { type: String, default: '' },
  backTo: { type: String, required: true },
  backLabel: { type: String, default: '返回列表' }
})

const activeId = ref('')

const tocItems = computed(() => {
  if (typeof DOMParser === 'undefined' || !props.content?.html) return []

  const doc = new DOMParser().parseFromString(props.content.html, 'text/html')
  return Array.from(doc.querySelectorAll('h2[id], h3[id]')).map((heading) => ({
    id: heading.id,
    text: heading.textContent.trim(),
    level: Number(heading.tagName.slice(1))
  }))
})

function headerOffset() {
  const header = document.querySelector('.site-header')
  const height = header ? header.getBoundingClientRect().height : 68
  return height + 24
}

function updateActiveHeading() {
  const items = tocItems.value
  if (!items.length) {
    activeId.value = ''
    return
  }

  const offset = headerOffset()
  let current = items[0].id

  for (const item of items) {
    const heading = document.getElementById(item.id)
    if (!heading) continue
    if (heading.getBoundingClientRect().top - offset <= 0) {
      current = item.id
    } else {
      break
    }
  }

  const root = document.documentElement
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
    current = items[items.length - 1].id
  }

  activeId.value = current
}

let ticking = false

function handleScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    updateActiveHeading()
  })
}

onMounted(() => {
  updateActiveHeading()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})

watch(
  () => props.content?.html,
  async () => {
    await nextTick()
    activeId.value = ''
    updateActiveHeading()
  }
)
</script>

<template>
  <article class="content-detail">
    <div class="container detail-container">
      <RouterLink :to="backTo" class="back-link">← {{ backLabel }}</RouterLink>

      <div class="detail-layout" :class="{ 'detail-layout--single': !tocItems.length }">
        <aside v-if="tocItems.length" class="detail-toc">
          <nav class="toc" aria-labelledby="toc-title">
            <p id="toc-title" class="toc-title">本页目录</p>
            <ol class="toc-list">
              <li
                v-for="item in tocItems"
                :key="item.id"
                class="toc-item"
                :class="`toc-item--h${item.level}`"
              >
                <a
                  :href="`#${item.id}`"
                  class="toc-link"
                  :class="{ 'is-active': item.id === activeId }"
                  :aria-current="item.id === activeId ? 'location' : undefined"
                >
                  {{ item.text }}
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        <div class="detail-main">
          <header class="detail-header">
            <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
            <h1>{{ content.title }}</h1>
            <p v-if="content.summary" class="detail-summary">{{ content.summary }}</p>
            <div class="detail-meta">
              <time v-if="content.date" :datetime="content.date">{{ formatDate(content.date) }}</time>
              <ul v-if="content.tags.length" class="tag-list">
                <li v-for="tag in content.tags" :key="tag" class="tag">{{ tag }}</li>
              </ul>
            </div>
          </header>

          <div class="prose" v-html="content.html"></div>
        </div>
      </div>
    </div>
  </article>
</template>
