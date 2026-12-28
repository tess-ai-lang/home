<script setup>
import { docs } from '@/data/content'
import { useSeo } from '@/composables/useSeo'
import PageHero from '@/components/PageHero.vue'

useSeo({
  title: '文档',
  description: 'Tess 语言文档：面向 AI 的设计、语言速览、工具链、插件与 C ABI、诊断、能力总览、自举编译器与路线图。'
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="文档 / DOCS"
      title="Tess 语言文档"
      description="按主题整理的 Tess 语言文档，覆盖设计理念、语法与类型、工具链、插件、诊断与自举；内容从 Tess 仓库 README 与语言规范提炼。"
    />

    <section class="section">
      <div class="container">
        <div v-if="docs.length" class="doc-grid">
          <RouterLink
            v-for="doc in docs"
            :key="doc.slug"
            class="doc-card card"
            :to="`/docs/${doc.slug}`"
          >
            <ul v-if="doc.tags.length" class="tag-list">
              <li v-for="tag in doc.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <h2>{{ doc.title }}</h2>
            <p>{{ doc.summary }}</p>
            <div class="doc-footer">
              <span aria-hidden="true">阅读文档 →</span>
            </div>
          </RouterLink>
        </div>

        <div v-else class="empty-state">
          <h1>暂无文档</h1>
          <p>文档正在整理中，敬请期待。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.doc-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.doc-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 30px;
  transition:
    transform var(--transition),
    box-shadow var(--transition),
    border-color var(--transition);
}

.doc-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.doc-card h2 {
  font-size: 1.2rem;
}

.doc-card > p {
  flex: 1;
  color: var(--color-text-muted);
  font-size: 0.92rem;
}

.doc-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  color: var(--color-primary);
  font-size: 0.84rem;
}

@media (max-width: 760px) {
  .doc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
