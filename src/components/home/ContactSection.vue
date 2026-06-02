<script setup lang="ts">
import { profile } from '../../data/profile'
</script>

<template>
  <section id="contact" class="border-t border-slate-200 bg-slate-950 py-16 text-white lg:py-20">
    <div class="mx-auto max-w-6xl px-5 lg:px-8">
      <div class="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div class="animate-fade-up">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Contact</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            期待前端实习与秋招机会
          </h2>
          <p class="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            {{ profile.summary }}
          </p>

          <div class="mt-7 flex flex-wrap gap-3">
            <a
              :href="`mailto:${profile.email}`"
              class="action-link inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              发送邮件
            </a>
            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="action-link inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              查看 GitHub
            </a>
            <a
              :href="profile.resumeUrl"
              :download="profile.resumeFileName"
              class="action-link inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              下载简历
            </a>
          </div>
        </div>

        <div class="animate-fade-up animate-delay-2 rounded-xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/20">
          <dl class="space-y-5 text-sm">
            <div>
              <dt class="text-slate-400">GitHub</dt>
              <dd class="mt-1 break-all font-medium text-white">{{ profile.github }}</dd>
            </div>
            <div>
              <dt class="text-slate-400">Email</dt>
              <dd class="mt-1 break-all font-medium text-white">{{ profile.email }}</dd>
            </div>
            <div>
              <dt class="text-slate-400">期望岗位</dt>
              <dd class="mt-1 font-medium text-white">{{ profile.expectedRoles.join(' / ') }}</dd>
            </div>
            <div>
              <dt class="text-slate-400">可到岗时间</dt>
              <dd class="mt-1 font-medium text-white">{{ profile.availableTime }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
