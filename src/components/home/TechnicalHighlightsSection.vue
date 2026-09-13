<script setup lang="ts">
import { computed } from 'vue'
import { projects } from '../../data/projects'
import { technicalHighlights } from '../../data/skills'

const projectNames = computed(() => new Map(projects.map((project) => [project.id, project.name])))
</script>

<template>
  <section id="highlights" class="border-t border-slate-800 bg-slate-950 py-16 text-white lg:py-20">
    <div class="mx-auto max-w-6xl px-5 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div class="animate-fade-up lg:sticky lg:top-28 lg:self-start">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Engineering Cases</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">技术不只是关键词</h2>
          <p class="mt-4 max-w-xl text-base leading-7 text-slate-300">
            从具体问题出发，展示我如何设计方案、拆解实现，并将结果落到可维护的工程中。
          </p>
          <p class="mt-6 text-sm leading-6 text-slate-400">点击案例可展开查看“问题 → 方案 → 结果”。</p>
        </div>

        <div class="grid gap-3">
          <details
            v-for="(highlight, index) in technicalHighlights"
            :key="highlight.id"
            :open="index < 2"
            class="case-card animate-fade-up group rounded-xl border border-white/10 bg-white/[0.06] open:bg-white/[0.09]"
            :style="{ animationDelay: `${index * 55}ms` }"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 sm:px-6">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
                  {{ projectNames.get(highlight.projectId) }}
                </p>
                <h3 class="mt-2 text-lg font-bold text-white">{{ highlight.title }}</h3>
              </div>
              <span class="case-plus grid size-8 shrink-0 place-items-center rounded-full border border-white/15 text-lg text-slate-300" aria-hidden="true">+</span>
            </summary>

            <div class="grid gap-4 border-t border-white/10 px-5 py-5 sm:grid-cols-3 sm:px-6">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">问题</p>
                <p class="mt-2 text-sm leading-6 text-slate-300">{{ highlight.problem }}</p>
              </div>
              <div>
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">方案</p>
                <p class="mt-2 text-sm leading-6 text-slate-300">{{ highlight.solution }}</p>
              </div>
              <div>
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">结果</p>
                <p class="mt-2 text-sm leading-6 text-slate-300">{{ highlight.result }}</p>
              </div>
              <div class="flex flex-wrap gap-2 sm:col-span-3">
                <span
                  v-for="keyword in highlight.keywords"
                  :key="keyword"
                  class="rounded-full bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-200"
                >
                  {{ keyword }}
                </span>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>
