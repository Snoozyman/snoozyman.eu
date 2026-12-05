<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { Project } from '../../types'
import ProjectCover from './ProjectCover.vue'

withDefaults(
  defineProps<{
    project: Project
    /** Spans the full row: cover beside the text from lg up. */
    wide?: boolean
    /** Small label above the title, e.g. "Featured". */
    label?: string
  }>(),
  { wide: false },
)
</script>

<template>
  <router-link
    :to="`/projects/${project.slug}`"
    :style="{ '--accent': project.accent }"
    class="group flex flex-col overflow-hidden rounded-xl border border-line bg-card transition-all hover:border-accent/60 hover:shadow-lg"
    :class="wide ? 'sm:col-span-2 lg:grid lg:grid-cols-2' : ''"
  >
    <ProjectCover
      :project="project"
      :eager="wide"
      :class="wide ? 'lg:order-2 lg:h-full' : ''"
      :ratio="wide ? 'aspect-[16/10] lg:aspect-auto lg:min-h-80' : 'aspect-[16/10]'"
    />

    <div class="flex flex-1 flex-col p-6" :class="wide ? 'lg:p-8' : ''">
      <p
        v-if="label"
        class="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-accent-fg"
      >
        {{ label }}
      </p>
      <h3
        class="flex items-center gap-2.5 font-semibold text-gray-900 dark:text-gray-100 transition-colors group-hover:text-accent-fg"
        :class="wide ? 'text-2xl' : 'text-lg'"
      >
        <img
          v-if="project.logo"
          :src="project.logo"
          alt=""
          aria-hidden="true"
          class="shrink-0"
          :class="wide ? 'h-8 w-8' : 'h-6 w-6'"
        />
        {{ project.title }}
      </h3>
      <p
        class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400"
      >
        {{ wide ? project.longDescription || project.description : project.description }}
      </p>

      <div class="mt-4 flex flex-wrap gap-1.5">
        <span
          v-for="tag in project.tags"
          :key="tag"
          class="rounded-md bg-gray-100 px-2 py-1 font-mono text-[0.7rem] text-gray-600 dark:bg-white/5 dark:text-gray-400"
        >
          {{ tag }}
        </span>
      </div>

      <span
        v-if="wide"
        class="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent-fg lg:mt-auto lg:pt-6"
      >
        View project <ArrowRight class="h-3.5 w-3.5" />
      </span>
    </div>
  </router-link>
</template>
