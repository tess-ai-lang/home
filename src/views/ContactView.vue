<script setup>
import { site } from '@/data/site'
import { useSeo } from '@/composables/useSeo'
import PageHero from '@/components/PageHero.vue'

useSeo({
  title: '联系我们',
  description: `联系 Tess 语言团队：反馈问题、参与贡献、交流语言设计与编译器实现，欢迎发送邮件至 ${site.email}。`
})

const cooperation = [
  {
    title: '问题反馈与建议',
    description: '使用中遇到的问题、诊断信息不清晰或希望补充的能力，欢迎提交说明与最小复现。'
  },
  {
    title: '语言设计与规范讨论',
    description: '对语法、类型系统、内存模型、诊断与标准库的设计有想法，欢迎交流。'
  },
  {
    title: '参与贡献',
    description: '可在 GitHub 提交 Issue 与 Pull Request，补齐 fixtures、完善诊断与同步文档。'
  }
]
</script>

<template>
  <div>
    <PageHero
      eyebrow="联系 / CONTACT"
      title="交流与反馈"
      description="如果你在使用 Tess 时遇到问题，或想交流语言设计与编译器实现，欢迎来信或在 GitHub 上参与讨论。"
    />

    <section class="section">
      <div class="container contact-grid">
        <div class="contact-card card">
          <p class="eyebrow">邮件联系</p>
          <a class="email" :href="`mailto:${site.email}`">{{ site.email }}</a>
          <p class="contact-note">
            建议在邮件中说明：使用的编译器版本（tessc / tessrc）、运行环境、问题现象与复现步骤；
            如果是语言或工具建议，请描述使用场景与期望。
          </p>
          <a class="btn btn-primary" :href="`mailto:${site.email}`">发送邮件</a>
        </div>

        <div class="cooperation">
          <h2>可以找我们做什么</h2>
          <ul class="cooperation-list">
            <li v-for="(item, index) in cooperation" :key="item.title">
              <span class="cooperation-index">{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section note-section">
      <div class="container note-card">
        <h2>关于官网内容</h2>
        <p>
          本站由 Nginx 托管，前端使用 Vue3 构建，语言文档以 Markdown 维护、构建时编译为静态页面。
          网站内容提炼自 Tess 仓库 README 与语言规范；编译器实际行为以仓库测试与工具链输出为准。
        </p>
        <a class="text-link" :href="site.github" target="_blank" rel="noopener noreferrer">
          前往 GitHub 仓库 →
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: start;
  gap: 48px;
}

.contact-card {
  padding: 32px;
}

.email {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 1.15rem;
  word-break: break-all;
}

.contact-note {
  margin-bottom: 26px;
  color: var(--color-text-muted);
  font-size: 0.92rem;
}

.cooperation h2 {
  margin-bottom: 24px;
  font-size: 1.5rem;
}

.cooperation-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cooperation-list li {
  display: flex;
  gap: 18px;
  padding: 20px 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.cooperation-index {
  padding-top: 3px;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.cooperation-list h3 {
  margin-bottom: 6px;
  font-size: 1rem;
}

.cooperation-list p {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.note-section {
  padding-top: 0;
}

.note-card {
  padding: 40px;
  border-radius: var(--radius-lg);
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
}

.note-card h2 {
  margin-bottom: 12px;
  font-size: 1.35rem;
}

.note-card p {
  max-width: 66ch;
  margin-bottom: 20px;
  color: var(--color-text-muted);
}

.text-link {
  color: var(--color-primary);
  font-size: 0.92rem;
  font-weight: 600;
}

.text-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 860px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .contact-card,
  .note-card {
    padding: 26px 22px;
  }
}
</style>
