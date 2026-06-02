<script setup lang="ts">
import { profile } from '../../data/profile'
</script>

<template>
  <section id="experience" class="border-t border-slate-200 bg-white py-16 lg:py-20">
    <div class="mx-auto max-w-6xl px-5 lg:px-8">
      <div class="animate-fade-up max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Experience</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          实习经历
        </h2>
        <p class="mt-4 text-base leading-7 text-slate-600">
          简单展示真实业务协作经历，突出前端模块开发、接口联调和工程实践。
        </p>
      </div>

      <div class="mt-10 grid gap-5">
        <article
          v-for="(experience, index) in profile.experiences"
          :key="`${experience.company}-${experience.department}`"
          class="surface-card animate-fade-up rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
          :style="{ animationDelay: `${index * 80}ms` }"
        >
          <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h3 class="text-xl font-bold text-slate-950">
                {{ experience.company }} · {{ experience.department }}
              </h3>
              <p class="mt-2 text-sm font-semibold text-cyan-700">
                {{ experience.position }}
              </p>
            </div>
            <p v-if="experience.period" class="text-sm font-medium text-slate-500">
              {{ experience.period }}
            </p>
          </div>

          <p class="mt-5 max-w-4xl text-sm leading-7 text-slate-600">
            {{ experience.summary }}
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="keyword in experience.keywords"
              :key="keyword"
              class="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
            >
              {{ keyword }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

