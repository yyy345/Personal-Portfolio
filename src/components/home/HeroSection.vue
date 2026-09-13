<script setup lang="ts">
import { profile } from '../../data/profile'

const actionClasses = {
  primary: 'bg-slate-950 text-white shadow-lg shadow-slate-900/10 hover:bg-slate-800',
  secondary: 'border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-100',
  ghost: 'text-slate-700 hover:bg-slate-100'
}
</script>

<template>
  <section
    class="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden px-5 py-16 lg:grid-cols-[1fr_320px] lg:px-8 lg:py-24"
  >
    <div
      class="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-200/30 blur-3xl"
    ></div>

    <div class="relative flex max-w-4xl flex-col justify-center">
      <p class="animate-fade-up mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
        {{ profile.name }} · {{ profile.englishRole }}
      </p>

      <h1
        class="animate-fade-up animate-delay-1 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl"
      >
        {{ profile.headline }}
      </h1>

      <p class="animate-fade-up animate-delay-2 mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
        {{ profile.summary }}
      </p>

      <div class="animate-fade-up animate-delay-2 mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
        <span class="inline-flex items-center gap-2">
          <span class="size-2 rounded-full bg-emerald-500"></span>
          {{ profile.availableTime }}
        </span>
        <span>{{ profile.location }}</span>
        <span>{{ profile.expectedRoles.join(' / ') }}</span>
      </div>

      <div class="animate-fade-up animate-delay-3 mt-7 flex flex-wrap gap-2">
        <span
          v-for="tag in profile.heroTags"
          :key="tag"
          class="rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/[0.02]"
        >
          {{ tag }}
        </span>
      </div>

      <div class="animate-fade-up animate-delay-4 mt-9 flex flex-wrap gap-3">
        <a
          v-for="action in profile.actions"
          :key="action.label"
          :href="action.href"
          :target="action.external ? '_blank' : undefined"
          :rel="action.external ? 'noopener noreferrer' : undefined"
          :download="action.download ? action.downloadName ?? '' : undefined"
          class="action-link inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition"
          :class="actionClasses[action.type]"
        >
          {{ action.label }}
        </a>
      </div>
    </div>

    <div class="animate-fade-up animate-delay-2 relative mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:mr-0">
      <div class="surface-card rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/80">
        <img
          :src="profile.photoUrl"
          :alt="profile.photoAlt"
          class="aspect-[3/4] w-full rounded-xl object-cover"
        />
        <div class="flex items-end justify-between gap-4 px-2 pb-1 pt-4">
          <div>
            <p class="font-bold text-slate-950">{{ profile.name }}</p>
            <p class="mt-1 text-sm text-slate-500">{{ profile.role }}</p>
          </div>
          <span class="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
            Open to work
          </span>
        </div>
      </div>
      <div
        class="pointer-events-none absolute -bottom-4 left-1/2 h-10 w-2/3 -translate-x-1/2 rounded-full bg-slate-900/10 blur-xl"
      ></div>
    </div>
  </section>
</template>
