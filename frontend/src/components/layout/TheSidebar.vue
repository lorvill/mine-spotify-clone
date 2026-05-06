<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CreatePlaylistModal from '@/components/ui/CreatePlaylistModal.vue'
import { computed, useTemplateRef } from 'vue'
import { useAllPlaylistsQuery } from '@/queries/useAllPlaylistsQuery.ts'
import PlaylistDropdown from '@/components/ui/dropdowns/PlaylistDropdown.vue'
import { useLibraryQuery } from '@/queries/useLibraryQuery.ts'

const modalWindow = useTemplateRef('modalWindow')
const { status, data } = useAllPlaylistsQuery()
const { data: library } = useLibraryQuery()
</script>

<template>
  <div class="p-5 pr-2 w-[350px] bg-black flex flex-col border-r border-white/5">
    <div class="flex items-center justify-between">
      <router-link :to="{ name: 'browse' }">
        <img width="110" src="@/assets/icons/spotify-logo.png" />
      </router-link>

      <router-link
        :to="{ name: 'browse' }"
        class="flex items-center justify-center w-10 h-10"
        title="Browse"
      >
        <img src="@/assets/icons/layer.png" class="w-6 h-6 object-contain link-img" alt="Home" />
      </router-link>
    </div>

    <div class="mt-10 pl-2 flex items-center justify-between">
      <router-link :to="{ name: 'library' }" class="flex items-center gap-1.5" title="Library">
        <img width="20" class="link-img" src="@/assets/icons/music-album.png" />
        <span class="font-bold text-[15px] text-white">Your Library</span>
      </router-link>

      <button
        class="create rounded-full font-bold text-white text-[13px]"
        @click="modalWindow?.openModal()"
      >
        <img width="14" src="@/assets/icons/plus.png" class="invert" />
        <span>Create</span>
        <CreatePlaylistModal ref="modalWindow" />
      </button>
    </div>

    <div class="flex-1 overflow-y-auto mt-10 custom-scrollbar">
      <ul>
        <router-link
          :to="{ name: 'liked-tracks' }"
          class="sidebar-item"
          active-class="bg-[#CDC5C2]/20"
        >
          <img width="40" src="@/assets/icons/liked-inactive.png" />
          <div class="flex-col flex">
            <span class="text-[15px]">Liked Songs</span>
            <span class="text-[12px] text-neutral-400">Playlist</span>
          </div>
        </router-link>
      </ul>

      <div v-if="status === 'error'" class="text-white-500 p-4">Try again</div>
      <ul v-else-if="status === 'success'">
        <li
          v-for="album in library?.albums"
          :key="album.id"
          class="flex sidebar-item cursor-pointer mb-2 mt-2"
        >
          <router-link
            :to="{ name: 'album', params: { id: album.id } }"
            class="flex items-center gap-3 overflow-hidden w-full"
          >
            <img :src="album.cover" width="40" />

            <div class="flex-col flex">
              <span class="text-[15px]">{{ album.title }}</span>
              <span class="text-[12px] text-neutral-400 truncate">{{ album.artist.name }}</span>
            </div>
          </router-link>
        </li>

        <li
          v-for="playlist in data"
          :key="playlist.id"
          class="playlist-row flex justify-between items-center cursor-pointer mb-1 mt-2 sidebar-item active:bg-[#CDC5C2]/20"
        >
          <router-link
            :to="{ name: 'playlist', params: { id: playlist.id } }"
            class="flex items-center gap-3 overflow-hidden w-full"
          >
            <!--            active-class="bg-[#CDC5C2]/20"-->
            <img src="@/assets/icons/playlist-inactive.png" width="40" class="flex-shrink-0" />

            <div class="flex-col flex overflow-hidden">
              <span class="text-[15px] truncate">{{ playlist.title }}</span>
              <span class="text-[12px] text-neutral-400 truncate">{{ playlist.description }}</span>
            </div>
          </router-link>

          <div class="ml-auto flex items-center playlist-action">
            <playlist-dropdown :playlist="playlist" />
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.sidebar-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.2rem 0.4rem;
  border-radius: 0.375rem;
  color: #ffffff;
  font-size: 0.9375rem;
  transition:
    background-color 0.15s,
    color 0.15s;
  text-decoration: none;
  cursor: pointer;
}

.sidebar-item:hover {
  background-color: rgba(205, 197, 194, 0.2);
  color: #ffffff;
}

.create {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.2rem 0.9rem;
  transition:
    background-color 0.3s,
    color 0.15s;
  cursor: pointer;
  background-color: rgba(205, 197, 194, 0.2);
}

.create:hover {
  background-color: #595959;
}

.link-img {
  filter: invert(1) brightness(0.75);
  transition: filter 0.2s ease;
}

.active .link-img {
  filter: invert(1) brightness(1.5);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 12px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  border: 3px solid transparent;
  background-clip: content-box;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.3);
}

.playlist-action {
  opacity: 0;
  transition: opacity 150ms ease;
}

.playlist-row:hover .playlist-action {
  opacity: 1;
}

.playlist-row:has([data-dropdown-open='true']) .playlist-action {
  opacity: 1;
}
</style>