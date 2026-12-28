<script setup>
import { site } from '@/data/site'
import { featuredDocs, featuredTools } from '@/data/content'
import { useSeo } from '@/composables/useSeo'
import SectionHeading from '@/components/SectionHeading.vue'

useSeo({ title: '', description: site.description })

const capabilities = [
  {
    index: '01',
    title: '零歧义、AI 优先的语法',
    description:
      '每条规则都是局部的、可机械判定的：显式 {} 块、强制分号、条件必须加括号，不引入自动分号插入。',
    points: ['没有宏、重载与隐式转换', '没有继承、truthiness、null 与异常', '同一段 token 序列只有一种合法解析']
  },
  {
    index: '02',
    title: '全量静态类型系统',
    description:
      '函数体类型全量推导，签名与字段显式声明，泛型单态化，Option/Result 配合 ? 让每条失败路径都显式可见。',
    points: ['无法判定的表达式一律编译报错', '绝不静默退化为动态类型', '借用检查与 match 穷尽性检查']
  },
  {
    index: '03',
    title: 'AOT 原生代码生成',
    description:
      '编译器经目标无关 MIR 生成自研 x86-64 汇编，由自研汇编器与 tess-link 链接 Tess runtime 归档为原生可执行文件。',
    points: ['不依赖 LLVM、clang、as、cc', '没有解释器，也没有运行期 JIT', 'String ARC 值语义 + 数组 COW']
  }
]

const principles = [
  {
    title: '局部可判定',
    description: '语法与类型规则只依赖局部信息，读到的代码就是编译器检查的代码。'
  },
  {
    title: '绝不静默降级',
    description: '不存在让「看起来能跑」的程序在运行期产生不同语义的动态逃逸口。'
  },
  {
    title: '可机器修复的诊断',
    description: '稳定错误码、1-based 行列区间与 JSON Lines 输出，把每个错误变成结构化修复任务。'
  }
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">{{ site.name }} · {{ site.englishName }}</p>
          <h1>面向 AI 编写的 CLI 编程语言，<br class="hero-break" />语法显式，语义确定。</h1>
          <p class="hero-lead">{{ site.description }}</p>
          <div class="hero-actions">
            <RouterLink class="btn btn-primary" to="/docs">阅读文档</RouterLink>
            <a
              class="btn btn-ghost"
              :href="site.github"
              target="_blank"
              rel="noopener noreferrer"
            >
              在 GitHub 查看 ↗
            </a>
          </div>
          <ul class="hero-facts">
            <li>
              <strong>零歧义语法</strong>
              <span>显式块与强制分号</span>
            </li>
            <li>
              <strong>静态全量推导</strong>
              <span>编译期确定每个类型</span>
            </li>
            <li>
              <strong>AOT 原生执行</strong>
              <span>自研 MIR 与 x86-64 后端</span>
            </li>
          </ul>
        </div>

        <div class="hero-visual" aria-hidden="true">
          <div class="visual-card">
            <div class="window-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <pre><code>fn main() -&gt; Unit {
    print("Hello, Tess!");
    return;
}</code></pre>
          </div>
          <div class="visual-badge">
            <strong>Hello, Tess!</strong>
            <span>tessc run hello.tess</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <SectionHeading
          eyebrow="特性 / FEATURES"
          title="为 AI 与人类共同设计的语言"
          description="Tess 的语法刻意保持显式且可局部判定，所有表达式在编译期完成全量类型推导。"
        />
        <div class="capability-grid">
          <article v-for="item in capabilities" :key="item.index" class="capability-card card">
            <span class="capability-index">{{ item.index }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <ul class="capability-points">
              <li v-for="point in item.points" :key="point">{{ point }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section docs-section">
      <div class="container">
        <SectionHeading
          eyebrow="文档 / DOCS"
          title="语言文档"
          description="从设计理念到工具链、插件、诊断与自举，按主题整理的 Tess 语言文档。"
        >
          <template #action>
            <RouterLink class="text-link" to="/docs">全部文档 →</RouterLink>
          </template>
        </SectionHeading>

        <div class="doc-grid">
          <RouterLink
            v-for="doc in featuredDocs"
            :key="doc.slug"
            class="doc-card card"
            :to="`/docs/${doc.slug}`"
          >
            <ul v-if="doc.tags.length" class="tag-list">
              <li v-for="tag in doc.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <h3>{{ doc.title }}</h3>
            <p>{{ doc.summary }}</p>
            <div class="doc-footer">
              <span aria-hidden="true">阅读文档 →</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container team-grid">
        <div class="team-copy">
          <p class="eyebrow">设计哲学 / PHILOSOPHY</p>
          <h2>把可靠性建立在语法与类型之上</h2>
          <p>
            Tess 的目标是让 AI 编写、阅读与修复代码的可靠性达到人类工程师的水平。语法、类型系统、内存模型、
            诊断与标准库都写在语言规范中，公共行为变化必须同步规范与文档。
          </p>
          <RouterLink class="btn btn-ghost" to="/about">进一步了解</RouterLink>
        </div>

        <ul class="principle-list">
          <li v-for="(item, index) in principles" :key="item.title" class="principle-item card">
            <span class="principle-index">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="section tools-section">
      <div class="container">
        <SectionHeading
          eyebrow="工具与生态 / ECOSYSTEM"
          title="编译器、插件与配套工具"
          description="围绕 Tess 语言的编译器实现、L2 插件与包管理工具。"
        >
          <template #action>
            <RouterLink class="text-link" to="/tools">全部工具 →</RouterLink>
          </template>
        </SectionHeading>

        <div class="tool-grid">
          <RouterLink
            v-for="tool in featuredTools"
            :key="tool.slug"
            class="tool-card card"
            :to="`/tools/${tool.slug}`"
          >
            <ul v-if="tool.tags.length" class="tag-list">
              <li v-for="tag in tool.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <h3>{{ tool.title }}</h3>
            <p>{{ tool.summary }}</p>
            <div class="tool-footer">
              <span aria-hidden="true">查看详情 →</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section cta-section">
      <div class="container">
        <div class="contact-cta">
          <p class="cta-eyebrow">参与贡献</p>
          <h2>一起完善 Tess 语言与工具链</h2>
          <p>欢迎提交 Issue 与 Pull Request，或来信交流语言设计、编译器实现与文档改进。</p>
          <div class="cta-actions">
            <RouterLink class="cta-button" to="/contact">联系我们</RouterLink>
            <a class="cta-link" :href="site.github" target="_blank" rel="noopener noreferrer">
              GitHub 仓库 ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding-block: 92px 100px;
  border-bottom: 1px solid var(--color-border);
  background:
    radial-gradient(circle at 8% 12%, var(--color-primary-soft), transparent 40%),
    radial-gradient(circle at 92% 0%, var(--color-accent-soft), transparent 38%),
    var(--color-bg);
}

.hero-inner {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 64px;
}

.hero-copy h1 {
  font-size: clamp(2.3rem, 5vw, 3.4rem);
  letter-spacing: -0.03em;
}

.hero-lead {
  max-width: 56ch;
  margin-top: 22px;
  color: var(--color-text-muted);
  font-size: 1.08rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.hero-facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 48px;
  padding-top: 28px;
  border-top: 1px solid var(--color-border);
}

.hero-facts strong {
  display: block;
  font-size: 1.05rem;
  color: var(--color-text);
}

.hero-facts span {
  color: var(--color-text-soft);
  font-size: 0.84rem;
}

.hero-visual {
  position: relative;
}

.visual-card {
  padding: 18px 20px 22px;
  border-radius: var(--radius-lg);
  background: #101828;
  box-shadow: var(--shadow-md);
  transform: rotate(-1.2deg);
}

.window-bar {
  display: flex;
  gap: 6px;
  margin-bottom: 16px;
}

.window-bar span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #38445a;
}

.window-bar span:first-child {
  background: #f97066;
}

.window-bar span:nth-child(2) {
  background: #fdb022;
}

.window-bar span:nth-child(3) {
  background: #32d583;
}

.visual-card pre {
  margin: 0;
  color: #c7d7ee;
  font-family: var(--font-mono);
  font-size: 0.86rem;
  line-height: 1.8;
  overflow-x: auto;
}

.visual-badge {
  position: absolute;
  right: -8px;
  bottom: -22px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 14px 20px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
}

.visual-badge strong {
  font-size: 0.95rem;
  color: var(--color-primary);
}

.visual-badge span {
  font-size: 0.76rem;
  color: var(--color-text-soft);
  font-family: var(--font-mono);
}

.capability-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.capability-card {
  padding: 28px 26px;
}

.capability-index {
  display: inline-block;
  margin-bottom: 18px;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
}

.capability-card h3 {
  margin-bottom: 10px;
  font-size: 1.12rem;
}

.capability-card > p {
  color: var(--color-text-muted);
  font-size: 0.92rem;
}

.capability-points {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-soft);
  font-size: 0.85rem;
}

.capability-points li::before {
  content: '—';
  margin-right: 8px;
  color: var(--color-primary);
}

.docs-section {
  background: var(--color-surface-muted);
  border-block: 1px solid var(--color-border);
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

.doc-grid,
.tool-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.doc-card,
.tool-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 26px;
  transition:
    transform var(--transition),
    box-shadow var(--transition),
    border-color var(--transition);
}

.doc-card:hover,
.tool-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.doc-card h3,
.tool-card h3 {
  font-size: 1.1rem;
}

.doc-card > p,
.tool-card > p {
  flex: 1;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.doc-footer,
.tool-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  color: var(--color-primary);
  font-size: 0.84rem;
}

.team-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: 56px;
}

.team-copy h2 {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
}

.team-copy > p {
  margin: 18px 0 26px;
  color: var(--color-text-muted);
}

.principle-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.principle-item {
  display: flex;
  gap: 18px;
  padding: 20px 22px;
}

.principle-index {
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding-top: 4px;
}

.principle-item h3 {
  margin-bottom: 6px;
  font-size: 1rem;
}

.principle-item p {
  color: var(--color-text-muted);
  font-size: 0.88rem;
}

.tools-section {
  background: var(--color-surface-muted);
  border-block: 1px solid var(--color-border);
}

.cta-section {
  padding-top: 0;
}

.contact-cta {
  padding: 56px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #0d3d44, #101828 70%);
  color: #fff;
}

.cta-eyebrow {
  margin-bottom: 14px;
  color: #7ce0d8;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.contact-cta h2 {
  max-width: 26ch;
  font-size: clamp(1.6rem, 3vw, 2.3rem);
}

.contact-cta > p {
  max-width: 56ch;
  margin-top: 16px;
  color: rgba(255, 255, 255, 0.75);
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  margin-top: 32px;
}

.cta-button {
  display: inline-flex;
  padding: 12px 24px;
  border-radius: 999px;
  background: #fff;
  color: #0d3d44;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background-color var(--transition);
}

.cta-button:hover {
  background: #d8f1f0;
}

.cta-link {
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.92rem;
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 960px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 56px;
  }

  .hero-visual {
    max-width: 480px;
  }

  .capability-grid,
  .doc-grid,
  .tool-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .team-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}

@media (max-width: 640px) {
  .hero {
    padding-block: 56px 64px;
  }

  .hero-facts {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .capability-grid,
  .doc-grid,
  .tool-grid {
    grid-template-columns: 1fr;
  }

  .contact-cta {
    padding: 32px 24px;
  }
}
</style>
