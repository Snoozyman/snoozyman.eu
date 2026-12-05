<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'
import ProjectCover from '../components/ui/ProjectCover.vue'

const route = useRoute()
const project = projects.find((p) => p.slug === route.params.slug)

useHead({
  title: () => project ? `${project.title} — snoozyman` : '404 — snoozyman',
  meta: () => project ? [
    { name: 'description', content: project.description },
    { property: 'og:title', content: `${project.title} — snoozyman` },
    { property: 'og:description', content: project.description },
    { property: 'og:url', content: `https://snoozyman.eu/projects/${project.slug}` },
  ] : [],
})
</script>

<template>
  <main class="mx-auto max-w-3xl px-6 py-16">
    <router-link
      to="/projects"
      class="mb-8 inline-flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
    >
      &larr; Back to projects
    </router-link>

    <div v-if="project" :style="{ '--accent': project.accent }">
      <ProjectCover
        :project="project"
        eager
        class="mb-8 rounded-xl border border-line"
      />

      <p
        class="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-accent-fg"
      >
        Project
      </p>
      <h1
        class="mb-4 flex items-center gap-3 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100"
      >
        <img
          v-if="project.logo"
          :src="project.logo"
          alt=""
          aria-hidden="true"
          class="h-11 w-11 shrink-0"
        />
        {{ project.title }}
      </h1>

      <div class="mb-6 flex flex-wrap gap-1.5">
        <span
          v-for="tag in project.tags"
          :key="tag"
          class="rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs text-gray-600 dark:bg-white/5 dark:text-gray-400"
        >
          {{ tag }}
        </span>
      </div>

      <p
        v-if="project.longDescription"
        class="mb-8 text-gray-600 dark:text-gray-400 leading-relaxed"
      >
        {{ project.longDescription }}
      </p>

      <div v-if="project.highlights?.length" class="mb-8">
        <h2
          class="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100"
        >
          Highlights
        </h2>
        <ul class="list-disc space-y-1 pl-5 text-gray-600 dark:text-gray-400">
          <li v-for="item in project.highlights" :key="item">
            {{ item }}
          </li>
        </ul>
      </div>

      <div class="flex gap-4">
        <a
          v-if="project.links.github"
          :href="project.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg bg-gray-900 dark:bg-gray-100 px-4 py-2 text-sm font-medium text-white dark:text-gray-900 transition-colors hover:bg-gray-700 dark:hover:bg-gray-300"
        >
          View on GitHub
        </a>
        <a
          v-if="project.links.live"
          :href="project.links.live"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          Live Site
        </a>
      </div>
    </div>

    <div v-else class="py-20 text-center">
      <p class="text-gray-500 dark:text-gray-400">
        Project not found.
      </p>
      <router-link
        to="/projects"
        class="mt-4 inline-block text-sm text-brand-600 dark:text-brand-400 hover:underline"
      >
        &larr; Back to projects
      </router-link>
    </div>
  </main>
</template>
