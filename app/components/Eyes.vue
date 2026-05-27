<template>
  <div class="relative mx-auto mb-6 h-auto w-64">
    <img
      src="/bearcare-logomark.png"
      alt="bearcare-logomark"
      class="h-full w-full object-contain drop-shadow-2xl"
    />

    <div class="absolute inset-0 top-1/3 flex justify-center gap-6">
      <div
        ref="leftEyeRef"
        class="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white shadow-inner"
      >
        <div
          class="h-3 w-3 rounded-full bg-black transition-transform duration-75 ease-out"
          :style="leftPupilStyle"
        ></div>
      </div>

      <div
        ref="rightEyeRef"
        class="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white shadow-inner"
      >
        <div
          class="h-3 w-3 rounded-full bg-black transition-transform duration-75 ease-out"
          :style="rightPupilStyle"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, reactive, onMounted, onUnmounted } from '#imports';

const leftEyeRef = ref<HTMLElement | null>(null);
const rightEyeRef = ref<HTMLElement | null>(null);

const mouse = reactive({ x: 0, y: 0 });

const handleMouseMove = (event: MouseEvent) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
};

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);
});

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove);
});

const calculatePupilTransform = (eyeElement: HTMLElement | null) => {
  if (!eyeElement) return { transform: 'translate(0px, 0px)' };

  const rect = eyeElement.getBoundingClientRect();
  const eyeCenterX = rect.left + rect.width / 2;
  const eyeCenterY = rect.top + rect.height / 2;

  const angle = Math.atan2(mouse.y - eyeCenterY, mouse.x - eyeCenterX);

  const distance = Math.min(Math.hypot(mouse.x - eyeCenterX, mouse.y - eyeCenterY) / 10, 6);

  const tx = Math.cos(angle) * distance;
  const ty = Math.sin(angle) * distance;

  return { transform: `translate(${tx}px, ${ty}px)` };
};

const leftPupilStyle = computed(() => calculatePupilTransform(leftEyeRef.value));
const rightPupilStyle = computed(() => calculatePupilTransform(rightEyeRef.value));
</script>
