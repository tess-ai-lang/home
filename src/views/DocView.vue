<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findDoc } from '@/data/content'
import { useSeo } from '@/composables/useSeo'
import ContentDetail from '@/components/ContentDetail.vue'

const route = useRoute()
const doc = computed(() => findDoc(route.params.slug))

useSeo(() =>
  doc.value
    ? {
        title: doc.value.title,
        description: doc.value.summary,
        type: 'article'
      }
    : { title: '文档未找到' }
)
</script>

<template>
  <ContentDetail
    v-if="doc"
    :content="doc"
    eyebrow="文档 / DOC"
    back-to="/docs"
    back-label="返回文档列表"
  />

  <section v-else class="empty-state">
    <div class="container">
      <h1>文档未找到</h1>
      <p>该文档可能已移动或尚未发布。</p>
      <RouterLink class="btn btn-primary" to="/docs">返回文档列表</RouterLink>
    </div>
  </section>
</template>
