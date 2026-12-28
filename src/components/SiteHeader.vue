<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'

const route = useRoute()
const open = ref(false)

watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" :aria-label="`${site.name} 首页`">
        <span class="brand-mark" aria-hidden="true">T</span>
        <span class="brand-text">
          <strong>{{ site.name }}</strong>
          <small>{{ site.englishName }}</small>
        </span>
      </RouterLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        <span class="menu-icon" :class="{ open }" aria-hidden="true"></span>
        <span class="visually-hidden">{{ open ? '关闭导航' : '打开导航' }}</span>
      </button>

      <nav id="site-nav" class="site-nav" :class="{ open }" aria-label="主导航">
        <template v-for="item in site.nav" :key="item.to || item.href">
          <a
            v-if="item.external"
            :href="item.href"
            class="nav-link nav-link--external"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`${item.label}（在新窗口打开）`"
            @click="open = false"
          >
            {{ item.label }}
          </a>
          <RouterLink
            v-else
            :to="item.to"
            class="nav-link"
            @click="open = false"
          >
            {{ item.label }}
          </RouterLink>
        </template>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

@supports (backdrop-filter: blur(12px)) {
  .site-header {
    background: color-mix(in srgb, var(--color-bg) 82%, transparent);
    backdrop-filter: blur(12px);
  }
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--header-height);
  gap: 16px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: #fff;
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-text strong {
  font-size: 0.98rem;
  letter-spacing: 0.02em;
}

.brand-text small {
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  color: var(--color-text-soft);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.92rem;
  color: var(--color-text-muted);
  transition:
    background-color var(--transition),
    color var(--transition);
}

.nav-link:hover {
  color: var(--color-text);
  background: var(--color-surface-muted);
}

.nav-link.router-link-active {
  color: var(--color-primary-strong);
  background: var(--color-primary-soft);
  font-weight: 600;
}

.nav-link--external::after {
  content: '↗';
  margin-left: 3px;
  font-size: 0.78em;
  color: var(--color-text-soft);
}

.menu-toggle {
  display: none;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  cursor: pointer;
  place-items: center;
}

.menu-icon,
.menu-icon::before,
.menu-icon::after {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--color-text);
  transition:
    transform var(--transition),
    opacity var(--transition);
}

.menu-icon {
  position: relative;
}

.menu-icon::before,
.menu-icon::after {
  content: '';
  position: absolute;
  left: 0;
}

.menu-icon::before {
  top: -6px;
}

.menu-icon::after {
  top: 6px;
}

.menu-icon.open {
  background: transparent;
}

.menu-icon.open::before {
  transform: translateY(6px) rotate(45deg);
}

.menu-icon.open::after {
  transform: translateY(-6px) rotate(-45deg);
}

@media (max-width: 820px) {
  .menu-toggle {
    display: grid;
  }

  .site-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 12px 20px 20px;
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    box-shadow: var(--shadow-md);
  }

  .site-nav.open {
    display: flex;
  }

  .nav-link {
    padding: 12px 14px;
    border-radius: var(--radius-sm);
  }
}
</style>
