<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteHeader from './components/layout/SiteHeader.vue'
import HeroSection from './components/home/HeroSection.vue'
import ProjectsSection from './components/home/ProjectsSection.vue'
import TechnicalHighlightsSection from './components/home/TechnicalHighlightsSection.vue'
import SkillStackSection from './components/home/SkillStackSection.vue'
import ExperienceSection from './components/home/ExperienceSection.vue'
import ContactSection from './components/home/ContactSection.vue'
import { profile } from './data/profile'

const scrollProgress = ref(0)
let revealObserver: IntersectionObserver | undefined

const updateScrollProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
}

onMounted(() => {
  const revealElements = document.querySelectorAll<HTMLElement>('.animate-fade-up')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('is-visible'))
  } else {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    revealElements.forEach((element) => revealObserver?.observe(element))
  }

  updateScrollProgress()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })
  window.addEventListener('resize', updateScrollProgress)
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('resize', updateScrollProgress)
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-950">
    <div
      class="scroll-progress fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-cyan-400"
      :style="{ transform: `scaleX(${scrollProgress})` }"
      aria-hidden="true"
    ></div>
    <a
      href="#main-content"
      class="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition focus:translate-y-0"
    >
      跳转到主要内容
    </a>
    <SiteHeader />

    <main id="main-content">
      <HeroSection />
      <ProjectsSection />
      <TechnicalHighlightsSection />
      <SkillStackSection />
      <ExperienceSection />
      <ContactSection />
    </main>

    <footer class="border-t border-slate-800 bg-slate-950 px-5 py-6 text-center text-sm text-slate-400">
      <p>© 2026 {{ profile.name }} · Built with Vue 3 &amp; TypeScript</p>
    </footer>
  </div>
</template>
