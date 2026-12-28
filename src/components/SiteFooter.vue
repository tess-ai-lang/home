<script setup>
import { site } from '@/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="brand-line">
          <span class="brand-mark" aria-hidden="true">T</span>
          <strong>{{ site.name }}</strong>
        </div>
        <p>{{ site.tagline }}</p>
      </div>

      <nav class="footer-nav" aria-label="页脚导航">
        <template v-for="item in site.nav" :key="item.to || item.href">
          <a
            v-if="item.external"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`${item.label}（在新窗口打开）`"
          >
            {{ item.label }}
          </a>
          <RouterLink v-else :to="item.to">
            {{ item.label }}
          </RouterLink>
        </template>
      </nav>

      <div class="footer-contact">
        <p class="footer-label">联系</p>
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <p class="footer-domain">{{ site.domain }}</p>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© {{ year }} {{ site.name }}. MIT License.</span>
      <span>Built with Vue 3 · Markdown · Nginx</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-block: 48px 32px;
}

.brand-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: #fff;
  font-weight: 800;
  font-size: 0.95rem;
}

.footer-brand p {
  max-width: 34ch;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.9rem;
}

.footer-nav a {
  color: var(--color-text-muted);
  transition: color var(--transition);
}

.footer-nav a:hover {
  color: var(--color-primary);
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
}

.footer-label {
  margin-bottom: 2px;
  color: var(--color-text-soft);
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.footer-contact a {
  color: var(--color-primary);
}

.footer-domain {
  color: var(--color-text-soft);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-block: 20px 28px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-soft);
  font-size: 0.8rem;
}

@media (max-width: 720px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 6px;
  }
}
</style>
