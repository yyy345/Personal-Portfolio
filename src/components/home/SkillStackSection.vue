<script setup lang="ts">
import { capabilities, skillCategories } from '../../data/skills'

const levelLabels = {
  core: '核心',
  experienced: '熟练',
  familiar: '了解'
}
</script>

<template>
  <section id="skills" class="border-t border-slate-200 bg-slate-50 py-16 lg:py-20">
    <div class="mx-auto max-w-6xl px-5 lg:px-8">
      <div class="animate-fade-up max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Skills</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          技术栈与核心能力
        </h2>
        <p class="mt-4 text-base leading-7 text-slate-600">
          用能力卡片概括求职优势，用技能分类展示可落地的前端工程实践。
        </p>
      </div>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <article
          v-for="(capability, index) in capabilities"
          :key="capability.id"
          class="surface-card animate-fade-up rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          :style="{ animationDelay: `${index * 60}ms` }"
        >
          <h3 class="text-lg font-bold text-slate-950">{{ capability.title }}</h3>
          <p class="mt-3 text-sm leading-6 text-slate-600">{{ capability.summary }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="keyword in capability.keywords"
              :key="keyword"
              class="rounded-full bg-cyan-50 px-2.5 py-1 text-xs font-medium text-cyan-700"
            >
              {{ keyword }}
            </span>
          </div>
        </article>
      </div>

      <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(category, index) in skillCategories"
          :key="category.id"
          class="surface-card animate-fade-up rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          :style="{ animationDelay: `${index * 70}ms` }"
        >
          <h3 class="text-xl font-bold text-slate-950">{{ category.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">{{ category.description }}</p>

          <div class="mt-5 space-y-4">
            <div
              v-for="item in category.items"
              :key="item.name"
              class="rounded-lg border border-slate-100 bg-slate-50 p-4 transition-colors duration-200 hover:border-cyan-100 hover:bg-white"
            >
              <div class="flex items-center justify-between gap-3">
                <h4 class="font-semibold text-slate-950">{{ item.name }}</h4>
                <span class="rounded-full bg-slate-950 px-2.5 py-1 text-xs font-medium text-white">
                  {{ levelLabels[item.level] }}
                </span>
              </div>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ item.description }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
