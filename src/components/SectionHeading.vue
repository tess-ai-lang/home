<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' }
})
</script>

<template>
  <div class="section-heading">
    <div class="heading-copy">
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h2>{{ title }}</h2>
      <p v-if="description" class="heading-description">{{ description }}</p>
    </div>
    <div v-if="$slots.action" class="heading-action">
      <slot name="action" />
    </div>
  </div>
</template>

<style scoped>
.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 40px;
}

.heading-copy {
  max-width: 640px;
}

.section-heading h2 {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
}

.heading-description {
  margin-top: 12px;
  color: var(--color-text-muted);
}

.heading-action {
  flex-shrink: 0;
}

@media (max-width: 640px) {
  .section-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>
