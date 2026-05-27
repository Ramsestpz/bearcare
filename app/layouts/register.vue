<template>
  <div
    class="bg-bearcare-navy/20 flex min-h-screen flex-col items-center justify-center p-4 font-sans text-[#a0a5b1]"
  >
    <div
      class="bg-bearcare-navy/5 w-full max-w-xl rounded-3xl border border-white/5 p-6 shadow-2xl md:p-8"
    >
      <Eyes />

      <slot />

      <div v-if="!isSignUpPage" class="my-6 border-t border-white/10"></div>
    </div>

    <div class="text-bearcare-navy/50 mt-6 flex items-center gap-3 text-sm">
      <IconLock stroke="1.5" />
      <span>Conexión cifrada de extremo a extremo.</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useRoute } from '#imports';
import { IconLock } from '@tabler/icons-vue';

const route = useRoute();

const isSignUpPage = computed(() => route.path === '/sign-up');
</script>
