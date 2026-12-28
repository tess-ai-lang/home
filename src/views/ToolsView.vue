<script setup>
import { tools } from '@/data/content'
import { useSeo } from '@/composables/useSeo'
import PageHero from '@/components/PageHero.vue'

useSeo({
  title: '工具与生态',
  description: 'Tess 语言生态：Rust 参考编译器 tessrc、自举编译器 compiler-tess、tess.http、tess.net、tailor 与 tailor-server。'
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="生态 / ECOSYSTEM"
      title="工具与生态"
      description="围绕 Tess 语言的编译器实现、L2 插件与包管理工具；各仓库的最新能力以对应仓库说明为准。"
    />

    <section class="section">
      <div class="container">
        <div v-if="tools.length" class="tool-grid">
          <RouterLink
            v-for="tool in tools"
            :key="tool.slug"
            class="tool-card card"
            :to="`/tools/${tool.slug}`"
          >
            <ul v-if="tool.tags.length" class="tag-list">
              <li v-for="tag in tool.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <h2>{{ tool.title }}</h2>
            <p>{{ tool.summary }}</p>
            <div class="tool-footer">
              <span aria-hidden="true">查看详情 →</span>
            </div>
          </RouterLink>
        </div>

        <div v-else class="empty-state">
          <h1>暂无工具</h1>
          <p>内容正在整理中，敬请期待。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tool-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.tool-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 30px;
  transition:
    transform var(--transition),
    box-shadow var(--transition),
    border-color var(--transition);
}

.tool-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.tool-card h2 {
  font-size: 1.2rem;
}

.tool-card > p {
  flex: 1;
  color: var(--color-text-muted);
  font-size: 0.92rem;
}

.tool-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  color: var(--color-primary);
  font-size: 0.84rem;
}

@media (max-width: 760px) {
  .tool-grid {
    grid-template-columns: 1fr;
  }
}
</style>
