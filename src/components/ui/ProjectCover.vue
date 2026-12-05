<script setup lang="ts">
import { Calendar, Code, Globe, LayoutTemplate, Music } from '@lucide/vue'
import type { Project, ProjectIcon } from '../../types'

withDefaults(
  defineProps<{ project: Project; eager?: boolean; ratio?: string }>(),
  { eager: false, ratio: 'aspect-[16/10]' },
)

const icons: Record<ProjectIcon, typeof Code> = {
  globe: Globe,
  calendar: Calendar,
  music: Music,
  code: Code,
  layout: LayoutTemplate,
}
</script>

<template>
  <div class="relative overflow-hidden bg-gray-100 dark:bg-white/5" :class="ratio">
    <template v-if="project.image">
      <img
        :src="project.image.light"
        :alt="project.image.alt"
        :width="project.image.width"
        :height="project.image.height"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="absolute inset-0 h-full w-full object-cover object-left-top"
        :class="project.image.dark ? 'dark:hidden' : ''"
      />
      <img
        v-if="project.image.dark"
        :src="project.image.dark"
        alt=""
        aria-hidden="true"
        :width="project.image.width"
        :height="project.image.height"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="absolute inset-0 hidden h-full w-full object-cover object-left-top dark:block"
      />
    </template>

    <div
      v-else
      class="cover-fallback absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <div
        class="rounded-2xl bg-card p-4 shadow-sm ring-1 ring-accent/25"
      >
        <component
          :is="icons[project.icon ?? 'code']"
          class="h-9 w-9 text-accent-fg"
          stroke-width="1.5"
        />
      </div>
    </div>
  </div>
</template>
