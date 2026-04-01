<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTrackStore } from '@/stores/trackStore.ts'
import { useSelectAlbumQuery } from '@/queries/useSelectAlbumQuery.ts'
import ThePlayer from '@/components/ui/ThePlayer.vue'
import { secondsToMinutes } from '@/utils/secondsToMinutes.ts'
import AlbumDropdown from '@/components/ui/dropdowns/AlbumDropdown.vue'
import {
  playIcon,
  pauseIcon,
  shuffleActiveIcon,
  shuffleInactiveIcon,
} from '@/assets/icons/index.ts'

const store = useTrackStore()
const route = useRoute()
const albumId = computed(() => route.params.id as string)
const { data: album, isLoading: isAlbumLoading, error: albumError } = useSelectAlbumQuery(albumId)
</script>

<template>
  <div>
    <div v-if="isAlbumLoading" class="text-gray-400 text-center mt-20">Loading...</div>
    <div v-else-if="albumError" class="text-red-500 text-center mt-20">Failed to load data</div>

    <div v-else-if="album">
      <div class="bg-gradient-to-b from-[#353535]/90 to-[#272727]/40 p-8 flex flex-col">
        <div class="flex items-end gap-6 mb-0">
          <img :src="album.cover" alt="cover" class="w-50 h-50 rounded-md shadow-lg" />
          <div class="flex flex-col">
            <h2 class="text-[50px] font-bold text-white select-none">{{ album.title }}</h2>
            <h3 class="font-light select-none">{{ album?.artist.name }}</h3>
          </div>
        </div>
      </div>

      <div class="p-8 flex flex-col pt-0 bg-gradient-to-b from-[#2E2E2E]/10 to-[#2E2E2E]/20">
        <div class="p-5 pl-0 flex items-center gap-4">
          <button
            class="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center hover:scale-105 transition-transform duration-200 shadow-md cursor-pointer"
            @click="store.playPlaylist(album)"
          >
            <img :src="store.isPlaying ? pauseIcon : playIcon" alt="play" class="w-4 h-4" />
          </button>

          <button
            class="flex items-center justify-center active:scale-105"
            @click="store.toggleShuffle()"
          >
            <img
              :src="store.isShuffled ? shuffleActiveIcon : shuffleInactiveIcon"
              alt="shuffle"
              class="w-8 h-8 cursor-pointer"
              :class="{ 'filter invert': !store.isShuffled }"
            />
          </button>
        </div>

        <hr class="w-full h-px bg-neutral-700 border-0 dark:bg-neutral-700 mb-4" />
        <ul>
          <li
            v-for="(track, index) in album.tracks"
            :key="track.id"
            class="track-row flex items-center justify-between p-2 mt-2 rounded-md hover:bg-neutral-800 transition-colors"
            @click="store.togglePlayPause(track, index, album.tracks, album)"
          >
            <div class="w-4 h-4 relative flex items-center justify-center">
              <span
                class="track-number text-neutral-400 absolute inset-0 flex items-center justify-center transition-opacity duration-150"
              >
                {{ index + 1 }}
              </span>

              <button
                class="play-pause-button cursor-pointer absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150"
                :class="{
                  'is-active-playing': store.activeTrack?.id === track.id && store.isPlaying,
                  'is-active-paused': store.activeTrack?.id === track.id && !store.isPlaying,
                }"
              >
                <img
                  class="filter invert w-full h-full object-contain absolute inset-0 play-icon"
                  src="@/assets/icons/play-button-arrowhead.png"
                />
                <img
                  class="filter invert w-full h-full object-contain absolute inset-0 pause-icon"
                  src="@/assets/icons/pause.png"
                />
              </button>
            </div>

            <div class="flex-1 ml-4">
              <p class="text-white font-medium truncate select-none">{{ track.title }}</p>
              <p class="text-neutral-400 text-sm truncate select-none">{{ album.title }}</p>
            </div>

            <album-dropdown :track="track" class="track-action" />
            <span class="text-neutral-400 text-sm">{{ secondsToMinutes(track.duration) }}</span>
          </li>
        </ul>
      </div>
    </div>

    <transition
      enter-active-class="transition-opacity duration-400 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
    >
      <div v-if="store.activeTrack" class="fixed bottom-0">
        <the-player />
      </div>
    </transition>
  </div>
</template>

<style scoped>
.track-number {
  transition: opacity 150ms ease;
}

.track-row:hover .track-number {
  opacity: 0;
}

.track-row:has(.is-active-playing) .track-number,
.track-row:has(.is-active-paused) .track-number {
  opacity: 0;
}

.play-pause-button {
  transition: opacity 150ms ease;
}

.track-row:hover .play-pause-button {
  opacity: 1;
}

.track-row:has(.is-active-playing),
.track-row:has(.is-active-paused) {
  background-color: rgb(55 55 55);
}

.play-icon {
  opacity: 1;
}
.pause-icon {
  opacity: 0;
}

.play-pause-button.is-active-playing {
  opacity: 1;
}
.play-pause-button.is-active-playing .play-icon {
  opacity: 0;
}
.play-pause-button.is-active-playing .pause-icon {
  opacity: 1;
}

.play-pause-button.is-active-paused {
  opacity: 1;
}
.play-pause-button.is-active-paused .play-icon {
  opacity: 1;
}
.play-pause-button.is-active-paused .pause-icon {
  opacity: 0;
}

.track-action {
  opacity: 0;
  transition: opacity 150ms ease;
}

.track-row:hover .track-action {
  opacity: 1;
}

.track-row:has([data-dropdown-open='true']) .track-action {
  opacity: 1;
}
</style>
