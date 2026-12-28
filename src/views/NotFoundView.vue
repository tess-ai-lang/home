<script setup>
import { useSeo } from '@/composables/useSeo'

useSeo({ title: '页面不存在', description: '你访问的页面不存在或已被移动。' })
</script>

<template>
  <section class="not-found">
    <div class="container">
      <p class="code" aria-hidden="true">404</p>
      <h1>页面不存在</h1>
      <p>你访问的地址可能已变更，或者从未存在。</p>
      <div class="actions">
        <RouterLink class="btn btn-primary" to="/">返回首页</RouterLink>
        <RouterLink class="btn btn-ghost" to="/docs">阅读文档</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  place-items: center;
  min-height: 60vh;
  padding-block: 80px;
  text-align: center;
  background:
    radial-gradient(circle at 50% 0%, var(--color-primary-soft), transparent 55%),
    var(--color-bg);
}

.code {
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: clamp(3rem, 10vw, 6rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
}

.not-found h1 {
  margin-top: 16px;
  font-size: 1.8rem;
}

.not-found p {
  margin-top: 12px;
  color: var(--color-text-muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}
</style>
