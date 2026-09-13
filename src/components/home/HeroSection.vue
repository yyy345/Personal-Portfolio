<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../../data/profile'

const actionClasses = {
  primary: 'bg-slate-950 text-white shadow-lg shadow-slate-900/10 hover:bg-slate-800',
  secondary: 'border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-100',
  ghost: 'text-slate-700 hover:bg-slate-100'
}

const heroRef = ref<HTMLElement>()

const updatePointerGlow = (event: PointerEvent) => {
  if (!heroRef.value || event.pointerType === 'touch') return
  const bounds = heroRef.value.getBoundingClientRect()
  heroRef.value.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
  heroRef.value.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
}
</script>

<template>
  <section
    ref="heroRef"
    class="hero-stage relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden px-5 py-16 lg:min-h-[760px] lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8 lg:py-24"
    @pointermove="updatePointerGlow"
  >
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="hero-pointer-glow" aria-hidden="true"></div>
    <div class="hero-scanline" aria-hidden="true"></div>

    <div class="relative flex min-w-0 max-w-4xl flex-col justify-center">
      <p class="animate-fade-up mb-5 flex items-center gap-3 text-sm font-semibold text-cyan-700">
        <span class="signal-dot relative size-2.5 rounded-full bg-emerald-500"></span>
        {{ profile.name }} / {{ profile.englishRole }}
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

      <div class="hero-marquee animate-fade-up animate-delay-3 mt-8" aria-label="核心技术栈">
        <div class="hero-marquee-track">
          <div
            v-for="groupIndex in 2"
            :key="groupIndex"
            class="flex shrink-0 gap-2 pr-2"
            :aria-hidden="groupIndex === 2"
          >
            <span
              v-for="tag in profile.heroTags"
              :key="`${groupIndex}-${tag}`"
              class="whitespace-nowrap rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/[0.02]"
            >
              {{ tag }}
            </span>
          </div>
        </div>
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

    <div class="animate-fade-up animate-delay-2 hero-portrait-wrap relative mx-auto min-w-0 w-full max-w-[280px] sm:max-w-[320px] lg:mr-0">
      <div class="hero-orbit hero-orbit-outer" aria-hidden="true">
        <span class="hero-orbit-node">Vue</span>
      </div>
      <div class="hero-orbit hero-orbit-inner" aria-hidden="true">
        <span class="hero-orbit-node">TS</span>
      </div>
      <div class="surface-card hero-portrait relative z-10 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/80">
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
      <div class="hero-stream-chip" aria-hidden="true">
        <span class="size-1.5 rounded-full bg-cyan-400"></span>
        SSE streaming
      </div>
      <div
        class="pointer-events-none absolute -bottom-4 left-1/2 h-10 w-2/3 -translate-x-1/2 rounded-full bg-slate-900/10 blur-xl"
      ></div>
    </div>
  </section>
</template>
