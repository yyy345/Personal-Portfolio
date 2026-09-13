<script setup lang="ts">
import SiteHeader from './components/layout/SiteHeader.vue'
import HeroSection from './components/home/HeroSection.vue'
import ProjectsSection from './components/home/ProjectsSection.vue'
import TechnicalHighlightsSection from './components/home/TechnicalHighlightsSection.vue'
import SkillStackSection from './components/home/SkillStackSection.vue'
import ExperienceSection from './components/home/ExperienceSection.vue'
import ContactSection from './components/home/ContactSection.vue'
import { profile } from './data/profile'
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-950">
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
