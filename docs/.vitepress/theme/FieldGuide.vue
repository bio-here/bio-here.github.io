<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const zh = computed(() => lang.value.startsWith('zh'))
const local = path => withBase((zh.value ? '/zh/' : '/') + path)
const tools = [
  {
    name: 'placecare',
    description: 'Look up plant regulatory elements in the offline PLACE database.',
    chinese: '离线查阅 PLACE 植物顺式调控元件数据库。'
  },
  {
    name: 'seq-here',
    description: 'Inspect and combine local files with the CLI or the Rust library.',
    chinese: '使用命令行或 Rust 库查看、合并本地文件。'
  }
]
</script>

<template>
  <main class="field-guide" :class="{ 'field-zh': zh }">
    <section class="field-intro" aria-labelledby="intro-title">
      <div class="field-copy">
        <p class="field-eyebrow"><span></span>{{ zh ? 'Bioinformatics, right here.' : 'Open-source tools for research' }}</p>
        <h1 id="intro-title">{{ zh ? '生物信息学，' : 'Bioinformatics,' }}<br><em>{{ zh ? '就在手边。' : 'right here.' }}</em></h1>
        <p class="field-summary">{{ zh ? '在自己的电脑上查阅植物调控元件资料、处理序列文件。用命令行直接上手，也能接入 Rust 项目。' : 'Explore plant data and work with sequence files on your own machine. Use the command line or build with Rust.' }}</p>
        <div class="field-links">
          <a class="field-primary" :href="local('document')">{{ zh ? '阅读文档' : 'Read the docs' }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a>
          <a class="field-secondary" :href="local('project')">{{ zh ? '选择工具' : 'Compare tools' }}</a>
        </div>
      </div>
      <figure class="field-plate" aria-hidden="true">
        <img :src="withBase('/brand/ginkgo.svg')" width="600" height="500" alt="" fetchpriority="high">
        <figcaption><i>Ginkgo biloba</i><span>FIG. 01</span></figcaption>
      </figure>
    </section>
    <section class="field-index" aria-labelledby="index-title">
      <h2 id="index-title">{{ zh ? '项目手册' : 'Project guides' }}</h2>
      <div class="field-projects">
        <a v-for="tool in tools" :key="tool.name" :href="local(`project/${tool.name}`)" class="field-project">
          <img width="66" height="66" :src="withBase(`/brand/${tool.name}-avatar.svg`)" alt="">
          <div>
            <h3>{{ tool.name }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></h3>
            <p>{{ zh ? tool.chinese : tool.description }}</p>
          </div>
        </a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.field-guide {
  width: min(1152px, 88%);
  margin: 0 auto;
  padding-bottom: clamp(55px, 7vw, 110px);
  color: var(--vp-c-text-1);
  --motion: 240ms cubic-bezier(.24,.82,.25,1);
}
.field-intro { display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: clamp(44px, 5vw, 84px) 0 clamp(40px, 4.8vw, 72px); }
.field-copy { z-index: 1; }
.field-eyebrow, .field-index h2, figcaption span {
  display: flex; align-items: center; gap: 12px; color: var(--vp-c-text-2);
  font: 600 12px/1.5 var(--vp-font-family-mono); text-transform: uppercase; letter-spacing: .09em;
}
.field-eyebrow span { width: 8px; height: 8px; border-radius: 50%; background: var(--vp-c-brand-1); }
.field-zh .field-eyebrow { text-transform: none; letter-spacing: .035em; font-size: 14px; }
.field-copy h1 { color: var(--vp-c-text-1); font: 400 clamp(50px,6.15vw,83px)/1.045 var(--bh-serif); letter-spacing: -.054em; margin: 24px 0; }
.field-copy em { color: var(--vp-c-brand-1); font-weight: 400; }
.field-zh h1 { font: 630 clamp(43px,5.22vw,68px)/1.24 var(--vp-font-family-base); letter-spacing: -.04em; }
.field-zh em { font-family: 'STZhongsong','Songti SC','Noto Serif CJK SC','SimSun',serif; font-style: normal; font-weight: 600; }
.field-summary { line-height: 1.68; font-size: clamp(16px,1.4vw,18px); max-width: 26em; color: var(--vp-c-text-2); text-wrap: pretty; }
.field-zh .field-summary { line-height: 1.9; max-width: 23em; }
.field-links { display: flex; align-items: center; gap: clamp(22px,2.5vw,40px); margin-top: 32px; font-weight: 600; font-size: 15px; }
.field-links a { display: inline-flex; align-items: center; min-height: 48px; }
.field-primary { padding: 12px 23px; background: var(--vp-c-text-1); color: var(--vp-c-bg); border-radius: 28px; gap: 16px; transition: background var(--motion), transform var(--motion); }
.field-primary:hover { background: var(--vp-c-brand-1); transform: translateY(-2px); }
.field-primary:active { transform: scale(.98); }
.field-secondary { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 1px; }
.field-secondary:hover { color: var(--vp-c-text-1); }
.field-guide svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; transition: transform var(--motion); }
.field-primary:hover svg { transform: translateX(3px); }
.field-plate { position: relative; margin: 0; }
.field-plate img { width: 100%; height: auto; }
.field-plate figcaption { position: absolute; left: 63%; top: 77%; display: flex; align-items: baseline; flex-wrap: wrap; column-gap: 12px; color: var(--vp-c-text-2); }
.field-plate i { font: italic clamp(13px,1.15vw,17px)/1.5 var(--bh-serif); }
.field-plate span { font-size: 10px; font-weight: 400; }
.field-index h2 { gap: 20px; }
.field-zh .field-index h2 { font: 600 14px/1.6 var(--vp-font-family-base); }
.field-index h2::after { content: ''; height: 1px; background: var(--vp-c-divider); flex: 1; }
.field-projects { display: grid; grid-template-columns: 1fr 1fr; }
.field-project { display: flex; gap: clamp(16px,2vw,26px); align-items: flex-start; padding: 32px 28px 12px 0; }
.field-project img { flex: none; transition: transform var(--motion); }
.field-project h3 { font-weight: 650; letter-spacing: -.045em; font-size: 26px; line-height: 1.05; transition: color var(--motion); }
.field-project h3 svg { margin-left: 12px; display: inline; color: var(--vp-c-text-2); width: 16px; }
.field-project p { margin: 10px 0 0; max-width: 24em; font-size: 16px; line-height: 1.55; color: var(--vp-c-text-2); text-wrap: pretty; }
.field-project:hover h3 { color: var(--vp-c-brand-1); }
.field-project:hover img { transform: translateY(-3px); }
.field-project:hover svg { transform: translate(3px,-3px); }
@media (max-width: 960px) {
  .field-guide { width: 90%; }
  .field-intro { grid-template-columns: 52% 48%; }
  .field-copy h1 { margin: 20px 0; }
  .field-project img { width: 54px; height: 54px; }
  .field-project h3 { font-size: 23px; }
  .field-plate figcaption { left: 58%; top: 80%; }
}
@media (max-width: 759px) {
  .field-guide { width: min(87%, 540px); }
  .field-intro, .field-projects { grid-template-columns: 1fr; }
  .field-intro { padding: 48px 0 32px; gap: 26px; }
  .field-copy h1 { font-size: clamp(38px,11.25vw,64px); line-height: 1.1; }
  .field-zh h1 { font-size: clamp(38px,11vw,59px); line-height: 1.27; }
  .field-summary { font-size: 16px; }
  .field-eyebrow { font-size: 11px; }
  .field-links { margin-top: 24px; gap: 22px; font-size: 14px; }
  .field-primary { padding: 12px 17px; gap: 9px; }
  .field-plate { width: 96%; max-width: 380px; margin: auto; }
  .field-project { padding: 24px 0 14px; }
  .field-project p { font-size: 15px; }
}
@media (max-width: 379px) {
  .field-links { gap: 14px; font-size: 13px; }
  .field-plate span { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .field-guide { --motion: 0s; }
}
</style>
