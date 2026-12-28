<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' }
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p v-if="description" class="page-hero-description">{{ description }}</p>
      <div v-if="$slots.default" class="page-hero-actions">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  padding-block: 72px 56px;
  border-bottom: 1px solid var(--color-border);
  background:
    radial-gradient(circle at 12% 20%, var(--color-primary-soft), transparent 42%),
    var(--color-bg);
}

.page-hero h1 {
  max-width: 820px;
  font-size: clamp(2rem, 4.4vw, 3rem);
}

.page-hero-description {
  max-width: 680px;
  margin-top: 18px;
  color: var(--color-text-muted);
  font-size: 1.05rem;
}

.page-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

@media (max-width: 640px) {
  .page-hero {
    padding-block: 48px 40px;
  }
}
</style>
