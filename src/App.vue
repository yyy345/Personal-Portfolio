<script setup lang="ts">
import SiteHeader from './components/layout/SiteHeader.vue'
import HeroSection from './components/home/HeroSection.vue'
import ProjectsSection from './components/home/ProjectsSection.vue'
import SkillStackSection from './components/home/SkillStackSection.vue'
import ExperienceSection from './components/home/ExperienceSection.vue'
import ContactSection from './components/home/ContactSection.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-950">
    <SiteHeader />

    <main>
      <HeroSection />
      <ProjectsSection />
      <SkillStackSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  </div>
</template>
