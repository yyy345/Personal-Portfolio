<script setup lang="ts">
import { ref } from 'vue'
import { navItems } from '../../data/nav'
import { profile } from '../../data/profile'

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm shadow-slate-900/[0.03] backdrop-blur"
  >
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
      <a
        href="#"
        class="action-link rounded-lg px-3 py-2 text-base font-bold tracking-tight text-slate-950"
        aria-label="Back to home"
        @click="closeMenu"
      >
        {{ profile.siteTitle }}
      </a>

      <div class="hidden items-center gap-1 md:flex">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          :download="item.type === 'download' ? item.downloadName ?? '' : undefined"
          class="action-link rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          :class="item.highlight ? 'bg-slate-950 text-white hover:bg-slate-800 hover:text-white' : ''"
        >
          {{ item.label }}
        </a>
      </div>

      <button
        type="button"
        class="action-link inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
        :aria-expanded="isMenuOpen"
        :aria-label="isMenuOpen ? '关闭导航菜单' : '打开导航菜单'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <svg v-if="!isMenuOpen" aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </nav>

    <div v-if="isMenuOpen" class="animate-dropdown border-t border-slate-200 bg-white px-5 py-3 md:hidden">
      <div class="mx-auto flex max-w-6xl flex-col gap-2">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          :download="item.type === 'download' ? item.downloadName ?? '' : undefined"
          class="action-link rounded-lg px-3 py-3 text-sm font-medium text-slate-700"
          :class="item.highlight ? 'bg-slate-950 text-white' : 'hover:bg-slate-100'"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
      </div>
    </div>
  </header>
</template>
