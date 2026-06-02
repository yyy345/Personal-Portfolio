<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../../data/projects'

const props = defineProps<{
  project: Project
}>()

const githubLink = computed(() => props.project.links.find((link) => link.type === 'github'))
</script>

<template>
  <article class="surface-card flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
    <div>
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm font-semibold text-cyan-700">{{ project.subtitle }}</p>
        <p class="text-sm font-medium text-slate-500">{{ project.period }}</p>
      </div>
      <h3 class="mt-3 text-2xl font-bold tracking-tight text-slate-950">{{ project.name }}</h3>
      <p class="mt-4 text-sm leading-7 text-slate-600">{{ project.description }}</p>
    </div>

    <div class="mt-5 flex flex-wrap gap-2">
      <span
        v-for="tech in project.techStack"
        :key="tech"
        class="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
      >
        {{ tech }}
      </span>
    </div>

    <ul class="mt-6 space-y-3 text-sm leading-6 text-slate-700">
      <li v-for="highlight in project.highlights" :key="highlight" class="flex gap-3">
        <span class="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-500"></span>
        <span>{{ highlight }}</span>
      </li>
    </ul>

    <div class="mt-7 flex flex-1 items-end">
      <a
        v-if="githubLink"
        :href="githubLink.url"
        target="_blank"
        rel="noopener noreferrer"
        class="action-link inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        GitHub
      </a>
    </div>
  </article>
</template>
