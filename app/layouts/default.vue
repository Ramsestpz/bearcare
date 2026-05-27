<template>
  
  <div class="flex h-screen bg-zinc-50 font-sans">
    <aside class="bg-bearcare-navy z-10 flex w-64 flex-col text-white shadow-xl">
      <div class="flex items-center justify-center gap-3 border-b border-white/10 p-6">
        <NuxtImg
          src="/bearcare-logomark.png"
          alt="BearCare Logo"
          width="40"
          height="40"
          class="h-10 w-10 drop-shadow-md"
          loading="lazy"
          format="webp"
          sizes="40px"
          densities="1x,2x"
        />
        <h2 class="text-2xl font-bold tracking-wide text-white">
          Bear<span class="text-bearcare-cyan">Care</span>
        </h2>
      </div>

      <nav class="flex-1 space-y-2 px-4 py-6">
        <NuxtLink
          v-for="item in navigationItems"
          :key="item.to"
          :to="item.to"
          class="hover:text-bearcare-cyan flex items-center gap-3 rounded-xl px-4 py-3 text-[#a0a5b1] transition-all duration-200 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bearcare-cyan"
        >
          <component :is="item.icon" class="h-5 w-5" />
          <span class="font-medium">{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <div class="border-t border-white/10 p-6">
        <button
          @click="handleLogout"
          class="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-400/10 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
        >
          <component :is="IconLogout" class="h-5 w-5" />
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <main class="flex-1 overflow-y-auto">
      <div class="p-8">
        <NuxtPage
          :transition="{
            name: 'page',
            mode: 'out-in'
          }"
        />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import {
  IconLayoutDashboard,
  IconUsers,
  IconCash,
  IconMessage2,
  IconCalendarEventFilled,
  IconLogout,
} from '@tabler/icons-vue';

interface NavigationItem {
  to: string;
  label: string;
  icon: any;
}

import { IconUser } from '@tabler/icons-vue';

const navigationItems: NavigationItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: IconLayoutDashboard },
  { to: '/patients', label: 'Pacientes', icon: IconUsers },
  { to: '/payments', label: 'Pagos', icon: IconCash },
  // { to: '/messages', label: 'Mensajes', icon: IconMessage2 },
  { to: '/appointments', label: 'Agenda', icon: IconCalendarEventFilled },
  { to: '/profile', label: 'Perfil', icon: IconUser },
]

const { logout } = useAuth();

const handleLogout = async () => {
  await logout();
};
</script>

<style scoped>
.router-link-active {
  background-color: rgba(61, 181, 164, 0.1);
  color: #3db5a4;
  font-weight: 600;
}
</style>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>