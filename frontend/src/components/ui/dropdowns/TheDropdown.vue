<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef } from 'vue'
import { useFloating, autoUpdate, flip, shift, offset } from '@floating-ui/vue'

const isOpened = defineModel({ default: false })
const closeDropdown = () => isOpened.value = false

const triggerRef = useTemplateRef<HTMLElement>('trigger')
const floatingRef = useTemplateRef<HTMLElement>('floating')
const dropdownRef = useTemplateRef<HTMLElement>('dropdown')

const { floatingStyles } = useFloating(triggerRef, floatingRef, {
  placement: 'bottom-end',
  middleware: [offset(4), flip({ fallbackPlacements: ['top-end'] }), shift({ padding: 8 })],
  whileElementsMounted: autoUpdate,
})

const toggleDropdown = () => {
  if (!isOpened.value) {
    document.dispatchEvent(new CustomEvent('dropdown:close-all'))
    isOpened.value = true
  } else {
    isOpened.value = false
  }
}

const outsideClick = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => {
  document.addEventListener('click', outsideClick)
  document.addEventListener('dropdown:close-all', closeDropdown)
})
onUnmounted(() => {
  document.removeEventListener('click', outsideClick)
  document.removeEventListener('dropdown:close-all', closeDropdown)
})
</script>

<template>
  <div class="relative inline-block" ref="dropdown" :data-dropdown-open="isOpened">
    <button
      @click.stop="toggleDropdown"
      ref="trigger"
      class="pt-1 pr-3 cursor-pointer flex items-center"
    >
      <slot name="trigger">
        <img
          src="@/assets/icons/dots.png"
          class="h-6 w-6 object-contain invert rotate-90"
          alt="dots"
        />
      </slot>
    </button>

    <Teleport to="body">
      <div ref="floating" :style="floatingStyles" class="z-[9999]">
        <Transition name="dropdown" appear>
          <div v-if="isOpened" class="w-58 bg-neutral-900 shadow-lg rounded-sm origin-top-right">
            <ul class="py-1">
              <slot></slot>
            </ul>
          </div>
        </Transition>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-10px);
  }
}

.dropdown-enter-active {
  animation: slideDown 0.2s ease forwards;
}
.dropdown-leave-active {
  animation: slideUp 0.15s ease forwards;
}
</style>
