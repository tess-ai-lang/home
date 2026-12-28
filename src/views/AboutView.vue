<script setup>
import { site } from '@/data/site'
import { useSeo } from '@/composables/useSeo'
import PageHero from '@/components/PageHero.vue'

useSeo({
  title: '关于 Tess',
  description:
    '了解 Tess 编程语言：面向 AI 编写的静态类型、AOT 编译语言，强调零歧义语法、静态全量推导、AOT 原生执行与结构化诊断。'
})

const focusAreas = [
  {
    title: '语言设计',
    description: '显式且可局部判定的语法，没有宏、重载、隐式转换、继承、truthiness、null 与异常。'
  },
  {
    title: '编译器实现',
    description: 'Rust 参考编译器 tessrc 与用 Tess 编写的自举编译器 compiler-tess，在错误码与行列区间上对齐。'
  },
  {
    title: '工具链与生态',
    description: '单二进制提供 check、build、run、test、fmt、doc、dap，以及 L2 插件、HTTP 与包管理工具。'
  }
]

const techStack = ['Tess', 'Rust', 'MIR', 'x86-64', 'COFF', 'ELF', 'MIT', 'JSON Lines']
</script>

<template>
  <div>
    <PageHero
      eyebrow="关于 / ABOUT"
      title="让 AI 编写代码的可靠性达到人类工程师的水平"
      :description="`${site.name}是一门静态类型、提前编译（AOT）的编程语言，目标是让 AI 编写、阅读与修复代码的可靠性达到人类工程师的水平。`"
    />

    <section class="section">
      <div class="container intro-grid">
        <div class="intro-copy">
          <p class="eyebrow">Tess 是什么</p>
          <h2>显式语法与全量推导</h2>
          <p>
            Tess 的语法刻意保持显式且可局部判定：用花括号而非缩进语义、强制分号、条件必须加括号，
            并且没有宏、没有重载、没有隐式转换、没有继承、没有 truthiness、没有 null、没有异常、没有隐式返回。
          </p>
          <p>
            所有表达式在编译期完成全量类型推导；无法判定的表达式一律报编译错误，绝不静默退化为动态类型。
            仓库包含一个 Rust 参考编译器（tessrc）与一个用 Tess 自身编写的自举编译器（tessc）。
          </p>
        </div>

        <aside class="intro-card card">
          <h3>基本信息</h3>
          <dl>
            <div>
              <dt>定位</dt>
              <dd>面向 AI 编写的 CLI 编程语言</dd>
            </div>
            <div>
              <dt>特性</dt>
              <dd>零歧义语法 · 静态全量推导 · AOT 原生执行 · 结构化诊断</dd>
            </div>
            <div>
              <dt>实现</dt>
              <dd>Rust 参考编译器 + Tess 自举编译器</dd>
            </div>
            <div>
              <dt>许可</dt>
              <dd>MIT License · Copyright © 2026 delly.net</dd>
            </div>
            <div>
              <dt>官网</dt>
              <dd>{{ site.domain }}</dd>
            </div>
            <div>
              <dt>联系</dt>
              <dd><a :href="`mailto:${site.email}`">{{ site.email }}</a></dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <section class="section focus-section">
      <div class="container">
        <p class="eyebrow">我们关注什么</p>
        <h2>三个相互支撑的方向</h2>
        <div class="focus-grid">
          <article v-for="area in focusAreas" :key="area.title" class="focus-card card">
            <h3>{{ area.title }}</h3>
            <p>{{ area.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="eyebrow">关键词</p>
        <h2>语言与工具链</h2>
        <ul class="stack-list">
          <li v-for="tech in techStack" :key="tech">{{ tech }}</li>
        </ul>
        <p class="stack-note">
          编译器经目标无关 MIR 生成自研 x86-64 汇编，由自研汇编器编码为目标文件、自研 tess-link 链接
          Tess runtime 归档为原生可执行文件；不依赖 LLVM、clang、as、cc，没有解释器，也没有运行期 JIT。
        </p>
      </div>
    </section>

    <section class="section cta-section">
      <div class="container cta-card">
        <h2>想了解更多或参与贡献？</h2>
        <p>欢迎阅读文档，或在 GitHub 上提交 Issue 与 Pull Request。</p>
        <RouterLink class="btn btn-primary" to="/contact">联系我们</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  align-items: start;
  gap: 56px;
}

.intro-copy h2,
.focus-section h2,
.section h2 {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
}

.intro-copy p {
  margin-top: 18px;
  color: var(--color-text-muted);
}

.intro-card {
  padding: 26px;
}

.intro-card h3 {
  margin-bottom: 18px;
  font-size: 1rem;
}

.intro-card dl {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
}

.intro-card dt {
  margin-bottom: 2px;
  color: var(--color-text-soft);
  font-size: 0.76rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.intro-card dd {
  margin: 0;
  font-size: 0.92rem;
}

.intro-card a {
  color: var(--color-primary);
}

.focus-section {
  background: var(--color-surface-muted);
  border-block: 1px solid var(--color-border);
}

.focus-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 32px;
}

.focus-card {
  padding: 26px;
}

.focus-card h3 {
  margin-bottom: 10px;
  font-size: 1.05rem;
}

.focus-card p {
  color: var(--color-text-muted);
  font-size: 0.92rem;
}

.stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.stack-list li {
  padding: 8px 16px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  font-family: var(--font-mono);
  font-size: 0.84rem;
}

.stack-note {
  max-width: 66ch;
  margin-top: 24px;
  color: var(--color-text-muted);
}

.cta-section {
  padding-top: 0;
}

.cta-card {
  padding: 48px;
  border-radius: var(--radius-lg);
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  text-align: center;
}

.cta-card p {
  margin: 12px 0 24px;
  color: var(--color-text-muted);
}

@media (max-width: 900px) {
  .intro-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .focus-grid {
    grid-template-columns: 1fr;
  }

  .cta-card {
    padding: 32px 24px;
  }
}
</style>
