<script setup lang="ts">
import ProjectCard from '../common/ProjectCard.vue'
import { featuredProjects } from '../../data/projects'
</script>

<template>
  <section id="projects" class="border-t border-slate-200 bg-white py-16 lg:py-20">
    <div class="mx-auto max-w-6xl px-5 lg:px-8">
      <div class="animate-fade-up max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Projects</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          代表项目
        </h2>
        <p class="mt-4 text-base leading-7 text-slate-600">
          聚焦组件库与电商业务两个方向，展示组件封装、工程化、网络请求和业务流程实现能力。
        </p>
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-2">
        <ProjectCard
          v-for="(project, index) in featuredProjects"
          :key="project.id"
          :project="project"
          class="animate-fade-up"
          :style="{ animationDelay: `${index * 90}ms` }"
        />
      </div>
    </div>
  </section>
</template>
