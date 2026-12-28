<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findTool } from '@/data/content'
import { useSeo } from '@/composables/useSeo'
import ContentDetail from '@/components/ContentDetail.vue'

const route = useRoute()
const tool = computed(() => findTool(route.params.slug))

useSeo(() =>
  tool.value
    ? {
        title: tool.value.title,
        description: tool.value.summary,
        type: 'article'
      }
    : { title: '工具未找到' }
)
</script>

<template>
  <ContentDetail
    v-if="tool"
    :content="tool"
    eyebrow="生态 / TOOL"
    back-to="/tools"
    back-label="返回工具列表"
  />

  <section v-else class="empty-state">
    <div class="container">
      <h1>工具未找到</h1>
      <p>该工具说明可能已移动或尚未发布。</p>
      <RouterLink class="btn btn-primary" to="/tools">返回工具列表</RouterLink>
    </div>
  </section>
</template>
