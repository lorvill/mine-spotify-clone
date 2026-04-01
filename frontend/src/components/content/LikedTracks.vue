<script setup lang="ts">
import { ref } from 'vue'
import { useTrackStore } from '@/stores/trackStore.ts'
import { secondsToMinutes } from '@/utils/secondsToMinutes.ts'
import ThePlayer from '@/components/ui/ThePlayer.vue'
import { useLikedTracksQuery } from '@/queries/useLikedTracksQuery.ts'
import AlbumDropdown from '@/components/ui/dropdowns/AlbumDropdown.vue'
import {
  playIcon,
  pauseIcon,
  shuffleActiveIcon,
  shuffleInactiveIcon,
} from '@/assets/icons/index.ts'

const { data, isLoading, isError } = useLikedTracksQuery()
const trackStore = useTrackStore()
const hoverIndex = ref<number | null>(null)

console.log(data)
</script>

<template>
  <div>
    <div v-if="isLoading" class="text-gray-400 text-center mt-20">Loading...</div>
    <div v-else-if="isError" class="text-red-500 text-center mt-20">Failed to load data</div>

    <div v-else-if="data" class="flex flex-col min-h-screen">
      <div class="p-8 flex-col bg-gradient-to-b from-[#6143b5]/90 to-[#3f2b78]/70">
        <div class="flex items-end gap-6 mb-0">
          <img
            src="https://misc.scdn.co/liked-songs/liked-songs-300.jpg"
            alt="cover"
            class="w-[200px] h-[200px] rounded-md shadow-2xl shadow-black/70"
          />
          <div class="flex flex-col gap-4">
            <p class="text-white font-light select-none">Private Playlist</p>
            <h2 class="text-[70px] font-bold text-white select-none">Liked Songs</h2>
          </div>
        </div>
      </div>

      <div class="flex flex-col p-8 pt-0 bg-gradient-to-b from-[#27234d]/80 to-[#594d78]/10 flex-1">
        <div class="p-5 pl-0 flex items-center gap-4">
          <button
            class="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center hover:scale-105 transition-transform duration-200 shadow-md cursor-pointer"
            @click="trackStore.playTracksList(data)"
          >
            <img :src="trackStore.isPlaying ? pauseIcon : playIcon" alt="play" class="w-4 h-4" />
          </button>

          <button
            class="flex items-center justify-center active:scale-105"
            @click="trackStore.toggleShuffle()"
          >
            <img
              :src="trackStore.isShuffled ? shuffleActiveIcon : shuffleInactiveIcon"
              alt="shuffle"
              class="w-8 h-8 cursor-pointer"
              :class="{ 'filter invert': !trackStore.isShuffled }"
            />
          </button>
        </div>

        <hr class="w-full h-px bg-neutral-700 border-0 dark:bg-neutral-700 mb-5" />
        <ul>
          <li
            v-for="(track, index) in data"
            :key="track.id"
            class="track-row flex items-center justify-between p-2 mt-2 rounded-md hover:bg-neutral-200/10 transition-colors"
            @click="trackStore.togglePlayPause(track, index, data)"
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
                  'is-active-playing':
                    trackStore.activeTrack?.id === track.id && trackStore.isPlaying,
                  'is-active-paused':
                    trackStore.activeTrack?.id === track.id && !trackStore.isPlaying,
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

            <div class="flex-2 ml-4">
              <p class="text-white font-medium truncate select-none">
                {{ data[index].track.title }}
              </p>
              <p class="text-neutral-400 text-sm truncate select-none">
                {{ data[index].track.album.artist.name }}
              </p>
            </div>

            <album-dropdown :track="data[index].track" class="track-action" />
            <span class="text-neutral-400 text-sm">{{
              secondsToMinutes(data[index].track.duration)
            }}</span>
          </li>
        </ul>
      </div>
    </div>

    <transition
      enter-active-class="transition-opacity duration-400 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
    >
      <div v-if="trackStore.activeTrack" class="fixed bottom-0 w-[calc(100%-240px)]">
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
</style>